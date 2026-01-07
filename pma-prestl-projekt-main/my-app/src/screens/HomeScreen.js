import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { toast } from 'sonner-native';
import { AppContext } from '../App';
import ActivityItem from '../components/ActivityItem';
import LevelUpModal from '../components/LevelUpModal';

const initialActivities = [
  { id: '1', name: 'Ísť do posilňovne', category: 'Fitnes', xp: 50, completed: false, icon: '💪' },
  { id: '2', name: 'Uvariť zdravé jedlo', category: 'Strava', xp: 30, completed: false, icon: '🍳' },
  { id: '3', name: 'Piť 2L vody', category: 'Zdravie', xp: 20, completed: false, icon: '💧' },
  { id: '4', name: 'Meditácia 10 min', category: 'Duševné zdravie', xp: 25, completed: false, icon: '🧘' },
  { id: '5', name: 'Čítať 30 min', category: 'Vzdelávanie', xp: 35, completed: false, icon: '📚' },
];

export default function HomeScreen() {
  const { userRole, userXP, setUserXP, userLevel, setUserLevel, potions, setPotions } = useContext(AppContext);
  
  const [activities, setActivities] = useState(initialActivities);
  const [potionActive, setPotionActive] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newActivity, setNewActivity] = useState({ name: '', category: '', xp: 20 });

  const xpForNextLevel = userLevel * 100;
  const xpProgress = (userXP / xpForNextLevel) * 100;

  const handleCompleteActivity = (id) => {
    const activity = activities.find(a => a.id === id);
    if (!activity || activity.completed) return;

    const xpGained = potionActive ? activity.xp * 1.5 : activity.xp;
    const newTotalXP = userXP + xpGained;

    setActivities(activities.map(a => 
      a.id === id ? { ...a, completed: true } : a
    ));
    setUserXP(newTotalXP);

    toast.success(`+${Math.floor(xpGained)} XP získaných!`, {
      description: potionActive ? '🧪 Lektvar aktívny - 1.5x XP!' : activity.name,
    });

    // Check for level up
    if (newTotalXP >= xpForNextLevel) {
      setUserLevel(userLevel + 1);
      setUserXP(newTotalXP - xpForNextLevel);
      setPotions(potions + 1);
      setShowLevelUp(true);
      toast.success('🎉 Level Up!', {
        description: `Dosiahol si Level ${userLevel + 1}!`,
      });
    }
  };

  const handleUsePotion = () => {
    if (potions > 0) {
      setPotions(potions - 1);
      setPotionActive(true);
      toast.success('🧪 Lektvar použitý!', {
        description: 'Získavaš 1.5x XP dnes!',
      });
    }
  };

  const handleAddActivity = () => {
    if (!newActivity.name || !newActivity.category) return;

    const activity = {
      id: Date.now().toString(),
      name: newActivity.name,
      category: newActivity.category,
      xp: newActivity.xp,
      completed: false,
      icon: '⚔️',
    };

    setActivities([...activities, activity]);
    setNewActivity({ name: '', category: '', xp: 20 });
    setIsAddDialogOpen(false);
    toast.success('Aktivita pridaná!');
  };

  const handleAdminLevelUp = () => {
    setUserLevel(userLevel + 1);
    setPotions(potions + 1);
    setShowLevelUp(true);
    toast.success('🎉 Admin Level Up!');
  };

  return (
    <LinearGradient colors={['#581c87', '#4338ca', '#1e293b']} style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* User Stats Header */}
        <LinearGradient
          colors={['rgba(109, 40, 217, 0.6)', 'rgba(67, 56, 202, 0.6)']}
          style={styles.statsCard}
        >
          <View style={styles.statsRow}>
            <View>
              <View style={styles.levelRow}>
                <Text style={styles.crownIcon}>👑</Text>
                <Text style={styles.levelText}>Level {userLevel}</Text>
              </View>
              <Text style={styles.xpText}>{userXP} / {xpForNextLevel} XP</Text>
            </View>
            <View style={styles.potionsContainer}>
              <Text style={styles.potionsLabel}>Lektvary</Text>
              <View style={styles.potionsRow}>
                <Text style={styles.potionsCount}>{potions}</Text>
                <TouchableOpacity
                  style={[styles.potionButton, (potions === 0 || potionActive) && styles.potionButtonDisabled]}
                  onPress={handleUsePotion}
                  disabled={potions === 0 || potionActive}
                >
                  <Text style={styles.zapIcon}>⚡</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* XP Progress Bar */}
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: `${Math.min(xpProgress, 100)}%` }]} />
          </View>

          {potionActive && (
            <View style={styles.potionActiveContainer}>
              <Text style={styles.zapIconSmall}>⚡</Text>
              <Text style={styles.potionActiveText}>Lektvar aktívny - 1.5x XP!</Text>
            </View>
          )}
        </LinearGradient>

        {/* Admin Controls */}
        {userRole === 'admin' && (
          <View style={styles.adminPanel}>
            <View style={styles.adminHeader}>
              <Text style={styles.crownIconSmall}>👑</Text>
              <Text style={styles.adminTitle}>Admin Panel</Text>
            </View>
            <TouchableOpacity style={styles.adminButton} onPress={handleAdminLevelUp}>
              <Text style={styles.adminButtonText}>Instant Level Up</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Activities Section */}
        <View style={styles.activitiesSection}>
          <View style={styles.activitiesHeader}>
            <Text style={styles.activitiesTitle}>Denné aktivity</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setIsAddDialogOpen(true)}
            >
              <Text style={styles.addButtonIcon}>+</Text>
              <Text style={styles.addButtonText}>Pridať</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.activitiesList}>
            {activities.map((activity) => (
              <ActivityItem
                key={activity.id}
                activity={activity}
                onComplete={handleCompleteActivity}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Add Activity Modal */}
      <Modal
        visible={isAddDialogOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsAddDialogOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nová aktivita</Text>
            
            <View style={styles.modalForm}>
              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>Názov</Text>
                <TextInput
                  style={styles.modalInput}
                  value={newActivity.name}
                  onChangeText={(text) => setNewActivity({ ...newActivity, name: text })}
                  placeholder="Napr. Behať 5km"
                  placeholderTextColor="#94a3b8"
                />
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>Kategória</Text>
                <TextInput
                  style={styles.modalInput}
                  value={newActivity.category}
                  onChangeText={(text) => setNewActivity({ ...newActivity, category: text })}
                  placeholder="Napr. Fitnes"
                  placeholderTextColor="#94a3b8"
                />
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>XP odmena</Text>
                <TextInput
                  style={styles.modalInput}
                  value={String(newActivity.xp)}
                  onChangeText={(text) => setNewActivity({ ...newActivity, xp: Number(text) || 20 })}
                  keyboardType="numeric"
                  placeholderTextColor="#94a3b8"
                />
              </View>

              <TouchableOpacity style={styles.modalAddButton} onPress={handleAddActivity}>
                <Text style={styles.modalAddButtonText}>Pridať aktivitu</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setIsAddDialogOpen(false)}
              >
                <Text style={styles.modalCancelButtonText}>Zrušiť</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Level Up Modal */}
      <LevelUpModal
        isOpen={showLevelUp}
        onClose={() => setShowLevelUp(false)}
        level={userLevel}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80,
  },
  statsCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  crownIcon: {
    fontSize: 20,
  },
  levelText: {
    color: '#fbbf24',
    fontSize: 16,
  },
  xpText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
  },
  potionsContainer: {
    alignItems: 'flex-end',
  },
  potionsLabel: {
    color: '#d8b4fe',
    fontSize: 14,
    marginBottom: 4,
  },
  potionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  potionsCount: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
  },
  potionButton: {
    backgroundColor: '#7c3aed',
    padding: 8,
    borderRadius: 8,
  },
  potionButtonDisabled: {
    opacity: 0.5,
  },
  zapIcon: {
    fontSize: 20,
  },
  progressBarContainer: {
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#fbbf24',
    borderRadius: 6,
  },
  potionActiveContainer: {
    marginTop: 12,
    padding: 8,
    backgroundColor: 'rgba(109, 40, 217, 0.5)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(192, 132, 252, 0.3)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  zapIconSmall: {
    fontSize: 16,
  },
  potionActiveText: {
    color: '#e9d5ff',
    fontSize: 14,
  },
  adminPanel: {
    backgroundColor: 'rgba(127, 29, 29, 0.3)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  adminHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  crownIconSmall: {
    fontSize: 16,
  },
  adminTitle: {
    color: '#fca5a5',
    fontSize: 14,
  },
  adminButton: {
    backgroundColor: '#dc2626',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  adminButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  activitiesSection: {
    gap: 12,
  },
  activitiesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activitiesTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addButtonIcon: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  activitiesList: {
    gap: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  modalTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },
  modalForm: {
    gap: 16,
  },
  modalInputGroup: {
    gap: 8,
  },
  modalLabel: {
    color: '#d8b4fe',
    fontSize: 14,
  },
  modalInput: {
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
  },
  modalAddButton: {
    backgroundColor: '#7c3aed',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  modalAddButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalCancelButton: {
    padding: 14,
    alignItems: 'center',
  },
  modalCancelButtonText: {
    color: '#94a3b8',
    fontSize: 16,
  },
});
