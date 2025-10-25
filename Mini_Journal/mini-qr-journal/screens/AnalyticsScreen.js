import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';

// Prototype: Hardcoded analytics with random completion rate
const getDemoStats = () => {
  const randomCompletion = Math.min(100, Math.max(0, Math.round(Math.random() * 100)));
  return {
    total: 7,
    completed: 2,
    pending: 5,
    overdue: 4,
    highPriority: 0,
    mediumPriority: 0,
    lowPriority: 2,
    completionRate: randomCompletion,
  };
};

export default function AnalyticsScreen() {
  // Generate once on mount so the number doesn't change on minor re-renders
  const [stats, setStats] = useState(getDemoStats());
  useEffect(() => {
    setStats(getDemoStats());
  }, []);

  const StatCard = ({ title, value, color, icon }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <Ionicons name={icon} size={24} color={color} />
        <Text style={styles.statValue}>{value}</Text>
      </View>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  // No loading state for prototype

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>Track your productivity</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.statsGrid}>
            <StatCard
              title="Total Tasks"
              value={stats.total}
              color="#2563EB"
              icon="list"
            />
            <StatCard
              title="Completed"
              value={stats.completed}
              color="#22C55E"
              icon="checkmark-circle"
            />
            <StatCard
              title="Pending"
              value={stats.pending}
              color="#FACC15"
              icon="time"
            />
            <StatCard
              title="Overdue"
              value={stats.overdue}
              color="#EF4444"
              icon="warning"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Priority Distribution</Text>
          <View style={styles.priorityStats}>
            <View style={styles.priorityItem}>
              <View style={[styles.priorityDot, { backgroundColor: '#EF4444' }]} />
              <Text style={styles.priorityLabel}>High Priority</Text>
              <Text style={styles.priorityValue}>{stats.highPriority}</Text>
            </View>
            <View style={styles.priorityItem}>
              <View style={[styles.priorityDot, { backgroundColor: '#FACC15' }]} />
              <Text style={styles.priorityLabel}>Medium Priority</Text>
              <Text style={styles.priorityValue}>{stats.mediumPriority}</Text>
            </View>
            <View style={styles.priorityItem}>
              <View style={[styles.priorityDot, { backgroundColor: '#22C55E' }]} />
              <Text style={styles.priorityLabel}>Low Priority</Text>
              <Text style={styles.priorityValue}>{stats.lowPriority}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Completion Rate</Text>
          <View style={styles.completionCard}>
            <View style={styles.completionHeader}>
              <Ionicons name="trophy" size={32} color="#FACC15" />
              <Text style={styles.completionRate}>{stats.completionRate}%</Text>
            </View>
            <Text style={styles.completionText}>
              {stats.completionRate >= 80
                ? 'Excellent work! 🎉'
                : stats.completionRate >= 60
                ? 'Good progress! 👍'
                : stats.completionRate >= 40
                ? 'Keep it up! 💪'
                : 'You can do it! 🚀'}
            </Text>
          </View>
        </View>

        {stats.total === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="analytics-outline" size={64} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>No data yet</Text>
            <Text style={styles.emptySubtitle}>
              Create some tasks to see your analytics
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  content: {
    padding: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    width: '48%',
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statTitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  priorityStats: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  priorityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  priorityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  priorityLabel: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },
  priorityValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  completionCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  completionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  completionRate: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 12,
  },
  completionText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
