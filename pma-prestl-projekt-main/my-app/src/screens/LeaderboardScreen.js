import React, { useState } from 'react';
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

const leaderboardData = [
  { id: '1', name: 'DragonSlayer99', level: 12, xp: 3450, rank: 1 },
  { id: '2', name: 'HealthWarrior', level: 11, xp: 3120, rank: 2 },
  { id: '3', name: 'FitnessKnight', level: 10, xp: 2890, rank: 3 },
  { id: '4', name: 'WellnessWizard', level: 9, xp: 2450, rank: 4 },
  { id: '5', name: 'HabitHero', level: 8, xp: 2130, rank: 5 },
  { id: '6', name: 'LifeChampion', level: 7, xp: 1890, rank: 6 },
  { id: '7', name: 'GymGuru', level: 6, xp: 1650, rank: 7 },
  { id: '8', name: 'ZenMaster', level: 5, xp: 1420, rank: 8 },
];

export default function LeaderboardScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return '👑';
      case 2:
        return '🥈';
      case 3:
        return '🥉';
      default:
        return `#${rank}`;
    }
  };

  const getRankColors = (rank) => {
    switch (rank) {
      case 1:
        return ['rgba(146, 64, 14, 0.6)', 'rgba(161, 98, 7, 0.6)'];
      case 2:
        return ['rgba(55, 65, 81, 0.6)', 'rgba(71, 85, 105, 0.6)'];
      case 3:
        return ['rgba(154, 52, 18, 0.6)', 'rgba(120, 53, 15, 0.6)'];
      default:
        return ['rgba(109, 40, 217, 0.4)', 'rgba(67, 56, 202, 0.4)'];
    }
  };

  return (
    <LinearGradient colors={['#581c87', '#4338ca', '#1e293b']} style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={['#fbbf24', '#f97316']}
            style={styles.trophyCircle}
          >
            <Text style={styles.trophyIcon}>🏆</Text>
          </LinearGradient>
          <Text style={styles.title}>Rebríček</Text>
          <Text style={styles.subtitle}>Najlepší hráči</Text>
        </View>

        {/* Find Friend Button */}
        <TouchableOpacity
          style={styles.findFriendButton}
          onPress={() => setIsSearchOpen(true)}
        >
          <Text style={styles.findFriendIcon}>👥</Text>
          <Text style={styles.findFriendText}>Nájsť priateľa</Text>
        </TouchableOpacity>

        {/* Current User Stats */}
        <LinearGradient
          colors={['rgba(67, 56, 202, 0.6)', 'rgba(109, 40, 217, 0.6)']}
          style={styles.currentUserCard}
        >
          <View style={styles.currentUserContent}>
            <View style={styles.currentUserLeft}>
              <View style={styles.currentUserAvatar}>
                <Text style={styles.avatarIcon}>👤</Text>
              </View>
              <View>
                <Text style={styles.currentUserName}>Ty (Demo)</Text>
                <Text style={styles.currentUserStats}>Level 3 • 120 XP</Text>
              </View>
            </View>
            <View style={styles.currentUserRight}>
              <Text style={styles.positionLabel}>Pozícia</Text>
              <Text style={styles.positionValue}>#42</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Leaderboard List */}
        <View style={styles.leaderboardList}>
          {leaderboardData.map((user) => {
            const colors = getRankColors(user.rank);
            const rankIcon = getRankIcon(user.rank);
            
            return (
              <LinearGradient
                key={user.id}
                colors={colors}
                style={styles.leaderboardItem}
              >
                <View style={styles.leaderboardContent}>
                  <View style={styles.leaderboardLeft}>
                    <View style={styles.rankContainer}>
                      <Text style={[
                        styles.rankText,
                        user.rank <= 3 && styles.rankEmoji
                      ]}>
                        {rankIcon}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.userName}>{user.name}</Text>
                      <Text style={styles.userLevel}>Level {user.level}</Text>
                    </View>
                  </View>
                  <Text style={styles.userXP}>{user.xp.toLocaleString()} XP</Text>
                </View>
              </LinearGradient>
            );
          })}
        </View>

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            ⚔️ Zlepši sa a poraz svojich priateľov!
          </Text>
        </View>
      </ScrollView>

      {/* Search Modal */}
      <Modal
        visible={isSearchOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsSearchOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Hľadať priateľa</Text>
            
            <View style={styles.searchContainer}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Meno používateľa..."
                placeholderTextColor="#94a3b8"
              />
            </View>

            <View style={styles.searchEmptyState}>
              <Text style={styles.searchEmptyIcon}>👥</Text>
              <Text style={styles.searchEmptyText}>Zadaj meno pre vyhľadávanie</Text>
            </View>

            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setIsSearchOpen(false)}
            >
              <Text style={styles.modalCloseButtonText}>Zavrieť</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  trophyCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  trophyIcon: {
    fontSize: 32,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#d8b4fe',
  },
  findFriendButton: {
    backgroundColor: '#7c3aed',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8,
  },
  findFriendIcon: {
    fontSize: 16,
  },
  findFriendText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  currentUserCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
  },
  currentUserContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  currentUserLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  currentUserAvatar: {
    width: 48,
    height: 48,
    backgroundColor: '#7c3aed',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarIcon: {
    fontSize: 24,
  },
  currentUserName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  currentUserStats: {
    color: '#d8b4fe',
    fontSize: 14,
  },
  currentUserRight: {
    alignItems: 'flex-end',
  },
  positionLabel: {
    color: '#d8b4fe',
    fontSize: 14,
  },
  positionValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  leaderboardList: {
    gap: 8,
  },
  leaderboardItem: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  leaderboardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leaderboardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rankContainer: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: '#d8b4fe',
    fontSize: 16,
    fontWeight: '600',
  },
  rankEmoji: {
    fontSize: 24,
  },
  userName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  userLevel: {
    color: '#d8b4fe',
    fontSize: 14,
  },
  userXP: {
    color: '#fbbf24',
    fontSize: 16,
  },
  infoCard: {
    backgroundColor: 'rgba(109, 40, 217, 0.3)',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.2)',
  },
  infoText: {
    color: '#d8b4fe',
    fontSize: 14,
    textAlign: 'center',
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
  },
  searchEmptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  searchEmptyIcon: {
    fontSize: 48,
    opacity: 0.5,
    marginBottom: 8,
  },
  searchEmptyText: {
    color: '#94a3b8',
    fontSize: 14,
  },
  modalCloseButton: {
    padding: 14,
    alignItems: 'center',
  },
  modalCloseButtonText: {
    color: '#94a3b8',
    fontSize: 16,
  },
});
