import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function BookmarksScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('medicines');

  const medicines = [
    { id: 1, name: 'Ashwagandha Powder', subtitle: 'Stress Relief', icon: 'bowl-mix' },
    { id: 2, name: 'Turmeric Oil', subtitle: 'Anti-inflammatory', icon: 'bottle-tonic' },
  ];

  const diseases = [
    { id: 1, name: 'Digestive Health', remedies: '15 Remedies', icon: 'stomach' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Items</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'medicines' && styles.tabActive]}
          onPress={() => setActiveTab('medicines')}
        >
          <Text style={[styles.tabText, activeTab === 'medicines' && styles.tabTextActive]}>
            Medicines
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'diseases' && styles.tabActive]}
          onPress={() => setActiveTab('diseases')}
        >
          <Text style={[styles.tabText, activeTab === 'diseases' && styles.tabTextActive]}>
            Diseases
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {activeTab === 'medicines' && (
          <View style={styles.list}>
            {medicines.map((item) => (
              <TouchableOpacity key={item.id} style={styles.card}>
                <View style={styles.cardIcon}>
                  <MaterialCommunityIcons name={item.icon} size={24} color={COLORS.primary} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="heart" size={24} color={COLORS.accent} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'diseases' && (
          <View style={styles.list}>
            {diseases.map((item) => (
              <TouchableOpacity key={item.id} style={styles.card}>
                <View style={styles.cardIcon}>
                  <MaterialCommunityIcons name={item.icon} size={24} color={COLORS.primary} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text style={styles.cardSubtitle}>{item.remedies}</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="heart" size={24} color={COLORS.accent} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}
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
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.cardBackground,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  list: {
    paddingHorizontal: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
});
