import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function DiseaseCatalogScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Digestive', 'Respiratory', 'Skin'];

  const diseases = [
    {
      id: 1,
      name: 'Digestive Health',
      remedies: '15 Remedies available',
      icon: 'stomach',
      color: COLORS.lightGreen,
      iconColor: COLORS.primary,
    },
    {
      id: 2,
      name: 'Respiratory Issues',
      remedies: '12 Remedies available',
      icon: 'lungs',
      color: '#E3F2FD',
      iconColor: '#1976D2',
    },
    {
      id: 3,
      name: 'Skin Conditions',
      remedies: '21 Remedies available',
      icon: 'hand-heart',
      color: '#FFF3E0',
      iconColor: COLORS.warning,
    },
    {
      id: 4,
      name: 'Mental Wellness',
      remedies: '18 Remedies available',
      icon: 'meditation',
      color: '#F3E5F5',
      iconColor: '#7B1FA2',
    },
    {
      id: 5,
      name: 'Joints & Bones',
      remedies: '9 Remedies available',
      icon: 'bone',
      color: '#FFE8E0',
      iconColor: COLORS.accent,
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Disease Catalog</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for a disease or symptom"
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        {/* Category Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Disease List */}
        <View style={styles.diseaseList}>
          {diseases.map((disease) => (
            <TouchableOpacity
              key={disease.id}
              style={styles.diseaseCard}
              onPress={() => navigation.getParent().navigate('DiseaseDetails', { disease })}
            >
              <View style={[styles.diseaseIcon, { backgroundColor: disease.color }]}>
                <MaterialCommunityIcons
                  name={disease.icon}
                  size={32}
                  color={disease.iconColor}
                />
              </View>
              <View style={styles.diseaseInfo}>
                <Text style={styles.diseaseName}>{disease.name}</Text>
                <Text style={styles.diseaseRemedies}>{disease.remedies}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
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
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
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
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.text,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.cardBackground,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  diseaseList: {
    paddingHorizontal: 20,
  },
  diseaseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  diseaseIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  diseaseInfo: {
    flex: 1,
  },
  diseaseName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  diseaseRemedies: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
});
