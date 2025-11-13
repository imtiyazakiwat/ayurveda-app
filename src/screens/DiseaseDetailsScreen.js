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

export default function DiseaseDetailsScreen({ navigation, route }) {
  const { disease } = route.params || {};

  const remedies = [
    { id: 1, name: 'Triphala Churna', effectiveness: 'High', type: 'Primary' },
    { id: 2, name: 'Ginger Tea', effectiveness: 'Medium', type: 'Supportive' },
    { id: 3, name: 'Ajwain Seeds', effectiveness: 'High', type: 'Primary' },
  ];

  const dietaryRecommendations = {
    beneficial: ['Warm water', 'Ginger', 'Cumin', 'Light meals', 'Cooked vegetables'],
    avoid: ['Cold drinks', 'Heavy foods', 'Fried items', 'Dairy products', 'Raw foods'],
  };

  const lifestyleModifications = [
    'Eat meals at regular times',
    'Practice mindful eating',
    'Take a short walk after meals',
    'Avoid eating late at night',
    'Manage stress through meditation',
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Disease Details</Text>
        <TouchableOpacity>
          <Ionicons name="bookmark-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Disease Info */}
        <View style={styles.diseaseHeader}>
          <View style={[styles.diseaseIcon, { backgroundColor: disease?.color || COLORS.lightGreen }]}>
            <MaterialCommunityIcons
              name={disease?.icon || 'medical-bag'}
              size={48}
              color={disease?.iconColor || COLORS.primary}
            />
          </View>
          <Text style={styles.diseaseName}>{disease?.name || 'Disease Name'}</Text>
          <Text style={styles.remedyCount}>{disease?.remedies || '0 Remedies available'}</Text>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>
            This condition affects the digestive system and can cause discomfort, bloating, and irregular bowel movements. Ayurveda views this as an imbalance in Agni (digestive fire).
          </Text>
        </View>

        {/* Remedies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommended Remedies</Text>
          {remedies.map((remedy) => (
            <TouchableOpacity
              key={remedy.id}
              style={styles.remedyCard}
              onPress={() => navigation.navigate('MedicineDetails', { medicine: remedy })}
            >
              <View style={styles.remedyLeft}>
                <View style={styles.remedyIconSmall}>
                  <MaterialCommunityIcons name="leaf" size={20} color={COLORS.primary} />
                </View>
                <View style={styles.remedyInfo}>
                  <Text style={styles.remedyName}>{remedy.name}</Text>
                  <Text style={styles.remedyType}>{remedy.type} Remedy</Text>
                </View>
              </View>
              <View style={[styles.effectivenessBadge, remedy.effectiveness === 'High' && styles.effectivenessHigh]}>
                <Text style={[styles.effectivenessText, remedy.effectiveness === 'High' && styles.effectivenessTextHigh]}>
                  {remedy.effectiveness}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Dietary Recommendations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dietary Recommendations</Text>
          
          <Text style={styles.subsectionTitle}>✓ Beneficial Foods (Pathya)</Text>
          <View style={styles.foodList}>
            {dietaryRecommendations.beneficial.map((food, index) => (
              <View key={index} style={[styles.foodChip, styles.foodChipGood]}>
                <Text style={styles.foodChipText}>{food}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.subsectionTitle, { marginTop: 16 }]}>✗ Foods to Avoid (Apathya)</Text>
          <View style={styles.foodList}>
            {dietaryRecommendations.avoid.map((food, index) => (
              <View key={index} style={[styles.foodChip, styles.foodChipAvoid]}>
                <Text style={styles.foodChipText}>{food}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Lifestyle Modifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lifestyle Modifications</Text>
          {lifestyleModifications.map((item, index) => (
            <View key={index} style={styles.lifestyleItem}>
              <View style={styles.bulletPoint} />
              <Text style={styles.lifestyleText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Ionicons name="information-circle" size={20} color={COLORS.warning} />
          <Text style={styles.disclaimerText}>
            This information is for educational purposes. Please consult a qualified Ayurvedic practitioner for personalized treatment.
          </Text>
        </View>

        <View style={{ height: 20 }} />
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
    backgroundColor: COLORS.primary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  diseaseHeader: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: COLORS.cardBackground,
  },
  diseaseIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  diseaseName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  remedyCount: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
  remedyCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  remedyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  remedyIconSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  remedyInfo: {
    flex: 1,
  },
  remedyName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  remedyType: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  effectivenessBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: COLORS.background,
  },
  effectivenessHigh: {
    backgroundColor: COLORS.lightGreen,
  },
  effectivenessText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  effectivenessTextHigh: {
    color: COLORS.primary,
  },
  subsectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  foodList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  foodChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  foodChipGood: {
    backgroundColor: COLORS.lightGreen,
  },
  foodChipAvoid: {
    backgroundColor: '#FFE8E0',
  },
  foodChipText: {
    fontSize: 13,
    color: COLORS.text,
  },
  lifestyleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: 7,
    marginRight: 12,
  },
  lifestyleText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
  disclaimer: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    padding: 16,
    marginHorizontal: 20,
    borderRadius: 12,
    gap: 12,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
  },
});
