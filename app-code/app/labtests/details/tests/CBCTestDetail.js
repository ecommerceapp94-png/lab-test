/**
 * APOLLO 24|7 - COMPLETE BLOOD COUNT (CBC) TEST DETAIL SCREEN
 * Premium, production-ready detail page inspired by PharmEasy, Tata 1mg, Apollo 24/7
 */
import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  FlatList,
  TextInput,
  Linking,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ─── THEME COLORS ───
const C = {
  primaryOrange: '#E05A2B',
  primaryTeal: '#006060',
  tealAccent: '#006B6B',
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textTertiary: '#999999',
  bgWhite: '#FFFFFF',
  bgLight: '#F8F9FA',
  bgGrey: '#F5F5F5',
  border: '#E0E0E0',
  borderLight: '#E8E8E8',
  successGreen: '#4CAF50',
  warningYellow: '#FFC107',
  errorRed: '#F44336',
  ratingGold: '#F4C430',
  discountRed: '#D32F2F',
  badgeGold: '#F4C430',
  darkTeal: '#003B5C',
  darkNavy: '#0A1A2A',
  gradientStart: '#006060',
  gradientEnd: '#004D40',
};

// ─── DUMMY DATA FOR CBC TEST ───
const TEST_INFO = {
  name: 'Complete Blood Count (CBC)',
  subtitle: '24 Parameters • 10 Labs Available',
  price: 399,
  mrp: 800,
  discount: '50% OFF',
  rating: 4.7,
  reviews: 2854,
  description: 'Complete Blood Count (CBC) is a comprehensive blood test that measures various components of your blood including red blood cells, white blood cells, hemoglobin, hematocrit, and platelets. This test helps in detecting a wide range of disorders including anemia, infection, and leukemia.',
  whyNeeded: 'CBC is one of the most commonly performed blood tests. It helps doctors evaluate your overall health and detect a variety of disorders including anemia, infection, and leukemia. Regular CBC tests can help identify health issues before they become serious.',
  whoShouldTake: '• Anyone experiencing fatigue, weakness, or dizziness\n• People with symptoms of infection or inflammation\n• Patients on certain medications that affect blood cells\n• Individuals with a family history of blood disorders\n• Pregnant women\n• People preparing for surgery',
  parameters: [
    { name: 'Hemoglobin', normal: '12-17 g/dL', purpose: 'Oxygen transport' },
    { name: 'RBC Count', normal: '4.5-5.5 million/μL', purpose: 'Oxygen carrier' },
    { name: 'WBC Count', normal: '4000-11000/μL', purpose: 'Immunity' },
    { name: 'Platelet Count', normal: '150000-400000/μL', purpose: 'Blood clotting' },
    { name: 'Hematocrit', normal: '36-50%', purpose: 'Blood thickness' },
    { name: 'MCV', normal: '80-100 fL', purpose: 'RBC size' },
    { name: 'MCH', normal: '27-32 pg', purpose: 'RBC hemoglobin' },
    { name: 'MCHC', normal: '32-36 g/dL', purpose: 'RBC hemoglobin concentration' },
    { name: 'RDW', normal: '11.5-14.5%', purpose: 'RBC variation' },
    { name: 'Neutrophils', normal: '40-70%', purpose: 'Bacterial infection' },
    { name: 'Lymphocytes', normal: '20-40%', purpose: 'Viral infection' },
    { name: 'Monocytes', normal: '2-10%', purpose: 'Chronic infection' },
    { name: 'Eosinophils', normal: '1-6%', purpose: 'Allergies/parasites' },
    { name: 'Basophils', normal: '0-1%', purpose: 'Allergic reactions' },
  ],
};

const TEST_PACKAGES = [
  { id: '1', name: 'CBC Only', price: 399, mrp: 800, tests: 24, popular: true },
  { id: '2', name: 'CBC + ESR', price: 599, mrp: 1200, tests: 25, popular: false },
  { id: '3', name: 'CBC + CRP', price: 649, mrp: 1300, tests: 25, popular: false },
  { id: '4', name: 'CBC + Fever Panel', price: 899, mrp: 1800, tests: 30, popular: false },
];

const LAB_LISTINGS = [
  { id: '1', name: 'Apollo Diagnostics', rating: 4.8, reviews: 12540, distance: '1.2 km', available: true, accredited: true },
  { id: '2', name: 'Dr. Lal PathLabs', rating: 4.7, reviews: 8920, distance: '2.5 km', available: true, accredited: true },
  { id: '3', name: 'Metropolis Healthcare', rating: 4.6, reviews: 6540, distance: '3.1 km', available: true, accredited: true },
  { id: '4', name: 'SRL Diagnostics', rating: 4.5, reviews: 4320, distance: '4.0 km', available: true, accredited: false },
  { id: '5', name: 'Quest Diagnostics', rating: 4.9, reviews: 2100, distance: '5.5 km', available: false, accredited: true },
];

const REVIEWS = [
  { id: '1', name: 'Rahul Sharma', rating: 5, date: '2024-01-15', comment: 'Excellent service! Sample collection was smooth and reports were delivered on time. Very professional staff.', helpful: 45 },
  { id: '2', name: 'Priya Singh', rating: 4, date: '2024-01-12', comment: 'Good experience overall. The lab technician was polite and explained the procedure well.', helpful: 23 },
  { id: '3', name: 'Amit Kumar', rating: 5, date: '2024-01-10', comment: 'Highly recommended! Home sample collection was very convenient. Reports were accurate.', helpful: 67 },
  { id: '4', name: 'Sneha Reddy', rating: 4, date: '2024-01-08', comment: 'Quick and efficient service. Got my reports within 24 hours. Will book again.', helpful: 18 },
];

const FAQS = [
  { id: '1', question: 'Do I need to fast before a CBC test?', answer: 'No, fasting is not required for a Complete Blood Count test. You can eat and drink normally before the test.' },
  { id: '2', question: 'How is the blood sample collected?', answer: 'A small amount of blood is drawn from a vein in your arm using a sterile needle. The procedure takes only a few minutes.' },
  { id: '3', question: 'When will I get my CBC test results?', answer: 'Most labs provide CBC results within 24 hours. Some labs offer same-day reporting for additional charges.' },
  { id: '4', question: 'Is home sample collection available?', answer: 'Yes, most labs offer free home sample collection for CBC tests. You can schedule collection at your convenience.' },
  { id: '5', question: 'What if my CBC results are abnormal?', answer: 'If any parameter is abnormal, consult with your doctor. They may recommend additional tests or treatment based on your results.' },
];

// ─── HEADER COMPONENT ───
const DetailHeader = () => {
  const router = useRouter();
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={C.textPrimary} />
      </TouchableOpacity>
      <View style={styles.headerTitleRow}>
        <Text style={styles.headerTitle} numberOfLines={1}>Complete Blood Count</Text>
      </View>
      <TouchableOpacity style={styles.shareButton}>
        <Ionicons name="share-outline" size={22} color={C.textPrimary} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.heartButton}>
        <Ionicons name="heart-outline" size={22} color={C.textPrimary} />
      </TouchableOpacity>
    </View>
  );
};

// ─── HERO SECTION ───
const HeroSection = () => (
  <View style={styles.heroSection}>
    <View style={styles.heroContent}>
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons name="water" size={48} color={C.primaryTeal} />
      </View>
      <View style={styles.heroTextContainer}>
        <Text style={styles.testName}>{TEST_INFO.name}</Text>
        <Text style={styles.testSubtitle}>{TEST_INFO.subtitle}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={16} color={C.ratingGold} />
          <Text style={styles.ratingText}>{TEST_INFO.rating}</Text>
          <Text style={styles.reviewsText}>({TEST_INFO.reviews.toLocaleString()} reviews)</Text>
        </View>
      </View>
    </View>
    <View style={styles.priceContainer}>
      <View style={styles.priceRow}>
        <Text style={styles.discountBadge}>{TEST_INFO.discount}</Text>
        <Text style={styles.mrpText}>₹{TEST_INFO.mrp}</Text>
      </View>
      <Text style={styles.priceText}>₹{TEST_INFO.price}</Text>
    </View>
    <View style={styles.ctaButtons}>
      <TouchableOpacity style={styles.addToCartBtn}>
        <Ionicons name="cart-outline" size={20} color={C.primaryTeal} />
        <Text style={styles.addToCartText}>Add to Cart</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.bookNowBtn}>
        <Text style={styles.bookNowText}>Book Now</Text>
        <Ionicons name="arrow-forward" size={20} color="#FFF" />
      </TouchableOpacity>
    </View>
  </View>
);

// ─── TEST INFORMATION SECTION ───
const TestInfoSection = () => (
  <View style={styles.infoSection}>
    <Text style={styles.sectionTitle}>About This Test</Text>
    <Text style={styles.descriptionText}>{TEST_INFO.description}</Text>
    
    <View style={styles.divider} />
    
    <Text style={styles.subsectionTitle}>Why This Test is Needed</Text>
    <Text style={styles.descriptionText}>{TEST_INFO.whyNeeded}</Text>
    
    <View style={styles.divider} />
    
    <Text style={styles.subsectionTitle}>Who Should Take This Test</Text>
    <Text style={styles.descriptionText}>{TEST_INFO.whoShouldTake}</Text>
  </View>
);

// ─── PARAMETERS SECTION ───
const ParametersSection = () => (
  <View style={styles.parametersSection}>
    <Text style={styles.sectionTitle}>Test Parameters ({TEST_INFO.parameters.length})</Text>
    <View style={styles.parametersGrid}>
      {TEST_INFO.parameters.map((param, index) => (
        <View key={index} style={styles.parameterCard}>
          <Text style={styles.paramName}>{param.name}</Text>
          <Text style={styles.paramNormal}>Normal: {param.normal}</Text>
          <Text style={styles.paramPurpose}>{param.purpose}</Text>
        </View>
      ))}
    </View>
  </View>
);

// ─── TEST PACKAGES SECTION ───
const TestPackagesSection = () => (
  <View style={styles.packagesSection}>
    <Text style={styles.sectionTitle}>Available Packages</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
      {TEST_PACKAGES.map((pkg) => (
        <TouchableOpacity key={pkg.id} style={[styles.packageCard, pkg.popular && styles.packageCardPopular]}>
          {pkg.popular && <View style={styles.popularBadge}><Text style={styles.popularBadgeText}>MOST POPULAR</Text></View>}
          <Text style={styles.packageName}>{pkg.name}</Text>
          <Text style={styles.packageTests}>{pkg.tests} Parameters</Text>
          <View style={styles.packagePriceRow}>
            <Text style={styles.packagePrice}>₹{pkg.price}</Text>
            <Text style={styles.packageMrp}>₹{pkg.mrp}</Text>
          </View>
          <TouchableOpacity style={[styles.packageBookBtn, pkg.popular && styles.packageBookBtnPopular]}>
            <Text style={[styles.packageBookText, pkg.popular && styles.packageBookTextPopular]}>Select</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

// ─── LAB LISTINGS SECTION ───
const LabListingsSection = () => (
  <View style={styles.labSection}>
    <View style={styles.labHeader}>
      <Text style={styles.sectionTitle}>Available Labs</Text>
      <TouchableOpacity>
        <Text style={styles.viewAllText}>View All</Text>
      </TouchableOpacity>
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
      {LAB_LISTINGS.map((lab) => (
        <TouchableOpacity key={lab.id} style={styles.labCard}>
          <View style={styles.labHeaderRow}>
            <View style={styles.labIconContainer}>
              <Ionicons name="medkit" size={24} color={C.primaryTeal} />
            </View>
            <View style={styles.labInfo}>
              <Text style={styles.labName}>{lab.name}</Text>
              <View style={styles.labRatingRow}>
                <Ionicons name="star" size={12} color={C.ratingGold} />
                <Text style={styles.labRating}>{lab.rating}</Text>
                <Text style={styles.labReviews}>({lab.reviews.toLocaleString()})</Text>
              </View>
            </View>
            {lab.accredited && (
              <View style={styles.accreditedBadge}>
                <MaterialIcons name="verified" size={14} color={C.successGreen} />
              </View>
            )}
          </View>
          <View style={styles.labDetails}>
            <View style={styles.labDetailItem}>
              <Ionicons name="location-outline" size={14} color={C.textSecondary} />
              <Text style={styles.labDetailText}>{lab.distance}</Text>
            </View>
            <View style={styles.labDetailItem}>
              <Ionicons name="time-outline" size={14} color={C.textSecondary} />
              <Text style={styles.labDetailText}>Reports in 24 hrs</Text>
            </View>
          </View>
          <TouchableOpacity style={[styles.labBookBtn, !lab.available && styles.labBookBtnDisabled]} disabled={!lab.available}>
            <Text style={[styles.labBookText, !lab.available && styles.labBookTextDisabled]}>
              {lab.available ? 'Book Now' : 'Not Available'}
            </Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

// ─── SMART FILTERS SECTION ───
const SmartFiltersSection = () => (
  <View style={styles.filtersSection}>
    <Text style={styles.sectionTitle}>Smart Filters</Text>
    <View style={styles.filtersRow}>
      <TouchableOpacity style={styles.filterChip}>
        <Ionicons name="pricetag-outline" size={16} color={C.primaryTeal} />
        <Text style={styles.filterChipText}>Price: Low to High</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.filterChip}>
        <Ionicons name="star-outline" size={16} color={C.primaryTeal} />
        <Text style={styles.filterChipText}>Rating: 4.5+</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.filterChip}>
        <Ionicons name="home-outline" size={16} color={C.primaryTeal} />
        <Text style={styles.filterChipText}>Home Collection</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// ─── REVIEWS SECTION ───
const ReviewsSection = () => (
  <View style={styles.reviewsSection}>
    <View style={styles.reviewsHeader}>
      <Text style={styles.sectionTitle}>Reviews & Ratings</Text>
      <View style={styles.overallRating}>
        <Text style={styles.overallRatingText}>{TEST_INFO.rating}</Text>
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Ionicons key={star} name={star <= 4.7 ? "star" : "star-half"} size={16} color={C.ratingGold} />
          ))}
        </View>
        <Text style={styles.totalReviewsText}>{TEST_INFO.reviews.toLocaleString()} reviews</Text>
      </View>
    </View>
    {REVIEWS.map((review) => (
      <View key={review.id} style={styles.reviewCard}>
        <View style={styles.reviewHeader}>
          <View style={styles.reviewerAvatar}>
            <Text style={styles.reviewerInitial}>{review.name.charAt(0)}</Text>
          </View>
          <View style={styles.reviewerInfo}>
            <Text style={styles.reviewerName}>{review.name}</Text>
            <View style={styles.reviewDateRow}>
              <View style={styles.reviewStars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Ionicons key={star} name={star <= review.rating ? "star" : "star-outline"} size={12} color={C.ratingGold} />
                ))}
              </View>
              <Text style={styles.reviewDate}>{review.date}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.reviewComment}>{review.comment}</Text>
        <TouchableOpacity style={styles.helpfulButton}>
          <Ionicons name="thumbs-up-outline" size={14} color={C.textSecondary} />
          <Text style={styles.helpfulText}>Helpful ({review.helpful})</Text>
        </TouchableOpacity>
      </View>
    ))}
    <TouchableOpacity style={styles.viewAllReviewsBtn}>
      <Text style={styles.viewAllReviewsText}>View All Reviews</Text>
    </TouchableOpacity>
  </View>
);

// ─── FAQ SECTION ───
const FAQSection = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <View style={styles.faqSection}>
      <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
      {FAQS.map((faq) => (
        <TouchableOpacity 
          key={faq.id} 
          style={styles.faqItem}
          onPress={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
        >
          <View style={styles.faqQuestionRow}>
            <Text style={styles.faqQuestion}>{faq.question}</Text>
            <Ionicons 
              name={expandedId === faq.id ? "chevron-up" : "chevron-down"} 
              size={20} 
              color={C.textSecondary} 
            />
          </View>
          {expandedId === faq.id && (
            <Text style={styles.faqAnswer}>{faq.answer}</Text>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─── FINAL CTA SECTION ───
const FinalCTASection = () => (
  <View style={styles.finalCtaSection}>
    <View style={styles.finalCtaContent}>
      <View style={styles.finalCtaInfo}>
        <Text style={styles.finalCtaPrice}>₹{TEST_INFO.price}</Text>
        <Text style={styles.finalCtaSavings}>Save ₹{TEST_INFO.mrp - TEST_INFO.price}</Text>
      </View>
      <View style={styles.finalCtaButtons}>
        <TouchableOpacity style={styles.consultDoctorBtn}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color={C.primaryTeal} />
          <Text style={styles.consultDoctorText}>Consult Doctor</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bookTestBtn}>
          <Text style={styles.bookTestText}>Book Test</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

// ─── MAIN SCREEN ───
export default function CBCTestDetail() {
  const scrollRef = useRef(null);
  const [showGoTop, setShowGoTop] = useState(false);

  const handleScroll = useCallback((event) => {
    const y = event.nativeEvent.contentOffset.y;
    setShowGoTop(y > 500);
  }, []);

  const scrollToTop = useCallback(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <DetailHeader />
      <ScrollView
        ref={scrollRef}
        style={styles.container}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        <HeroSection />
        <TestInfoSection />
        <ParametersSection />
        <TestPackagesSection />
        <LabListingsSection />
        <SmartFiltersSection />
        <ReviewsSection />
        <FAQSection />
        <View style={{ height: 20 }} />
      </ScrollView>
      {showGoTop && (
        <TouchableOpacity style={styles.goTopButton} onPress={scrollToTop}>
          <Ionicons name="arrow-up" size={16} color="#FFF" />
        </TouchableOpacity>
      )}
      <FinalCTASection />
    </SafeAreaView>
  );
}

// ─── STYLES ───
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bgWhite },
  container: { flex: 1, backgroundColor: C.bgLight },
  
  // Header
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, backgroundColor: C.bgWhite, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  backButton: { padding: 6 },
  headerTitleRow: { flex: 1, marginHorizontal: 8 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary },
  shareButton: { padding: 6 },
  heartButton: { padding: 6 },

  // Hero Section
  heroSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  heroContent: { flexDirection: 'row', marginBottom: 16 },
  iconContainer: { width: 80, height: 80, borderRadius: 16, backgroundColor: '#E0F7F7', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  heroTextContainer: { flex: 1, justifyContent: 'center' },
  testName: { fontSize: 20, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  testSubtitle: { fontSize: 13, color: C.textSecondary, marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginLeft: 4 },
  reviewsText: { fontSize: 12, color: C.textSecondary, marginLeft: 4 },
  priceContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  discountBadge: { backgroundColor: C.discountRed, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4, marginRight: 8 },
  discountBadgeText: { fontSize: 12, fontWeight: '700', color: '#FFF' },
  mrpText: { fontSize: 16, color: C.textSecondary, textDecorationLine: 'line-through' },
  priceText: { fontSize: 28, fontWeight: '800', color: C.primaryTeal },
  ctaButtons: { flexDirection: 'row', gap: 12 },
  addToCartBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.primaryTeal, borderRadius: 12, paddingVertical: 14, gap: 8 },
  addToCartText: { fontSize: 15, fontWeight: '700', color: C.primaryTeal },
  bookNowBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.primaryOrange, borderRadius: 12, paddingVertical: 14, gap: 8 },
  bookNowText: { fontSize: 15, fontWeight: '700', color: '#FFF' },

  // Info Section
  infoSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary, marginBottom: 12 },
  subsectionTitle: { fontSize: 15, fontWeight: '600', color: C.textPrimary, marginBottom: 8, marginTop: 12 },
  descriptionText: { fontSize: 14, color: C.textSecondary, lineHeight: 22 },
  divider: { height: 1, backgroundColor: C.borderLight, marginVertical: 16 },

  // Parameters Section
  parametersSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  parametersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  parameterCard: { width: (SCREEN_WIDTH - 44) / 2, backgroundColor: C.bgGrey, borderRadius: 10, padding: 12 },
  paramName: { fontSize: 13, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  paramNormal: { fontSize: 11, color: C.successGreen, marginBottom: 2 },
  paramPurpose: { fontSize: 10, color: C.textSecondary },

  // Packages Section
  packagesSection: { backgroundColor: C.bgWhite, paddingVertical: 20, marginTop: 12 },
  packageCard: { width: 160, backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginLeft: 16, borderWidth: 1, borderColor: C.borderLight },
  packageCardPopular: { borderColor: C.primaryTeal, backgroundColor: '#E8F7F7' },
  popularBadge: { backgroundColor: C.primaryTeal, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, alignSelf: 'flex-start', marginBottom: 8 },
  popularBadgeText: { fontSize: 9, fontWeight: '700', color: '#FFF' },
  packageName: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  packageTests: { fontSize: 12, color: C.textSecondary, marginBottom: 8 },
  packagePriceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  packagePrice: { fontSize: 16, fontWeight: '700', color: C.primaryTeal },
  packageMrp: { fontSize: 12, color: C.textSecondary, textDecorationLine: 'line-through', marginLeft: 6 },
  packageBookBtn: { backgroundColor: C.bgWhite, borderRadius: 8, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: C.primaryTeal },
  packageBookBtnPopular: { backgroundColor: C.primaryTeal },
  packageBookText: { fontSize: 13, fontWeight: '700', color: C.primaryTeal },
  packageBookTextPopular: { color: '#FFF' },

  // Lab Section
  labSection: { backgroundColor: C.bgWhite, paddingVertical: 20, marginTop: 12 },
  labHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12 },
  viewAllText: { fontSize: 14, fontWeight: '600', color: C.primaryOrange },
  labCard: { width: 280, backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginLeft: 16, borderWidth: 1, borderColor: C.borderLight },
  labHeaderRow: { flexDirection: 'row', marginBottom: 12 },
  labIconContainer: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E0F7F7', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  labInfo: { flex: 1 },
  labName: { fontSize: 15, fontWeight: '700', color: C.textPrimary, marginBottom: 2 },
  labRatingRow: { flexDirection: 'row', alignItems: 'center' },
  labRating: { fontSize: 13, fontWeight: '700', color: C.textPrimary, marginLeft: 2 },
  labReviews: { fontSize: 11, color: C.textSecondary, marginLeft: 2 },
  accreditedBadge: { marginLeft: 'auto' },
  labDetails: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  labDetailItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  labDetailText: { fontSize: 12, color: C.textSecondary },
  labBookBtn: { backgroundColor: C.primaryTeal, borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  labBookBtnDisabled: { backgroundColor: C.border },
  labBookText: { fontSize: 14, fontWeight: '700', color: '#FFF' },
  labBookTextDisabled: { color: C.textSecondary },

  // Filters Section
  filtersSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  filtersRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.bgGrey, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, gap: 6, borderWidth: 1, borderColor: C.borderLight },
  filterChipText: { fontSize: 13, color: C.primaryTeal, fontWeight: '500' },

  // Reviews Section
  reviewsSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  reviewsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  overallRating: { alignItems: 'center' },
  overallRatingText: { fontSize: 32, fontWeight: '800', color: C.textPrimary },
  starsRow: { flexDirection: 'row', marginVertical: 4 },
  totalReviewsText: { fontSize: 12, color: C.textSecondary },
  reviewCard: { backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginBottom: 12 },
  reviewHeader: { flexDirection: 'row', marginBottom: 10 },
  reviewerAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.primaryTeal, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  reviewerInitial: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  reviewerInfo: { flex: 1 },
  reviewerName: { fontSize: 14, fontWeight: '600', color: C.textPrimary, marginBottom: 2 },
  reviewDateRow: { flexDirection: 'row', alignItems: 'center' },
  reviewStars: { flexDirection: 'row', marginRight: 8 },
  reviewDate: { fontSize: 11, color: C.textSecondary },
  reviewComment: { fontSize: 13, color: C.textSecondary, lineHeight: 20, marginBottom: 10 },
  helpfulButton: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  helpfulText: { fontSize: 12, color: C.textSecondary },
  viewAllReviewsBtn: { alignItems: 'center', paddingVertical: 12 },
  viewAllReviewsText: { fontSize: 14, fontWeight: '600', color: C.primaryOrange },

  // FAQ Section
  faqSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  faqItem: { borderBottomWidth: 1, borderBottomColor: C.borderLight, paddingVertical: 14 },
  faqQuestionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { fontSize: 14, fontWeight: '600', color: C.textPrimary, flex: 1, marginRight: 10 },
  faqAnswer: { fontSize: 13, color: C.textSecondary, marginTop: 10, lineHeight: 20 },

  // Final CTA
  finalCtaSection: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.bgWhite, borderTopWidth: 1, borderTopColor: C.borderLight, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.1, shadowRadius: 6 },
  finalCtaContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  finalCtaInfo: {},
  finalCtaPrice: { fontSize: 24, fontWeight: '800', color: C.textPrimary },
  finalCtaSavings: { fontSize: 12, color: C.successGreen },
  finalCtaButtons: { flexDirection: 'row', gap: 10 },
  consultDoctorBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F7F7', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 12, gap: 6 },
  consultDoctorText: { fontSize: 13, fontWeight: '600', color: C.primaryTeal },
  bookTestBtn: { backgroundColor: C.primaryOrange, borderRadius: 10, paddingHorizontal: 24, paddingVertical: 12 },
  bookTestText: { fontSize: 15, fontWeight: '700', color: '#FFF' },

  // Floating
  goTopButton: { position: 'absolute', bottom: 100, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: C.primaryTeal, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
