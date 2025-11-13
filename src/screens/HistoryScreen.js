import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function HistoryScreen({ navigation }) {
  const consultations = [
    {
      id: 1,
      date: 'Nov 10, 2025',
      time: '10:30 AM',
      type: 'Voice',
      topic: 'Stress management and sleep issues',
      duration: '15 min',
    },
    {
      id: 2,
      date: 'Nov 8, 2025',
      time: '3:45 PM',
      type: 'Text',
      topic: 'Digestive health recommendations',
      duration: '8 min',
    },
    {
      id: 3,
      date: 'Nov 5, 2025',
      time: '9:20 AM',
      type: 'Voice',
      topic: 'Ashwagandha benefits and dosage',
      duration: '12 min',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Consultation History</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {consultations.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.typeIcon}>
                  <Ionicons
                    name={item.type === 'Voice' ? 'mic' : 'chatbubble'}
                    size={20}
                    color={COLORS.primary}
                  />
                </View>
                <View style={styles.cardHeaderInfo}>
                  <Text style={styles.cardDate}>{item.date}</Text>
                  <Text style={styles.cardTime}>{item.time}</Text>
                </View>
                <View style={styles.typeBadge}>
                  <Text style={styles.typeBadgeText}>{item.type}</Text>
                </View>
              </View>
              <Text style={styles.cardTopic}>{item.topic}</Text>
              <View style={styles.cardFooter}>
                <View style={styles.duration}>
                  <Ionicons name="time-outline" size={16} color={COLORS.textSecondary} />
                  <Text style={styles.durationText}>{item.duration}</Text>
                </View>
                <TouchableOpacity>
                  <Text style={styles.viewButton}>View Details</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardHeaderInfo: {
    flex: 1,
  },
  cardDate: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  cardTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: COLORS.lightGreen,
  },
  typeBadgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.primary,
  },
  cardTopic: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  viewButton: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.primary,
  },
});
