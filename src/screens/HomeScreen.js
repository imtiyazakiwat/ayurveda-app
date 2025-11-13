import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AyurWellness</Text>
        <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for remedies, herbs..."
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      {/* Greeting Card */}
      <View style={styles.greetingCard}>
        <Text style={styles.greetingText}>Good Morning, Anusha</Text>
        <Text style={styles.quoteText}>"The greatest wealth is health."</Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Remedies')}
        >
          <View style={[styles.iconContainer, { backgroundColor: COLORS.lightGreen }]}>
            <MaterialCommunityIcons name="leaf" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.actionTitle}>Browse{'\n'}Medicines</Text>
          <Text style={styles.actionSubtitle}>Find natural{'\n'}remedies</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Plan')}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#E8F5E9' }]}>
            <MaterialCommunityIcons name="shield-plus" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.actionTitle}>Disease Cures</Text>
          <Text style={styles.actionSubtitle}>Cures for ailments</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('AI')}
        >
          <View style={[styles.iconContainer, { backgroundColor: COLORS.lightGreen }]}>
            <MaterialCommunityIcons name="robot" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.actionTitle}>AI Assistant</Text>
          <Text style={styles.actionSubtitle}>Get instant help</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('AI')}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#E8F5E9' }]}>
            <MaterialCommunityIcons name="headset" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.actionTitle}>Voice{'\n'}Consultation</Text>
          <Text style={styles.actionSubtitle}>Talk to an expert</Text>
        </TouchableOpacity>
      </View>

      {/* Featured Remedies */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Remedies</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.remediesScroll}>
        <TouchableOpacity
          style={styles.remedyCard}
          onPress={() =>
            navigation.navigate('MedicineDetails', {
              medicine: { name: 'Turmeric Power', subtitle: 'Anti-inflammatory' },
            })
          }
        >
          <View style={styles.remedyImageContainer}>
            <View style={styles.remedyImagePlaceholder}>
              <MaterialCommunityIcons name="flower-tulip" size={40} color={COLORS.accent} />
            </View>
          </View>
          <Text style={styles.remedyTitle}>Turmeric Power</Text>
          <Text style={styles.remedySubtitle}>Anti-inflammatory</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.remedyCard}
          onPress={() =>
            navigation.navigate('MedicineDetails', {
              medicine: { name: 'Ashwagandha Root', subtitle: 'Stress relief' },
            })
          }
        >
          <View style={styles.remedyImageContainer}>
            <View style={[styles.remedyImagePlaceholder, { backgroundColor: COLORS.lightGreen }]}>
              <MaterialCommunityIcons name="leaf" size={40} color={COLORS.primary} />
            </View>
          </View>
          <Text style={styles.remedyTitle}>Ashwagandha Root</Text>
          <Text style={styles.remedySubtitle}>Stress relief</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.remedyCard}
          onPress={() =>
            navigation.navigate('MedicineDetails', {
              medicine: { name: 'Brahmi', subtitle: 'Memory boost' },
            })
          }
        >
          <View style={styles.remedyImageContainer}>
            <View style={[styles.remedyImagePlaceholder, { backgroundColor: '#FFF3E0' }]}>
              <MaterialCommunityIcons name="water" size={40} color={COLORS.warning} />
            </View>
          </View>
          <Text style={styles.remedyTitle}>Brahmi</Text>
          <Text style={styles.remedySubtitle}>Memory boost</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Daily Health Tips */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Daily Health Tips</Text>
      </View>

      <View style={styles.tipsContainer}>
        <View style={styles.tipCard}>
          <View style={[styles.tipIcon, { backgroundColor: '#FFF3E0' }]}>
            <MaterialCommunityIcons name="meditation" size={24} color={COLORS.warning} />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Mindful Mornings</Text>
            <Text style={styles.tipDescription}>
              Start your day with 5 minutes of quiet meditation to center your mind and reduce stress.
            </Text>
          </View>
        </View>

        <View style={styles.tipCard}>
          <View style={[styles.tipIcon, { backgroundColor: '#FFE8E0' }]}>
            <MaterialCommunityIcons name="cup" size={24} color={COLORS.accent} />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Hydration Habit</Text>
            <Text style={styles.tipDescription}>
              Sip warm water throughout the day to aid digestion and flush toxins.
            </Text>
          </View>
        </View>
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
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
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    marginHorizontal: 20,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.text,
  },
  greetingCard: {
    backgroundColor: COLORS.primary,
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  greetingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  quoteText: {
    fontSize: 15,
    color: '#FFFFFF',
    opacity: 0.95,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  remediesScroll: {
    paddingLeft: 20,
    marginBottom: 24,
  },
  remedyCard: {
    width: 140,
    marginRight: 12,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 12,
  },
  remedyImageContainer: {
    marginBottom: 12,
  },
  remedyImagePlaceholder: {
    width: '100%',
    height: 100,
    backgroundColor: '#FFE8E0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  remedyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  remedySubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  tipsContainer: {
    paddingHorizontal: 20,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});
