import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppContext } from '../App';

export default function ProfileScreen() {
  const { userRole, userLevel, userXP, potions, handleLogout } = useContext(AppContext);

  const achievements = ['🏆', '⭐', '🔥', '💎', '🎯', '⚡', '🌟', '🎖️'];

  return (
    <LinearGradient colors={['#581c87', '#4338ca', '#1e293b']} style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <LinearGradient
          colors={['rgba(109, 40, 217, 0.6)', 'rgba(67, 56, 202, 0.6)']}
          style={styles.profileCard}
        >
          <LinearGradient
            colors={['#7c3aed', '#4f46e5']}
            style={styles.avatarCircle}
          >
            <Text style={styles.avatarEmoji}>⚔️</Text>
          </LinearGradient>

          <Text style={styles.userName}>Demo Používateľ</Text>
          <Text style={styles.userEmail}>demo@betterup.sk</Text>

          {userRole === 'admin' && (
            <View style={styles.adminBadge}>
              <Text style={styles.shieldIcon}>🛡️</Text>
              <Text style={styles.adminText}>Administrátor</Text>
            </View>
          )}

          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statIcon}>👑</Text>
              <Text style={styles.statValue}>{userLevel}</Text>
              <Text style={styles.statLabel}>Level</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statIcon}>⚡</Text>
              <Text style={styles.statValue}>{userXP}</Text>
              <Text style={styles.statLabel}>XP</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statIcon}>🧪</Text>
              <Text style={styles.statValue}>{potions}</Text>
              <Text style={styles.statLabel}>Lektvary</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Achievements */}
        <View style={styles.achievementsCard}>
          <View style={styles.achievementsHeader}>
            <Text style={styles.crownIcon}>👑</Text>
            <Text style={styles.achievementsTitle}>Úspechy</Text>
          </View>
          <View style={styles.achievementsGrid}>
            {achievements.map((emoji, i) => (
              <TouchableOpacity
                key={i}
                style={styles.achievementBox}
                activeOpacity={0.7}
              >
                <Text style={styles.achievementEmoji}>{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.settingsCard}>
          <View style={styles.settingsHeader}>
            <Text style={styles.settingsIcon}>⚙️</Text>
            <Text style={styles.settingsTitle}>Nastavenia</Text>
          </View>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Text style={styles.settingItemIcon}>✉️</Text>
              <View>
                <Text style={styles.settingItemTitle}>E-mail notifikácie</Text>
                <Text style={styles.settingItemDesc}>Dostávaj pripomienky aktivít</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Text style={styles.settingItemIcon}>🛡️</Text>
              <View>
                <Text style={styles.settingItemTitle}>Súkromie a bezpečnosť</Text>
                <Text style={styles.settingItemDesc}>Spravuj svoje údaje</Text>
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.separator} />

          <View style={styles.privacyNote}>
            <Text style={styles.privacyText}>
              🔒 Tvoje údaje sú šifrované a chránené
            </Text>
          </View>
        </View>

        {/* Stats Overview */}
        <View style={styles.statsCard}>
          <Text style={styles.statsCardTitle}>Celkové štatistiky</Text>
          <View style={styles.statsCardContent}>
            <View style={styles.statsRow}>
              <Text style={styles.statsRowLabel}>Celkové aktivity</Text>
              <Text style={styles.statsRowValue}>127</Text>
            </View>
            <View style={styles.statsRow}>
              <Text style={styles.statsRowLabel}>Dni v rade</Text>
              <Text style={styles.statsRowValue}>12 🔥</Text>
            </View>
            <View style={styles.statsRow}>
              <Text style={styles.statsRowLabel}>Celkové XP</Text>
              <Text style={styles.statsRowValueGold}>3,450</Text>
            </View>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutText}>Odhlásiť sa</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Better Up v1.0 • Zlepši svoj život
        </Text>
      </ScrollView>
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
  profileCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  avatarEmoji: {
    fontSize: 48,
  },
  userName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 4,
  },
  userEmail: {
    color: '#d8b4fe',
    fontSize: 16,
    marginBottom: 16,
  },
  adminBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(127, 29, 29, 0.5)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    marginBottom: 16,
  },
  shieldIcon: {
    fontSize: 16,
  },
  adminText: {
    color: '#fca5a5',
    fontSize: 14,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  statValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  statLabel: {
    color: '#d8b4fe',
    fontSize: 12,
  },
  achievementsCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  achievementsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  crownIcon: {
    fontSize: 20,
  },
  achievementsTitle: {
    color: '#fff',
    fontSize: 16,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  achievementBox: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: 'rgba(109, 40, 217, 0.3)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementEmoji: {
    fontSize: 24,
  },
  settingsCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  settingsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  settingsIcon: {
    fontSize: 20,
  },
  settingsTitle: {
    color: '#fff',
    fontSize: 16,
  },
  settingItem: {
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingItemIcon: {
    fontSize: 20,
  },
  settingItemTitle: {
    color: '#fff',
    fontSize: 14,
  },
  settingItemDesc: {
    color: '#d8b4fe',
    fontSize: 12,
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(168, 85, 247, 0.2)',
    marginVertical: 12,
  },
  privacyNote: {
    paddingHorizontal: 12,
  },
  privacyText: {
    color: '#d8b4fe',
    fontSize: 12,
  },
  statsCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  statsCardTitle: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 12,
  },
  statsCardContent: {
    gap: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statsRowLabel: {
    color: '#d8b4fe',
    fontSize: 14,
  },
  statsRowValue: {
    color: '#fff',
    fontSize: 16,
  },
  statsRowValueGold: {
    color: '#fbbf24',
    fontSize: 16,
  },
  logoutButton: {
    backgroundColor: 'rgba(220, 38, 38, 0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8,
  },
  logoutIcon: {
    fontSize: 16,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    color: '#d8b4fe',
    fontSize: 12,
    textAlign: 'center',
  },
});
