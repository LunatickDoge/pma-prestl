import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BarChart, LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

export default function StatsScreen() {
  const [view, setView] = useState('week');

  const weeklyData = {
    labels: ['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne'],
    datasets: [
      {
        data: [4, 5, 3, 6, 4, 2, 3],
      },
    ],
  };

  const weeklyXPData = {
    labels: ['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne'],
    datasets: [
      {
        data: [135, 165, 95, 180, 140, 70, 105],
      },
    ],
  };

  const monthlyData = {
    labels: ['T1', 'T2', 'T3', 'T4'],
    datasets: [
      {
        data: [18, 22, 20, 25],
      },
    ],
  };

  const monthlyXPData = {
    labels: ['T1', 'T2', 'T3', 'T4'],
    datasets: [
      {
        data: [560, 690, 630, 780],
      },
    ],
  };

  const currentActivitiesData = view === 'week' ? weeklyData : monthlyData;
  const currentXPData = view === 'week' ? weeklyXPData : monthlyXPData;

  const chartConfig = {
    backgroundColor: '#1e293b',
    backgroundGradientFrom: '#1e293b',
    backgroundGradientTo: '#1e293b',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(167, 139, 250, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForBackgroundLines: {
      strokeDasharray: '',
      stroke: '#334155',
      strokeWidth: 1,
    },
  };

  const lineChartConfig = {
    ...chartConfig,
    color: (opacity = 1) => `rgba(251, 191, 36, ${opacity})`,
  };

  return (
    <LinearGradient colors={['#581c87', '#4338ca', '#1e293b']} style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Štatistiky</Text>
          <Text style={styles.subtitle}>Sleduj svoj pokrok</Text>
        </View>

        {/* Toggle View */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleButton, view === 'week' && styles.toggleButtonActive]}
            onPress={() => setView('week')}
          >
            <Text style={[styles.toggleText, view === 'week' && styles.toggleTextActive]}>
              Týždeň
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, view === 'month' && styles.toggleButtonActive]}
            onPress={() => setView('month')}
          >
            <Text style={[styles.toggleText, view === 'month' && styles.toggleTextActive]}>
              Mesiac
            </Text>
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <LinearGradient
            colors={['rgba(109, 40, 217, 0.6)', 'rgba(67, 56, 202, 0.6)']}
            style={styles.statCard}
          >
            <View style={styles.statHeader}>
              <Text style={styles.calendarIcon}>📅</Text>
              <Text style={styles.statLabel}>Aktivity</Text>
            </View>
            <Text style={styles.statValue}>{view === 'week' ? '27' : '85'}</Text>
            <Text style={styles.statChange}>+12% od minula</Text>
          </LinearGradient>

          <LinearGradient
            colors={['rgba(146, 64, 14, 0.6)', 'rgba(194, 65, 12, 0.6)']}
            style={styles.statCard}
          >
            <View style={styles.statHeader}>
              <Text style={styles.trendingIcon}>📈</Text>
              <Text style={styles.statLabel}>Celkové XP</Text>
            </View>
            <Text style={styles.statValue}>{view === 'week' ? '890' : '2660'}</Text>
            <Text style={styles.statChange}>+18% od minula</Text>
          </LinearGradient>
        </View>

        {/* Activities Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Splnené aktivity</Text>
          <BarChart
            data={currentActivitiesData}
            width={screenWidth - 64}
            height={220}
            chartConfig={chartConfig}
            style={styles.chart}
            fromZero
            showValuesOnTopOfBars
          />
        </View>

        {/* XP Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>XP získané</Text>
          <LineChart
            data={currentXPData}
            width={screenWidth - 64}
            height={220}
            chartConfig={lineChartConfig}
            style={styles.chart}
            bezier
            fromZero
          />
        </View>

        {/* Improvement Stats */}
        <LinearGradient
          colors={['rgba(6, 78, 59, 0.4)', 'rgba(5, 46, 22, 0.4)']}
          style={styles.improvementCard}
        >
          <View style={styles.improvementContent}>
            <View>
              <Text style={styles.improvementLabel}>Zlepšenie</Text>
              <Text style={styles.improvementValue}>+15%</Text>
            </View>
            <Text style={styles.trendingIconLarge}>📈</Text>
          </View>
          <Text style={styles.improvementText}>
            Tento {view === 'week' ? 'týždeň' : 'mesiac'} si o 15% lepší ako minulý!
          </Text>
        </LinearGradient>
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
  header: {
    alignItems: 'center',
    marginBottom: 20,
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
  toggleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#7c3aed',
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  toggleText: {
    color: '#cbd5e1',
    fontSize: 16,
  },
  toggleTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  calendarIcon: {
    fontSize: 16,
  },
  trendingIcon: {
    fontSize: 16,
  },
  statLabel: {
    color: '#d8b4fe',
    fontSize: 12,
  },
  statValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
  },
  statChange: {
    color: '#4ade80',
    fontSize: 12,
    marginTop: 4,
  },
  chartCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  chartTitle: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 16,
  },
  chart: {
    borderRadius: 8,
  },
  improvementCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
  },
  improvementContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  improvementLabel: {
    color: '#86efac',
    fontSize: 14,
  },
  improvementValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
  },
  trendingIconLarge: {
    fontSize: 48,
    opacity: 0.5,
  },
  improvementText: {
    color: '#86efac',
    fontSize: 14,
  },
});
