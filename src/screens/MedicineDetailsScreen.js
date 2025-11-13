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

export default function MedicineDetailsScreen({ navigation, route }) {
  const { medicine } = route.params || {};

  const ingredients = [
    { name: 'Ashwagandha Root Extract', amount: '300mg' },
    { name: 'Black Pepper Extract', amount: '5mg' },
  ];

  const benefits = ['Stress Relief', 'Improved Sleep', 'Boosts Immunity'];

  const dosageSchedule = [
    { time: 'Morning', dose: '1 Tablet, after breakfast', icon: 'sunny' },
    { time: 'Evening', dose: '1 Tablet, after dinner', icon: 'moon' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medicine Details</Text>
        <TouchableOpacity>
          <Ionicons name="share-social-outline" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Medicine Image */}
        <View style={styles.imageContainer}>
          <View style={styles.imagePlaceholder}>
            <MaterialCommunityIcons name="leaf" size={80} color={COLORS.primary} />
          </View>
        </View>

        {/* Medicine Info */}
        <View style={styles.infoSection}>
          <Text style={styles.medicineName}>Ashwagandha Tablets</Text>
          <Text style={styles.medicineSubname}>अश्वगंधा</Text>
          <Text style={styles.description}>
            A powerful adaptogen for stress relief and vitality.
          </Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Ionicons
                  key={star}
                  name={star <= 4 ? 'star' : 'star-outline'}
                  size={16}
                  color={COLORS.warning}
                />
              ))}
            </View>
            <Text style={styles.ratingText}>4.5 (187 reviews)</Text>
            <TouchableOpacity>
              <Ionicons name="heart-outline" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Key Ingredients */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Key Ingredients</Text>
            <Ionicons name="chevron-down" size={20} color={COLORS.text} />
          </TouchableOpacity>
          {ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientItem}>
              <View style={styles.ingredientDot} />
              <View style={styles.ingredientInfo}>
                <Text style={styles.ingredientName}>{ingredient.name}</Text>
                <Text style={styles.ingredientAmount}>{ingredient.amount}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Primary Benefits */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Primary Benefits</Text>
          <View style={styles.benefitsContainer}>
            {benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitChip}>
                <View style={styles.benefitIcon}>
                  <Ionicons name="checkmark" size={16} color={COLORS.primary} />
                </View>
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Dosage Instructions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dosage Instructions</Text>
          {dosageSchedule.map((schedule, index) => (
            <View key={index} style={styles.dosageCard}>
              <View style={styles.dosageIcon}>
                <Ionicons name={schedule.icon} size={20} color={COLORS.primary} />
              </View>
              <View style={styles.dosageInfo}>
                <Text style={styles.dosageTime}>{schedule.time}</Text>
                <Text style={styles.dosageDose}>{schedule.dose}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Precautions */}
        <View style={styles.section}>
          <View style={styles.precautionCard}>
            <Ionicons name="warning" size={20} color={COLORS.accent} />
            <Text style={styles.precautionText}>
              <Text style={styles.precautionBold}>Precautions{'\n'}</Text>
              Consult with a healthcare professional before use if you are pregnant, nursing, or have a pre-existing medical condition.
            </Text>
          </View>
        </View>

        {/* User Reviews */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>User Reviews</Text>
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewerName}>Priya Sharma</Text>
              <View style={styles.reviewStars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Ionicons key={star} name="star" size={12} color={COLORS.warning} />
                ))}
              </View>
            </View>
            <Text style={styles.reviewText}>
              "This has been a game-changer for my anxiety. I feel so much calmer and more focused throughout the day. Highly recommend!"
            </Text>
          </View>

          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewerName}>Rohan Verma</Text>
              <View style={styles.reviewStars}>
                {[1, 2, 3, 4].map((star) => (
                  <Ionicons key={star} name="star" size={12} color={COLORS.warning} />
                ))}
                <Ionicons name="star-outline" size={12} color={COLORS.warning} />
              </View>
            </View>
            <Text style={styles.reviewText}>
              "Helped with my sleep quality and stress. Noticed a difference within a week of consistent use. Great product!"
            </Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <TouchableOpacity style={styles.addToCartButton}>
          <MaterialCommunityIcons name="cart-outline" size={24} color="#FFFFFF" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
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
  imageContainer: {
    backgroundColor: COLORS.primary,
    paddingBottom: 30,
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  medicineName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  medicineSubname: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  ratingText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ingredientDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginRight: 12,
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '500',
  },
  ingredientAmount: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  benefitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  benefitChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGreen,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  benefitIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  benefitText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '500',
  },
  dosageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  dosageIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dosageInfo: {
    flex: 1,
  },
  dosageTime: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  dosageDose: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  precautionCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  precautionText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
  },
  precautionBold: {
    fontWeight: '600',
  },
  reviewCard: {
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewerName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  bottomAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.cardBackground,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
