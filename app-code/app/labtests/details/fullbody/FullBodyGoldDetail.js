/**
 * APOLLO 24|7 - FULL BODY HEALTH CHECKUP GOLD DETAIL SCREEN
 * Premium package detail page with comprehensive information
 */
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const C = { primaryOrange: '#E05A2B', primaryTeal: '#006060', textPrimary: '#1A1A1A', textSecondary: '#666666', bgWhite: '#FFFFFF', bgLight: '#F8F9FA', bgGrey: '#F5F5F5', borderLight: '#E8E8E8', successGreen: '#4CAF50', ratingGold: '#F4C430', discountRed: '#D32F2F' };

const PACKAGE_INFO = {
  name: 'Full Body Health Checkup Gold',
  subtitle: '75 Tests • Complete Body Analysis',
  price: 2080,
  mrp: 3200,
  discount: '35% OFF',
  rating: 4.8,
  reviews: 5420,
  description: 'Comprehensive full body health checkup that covers all essential tests for complete body analysis. Includes Vitamin B12 and comprehensive metabolic panel.',
  whyNeeded: 'Regular health checkups help in early detection of diseases, monitoring existing conditions, and maintaining optimal health. This package provides a complete picture of your health status.',
  whoShouldTake: '• Adults above 25 years\n• People with family history of diseases\n• Those with sedentary lifestyle\n• Regular health monitoring\n• Pre-employment checkup',
  features: ['Free Home Sample Collection', 'Same Day Report', 'NABL Accredited Labs', 'Free Doctor Consultation', 'Digital Reports'],
};

const INCLUDED_TESTS = [
  { category: 'Complete Blood Count (CBC)', tests: ['Hemoglobin', 'RBC Count', 'WBC Count', 'Platelet Count', 'MCV', 'MCH', 'Neutrophils', 'Lymphocytes'] },
  { category: 'Lipid Profile', tests: ['Total Cholesterol', 'Triglycerides', 'HDL', 'LDL', 'VLDL'] },
  { category: 'Liver Function Test', tests: ['SGOT', 'SGPT', 'Bilirubin', 'Alkaline Phosphatase', 'Total Protein'] },
  { category: 'Kidney Function Test', tests: ['Creatinine', 'BUN', 'Uric Acid', 'Electrolytes'] },
  { category: 'Diabetes Screening', tests: ['Fasting Blood Sugar', 'HbA1c'] },
  { category: 'Thyroid Profile', tests: ['T3', 'T4', 'TSH'] },
  { category: 'Vitamin Tests', tests: ['Vitamin B12', 'Vitamin D'] },
  { category: 'Iron Studies', tests: ['Serum Iron', 'Ferritin', 'TIBC'] },
];

const PACKAGE_VARIANTS = [
  { id: '1', name: 'Basic Health Checkup', price: 999, mrp: 2499, tests: 30, popular: false },
  { id: '2', name: 'Full Body Gold', price: 2080, mrp: 3200, tests: 75, popular: true },
  { id: '3', name: 'Full Body Platinum', price: 3894, mrp: 5998, tests: 102, popular: false },
];

const LAB_LISTINGS = [
  { id: '1', name: 'Apollo Diagnostics', rating: 4.8, reviews: 12540, distance: '1.2 km', available: true, accredited: true },
  { id: '2', name: 'Dr. Lal PathLabs', rating: 4.7, reviews: 8920, distance: '2.5 km', available: true, accredited: true },
  { id: '3', name: 'Metropolis Healthcare', rating: 4.6, reviews: 6540, distance: '3.1 km', available: true, accredited: true },
];

const REVIEWS = [
  { id: '1', name: 'Sanjay Gupta', rating: 5, date: '2024-01-25', comment: 'Excellent package! Got my full body checkup done. The report was very detailed and helpful.', helpful: 89 },
  { id: '2', name: 'Meera Shah', rating: 5, date: '2024-01-23', comment: 'Very comprehensive test. Free home collection was very convenient. Highly recommended!', helpful: 67 },
];

const FAQS = [
  { id: '1', question: 'How long does the health checkup take?', answer: 'The entire health checkup process takes about 30-45 minutes. Sample collection is done at your home or nearest lab.' },
  { id: '2', question: 'Do I need to fast before the test?', answer: 'Yes, you need to fast for 10-12 hours before the test. Only water is allowed.' },
  { id: '3', question: 'When will I receive my reports?', answer: 'Reports are typically delivered within 24-48 hours. You will receive an SMS notification when reports are ready.' },
  { id: '4', question: 'Is free home collection available?', answer: 'Yes, free home sample collection is available for this package in most cities.' },
];

const DetailHeader = () => {
  const router = useRouter();
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={C.textPrimary} /></TouchableOpacity>
      <View style={styles.headerTitleRow}><Text style={styles.headerTitle} numberOfLines={1}>Full Body Checkup Gold</Text></View>
      <TouchableOpacity style={styles.shareButton}><Ionicons name="share-outline" size={22} color={C.textPrimary} /></TouchableOpacity>
      <TouchableOpacity style={styles.heartButton}><Ionicons name="heart-outline" size={22} color={C.textPrimary} /></TouchableOpacity>
    </View>
  );
};

const HeroSection = () => (
  <View style={styles.heroSection}>
    <View style={styles.heroContent}>
      <View style={[styles.iconContainer, { backgroundColor: '#E8F5E9' }]}><MaterialCommunityIcons name="hospital-building" size={48} color="#2E7D32" /></View>
      <View style={styles.heroTextContainer}>
        <View style={styles.popularBadge}><Text style={styles.popularBadgeText}>BEST SELLER</Text></View>
        <Text style={styles.testName}>{PACKAGE_INFO.name}</Text>
        <Text style={styles.testSubtitle}>{PACKAGE_INFO.subtitle}</Text>
        <View style={styles.ratingRow}><Ionicons name="star" size={16} color={C.ratingGold} /><Text style={styles.ratingText}>{PACKAGE_INFO.rating}</Text><Text style={styles.reviewsText}>({PACKAGE_INFO.reviews.toLocaleString()} reviews)</Text></View>
      </View>
    </View>
    <View style={styles.featuresRow}>
      {PACKAGE_INFO.features.map((feature, index) => (
        <View key={index} style={styles.featureItem}><Ionicons name="checkmark-circle" size={14} color={C.successGreen} /><Text style={styles.featureText}>{feature}</Text></View>
      ))}
    </View>
    <View style={styles.priceContainer}>
      <View style={styles.priceRow}><Text style={styles.discountBadge}>{PACKAGE_INFO.discount}</Text><Text style={styles.mrpText}>₹{PACKAGE_INFO.mrp}</Text></View>
      <Text style={styles.priceText}>₹{PACKAGE_INFO.price}</Text>
    </View>
    <View style={styles.ctaButtons}>
      <TouchableOpacity style={styles.addToCartBtn}><Ionicons name="cart-outline" size={20} color={C.primaryTeal} /><Text style={styles.addToCartText}>Add to Cart</Text></TouchableOpacity>
      <TouchableOpacity style={styles.bookNowBtn}><Text style={styles.bookNowText}>Book Now</Text><Ionicons name="arrow-forward" size={20} color="#FFF" /></TouchableOpacity>
    </View>
  </View>
);

const PackageInfoSection = () => (
  <View style={styles.infoSection}>
    <Text style={styles.sectionTitle}>About This Package</Text>
    <Text style={styles.descriptionText}>{PACKAGE_INFO.description}</Text>
    <View style={styles.divider} />
    <Text style={styles.subsectionTitle}>Why This Package is Important</Text>
    <Text style={styles.descriptionText}>{PACKAGE_INFO.whyNeeded}</Text>
    <View style={styles.divider} />
    <Text style={styles.subsectionTitle}>Who Should Take This Package</Text>
    <Text style={styles.descriptionText}>{PACKAGE_INFO.whoShouldTake}</Text>
  </View>
);

const IncludedTestsSection = () => (
  <View style={styles.testsSection}>
    <Text style={styles.sectionTitle}>What's Included ({INCLUDED_TESTS.length} Categories)</Text>
    {INCLUDED_TESTS.map((category, index) => (
      <View key={index} style={styles.categoryCard}>
        <View style={styles.categoryHeader}>
          <Text style={styles.categoryName}>{category.category}</Text>
          <Text style={styles.categoryCount}>{category.tests.length} tests</Text>
        </View>
        <View style={styles.testsList}>
          {category.tests.map((test, testIndex) => (
            <View key={testIndex} style={styles.testItem}><Ionicons name="checkmark" size={12} color={C.successGreen} /><Text style={styles.testName}>{test}</Text></View>
          ))}
        </View>
      </View>
    ))}
  </View>
);

const PackageVariantsSection = () => (
  <View style={styles.variantsSection}>
    <Text style={styles.sectionTitle}>Other Packages</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
      {PACKAGE_VARIANTS.map((pkg) => (
        <TouchableOpacity key={pkg.id} style={[styles.variantCard, pkg.popular && styles.variantCardPopular]}>
          {pkg.popular && <View style={styles.variantPopularBadge}><Text style={styles.variantPopularText}>MOST POPULAR</Text></View>}
          <Text style={styles.variantName}>{pkg.name}</Text>
          <Text style={styles.variantTests}>{pkg.tests} Tests</Text>
          <View style={styles.variantPriceRow}><Text style={styles.variantPrice}>₹{pkg.price}</Text><Text style={styles.variantMrp}>₹{pkg.mrp}</Text></View>
          <TouchableOpacity style={[styles.variantBookBtn, pkg.popular && styles.variantBookBtnPopular]}><Text style={[styles.variantBookText, pkg.popular && styles.variantBookTextPopular]}>View</Text></TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

const LabListingsSection = () => (
  <View style={styles.labSection}>
    <View style={styles.labHeader}><Text style={styles.sectionTitle}>Available Labs</Text><TouchableOpacity><Text style={styles.viewAllText}>View All</Text></TouchableOpacity></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
      {LAB_LISTINGS.map((lab) => (
        <TouchableOpacity key={lab.id} style={styles.labCard}>
          <View style={styles.labHeaderRow}>
            <View style={[styles.labIconContainer, { backgroundColor: '#E8F5E9' }]}><Ionicons name="medkit" size={24} color="#2E7D32" /></View>
            <View style={styles.labInfo}><Text style={styles.labName}>{lab.name}</Text><View style={styles.labRatingRow}><Ionicons name="star" size={12} color={C.ratingGold} /><Text style={styles.labRating}>{lab.rating}</Text><Text style={styles.labReviews}>({lab.reviews.toLocaleString()})</Text></View></View>
            {lab.accredited && <View style={styles.accreditedBadge}><Ionicons name="checkmark-circle" size={18} color={C.successGreen} /></View>}
          </View>
          <View style={styles.labDetails}><View style={styles.labDetailItem}><Ionicons name="location-outline" size={14} color={C.textSecondary} /><Text style={styles.labDetailText}>{lab.distance}</Text></View><View style={styles.labDetailItem}><Ionicons name="time-outline" size={14} color={C.textSecondary} /><Text style={styles.labDetailText}>Reports in 24 hrs</Text></View></View>
          <TouchableOpacity style={styles.labBookBtn}><Text style={styles.labBookText}>Book Now</Text></TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

const SmartFiltersSection = () => (
  <View style={styles.filtersSection}>
    <Text style={styles.sectionTitle}>Smart Filters</Text>
    <View style={styles.filtersRow}>
      <TouchableOpacity style={styles.filterChip}><Ionicons name="pricetag-outline" size={16} color={C.primaryTeal} /><Text style={styles.filterChipText}>Price: Low to High</Text></TouchableOpacity>
      <TouchableOpacity style={styles.filterChip}><Ionicons name="star-outline" size={16} color={C.primaryTeal} /><Text style={styles.filterChipText}>Rating: 4.5+</Text></TouchableOpacity>
      <TouchableOpacity style={styles.filterChip}><Ionicons name="home-outline" size={16} color={C.primaryTeal} /><Text style={styles.filterChipText}>Home Collection</Text></TouchableOpacity>
    </View>
  </View>
);

const ReviewsSection = () => (
  <View style={styles.reviewsSection}>
    <View style={styles.reviewsHeader}><Text style={styles.sectionTitle}>Reviews & Ratings</Text><View style={styles.overallRating}><Text style={styles.overallRatingText}>{PACKAGE_INFO.rating}</Text><View style={styles.starsRow}>{[1,2,3,4,5].map(s => <Ionicons key={s} name={s<=4.8?"star":"star-outline"} size={16} color={C.ratingGold} />)}</View><Text style={styles.totalReviewsText}>{PACKAGE_INFO.reviews.toLocaleString()} reviews</Text></View></View>
    {REVIEWS.map(r => <View key={r.id} style={styles.reviewCard}><View style={styles.reviewHeader}><View style={[styles.reviewerAvatar, { backgroundColor: '#2E7D32' }]}><Text style={styles.reviewerInitial}>{r.name.charAt(0)}</Text></View><View style={styles.reviewerInfo}><Text style={styles.reviewerName}>{r.name}</Text><View style={styles.reviewDateRow}><View style={styles.reviewStars}>{[1,2,3,4,5].map(s => <Ionicons key={s} name={s<=r.rating?"star":"star-outline"} size={12} color={C.ratingGold} />)}</View><Text style={styles.reviewDate}>{r.date}</Text></View></View></View><Text style={styles.reviewComment}>{r.comment}</Text><TouchableOpacity style={styles.helpfulButton}><Ionicons name="thumbs-up-outline" size={14} color={C.textSecondary} /><Text style={styles.helpfulText}>Helpful ({r.helpful})</Text></TouchableOpacity></View>)}
    <TouchableOpacity style={styles.viewAllReviewsBtn}><Text style={styles.viewAllReviewsText}>View All Reviews</Text></TouchableOpacity>
  </View>
);

const FAQSection = () => { const [expandedId, setExpandedId] = useState(null); return (<View style={styles.faqSection}><Text style={styles.sectionTitle}>Frequently Asked Questions</Text>{FAQS.map(faq => <TouchableOpacity key={faq.id} style={styles.faqItem} onPress={() => setExpandedId(expandedId === faq.id ? null : faq.id)}><View style={styles.faqQuestionRow}><Text style={styles.faqQuestion}>{faq.question}</Text><Ionicons name={expandedId === faq.id ? "chevron-up" : "chevron-down"} size={20} color={C.textSecondary} /></View>{expandedId === faq.id && <Text style={styles.faqAnswer}>{faq.answer}</Text>}</TouchableOpacity>)}</View>); };

const FinalCTASection = () => (<View style={styles.finalCtaSection}><View style={styles.finalCtaContent}><View style={styles.finalCtaInfo}><Text style={styles.finalCtaPrice}>₹{PACKAGE_INFO.price}</Text><Text style={styles.finalCtaSavings}>Save ₹{PACKAGE_INFO.mrp - PACKAGE_INFO.price}</Text></View><View style={styles.finalCtaButtons}><TouchableOpacity style={styles.consultDoctorBtn}><Ionicons name="chatbubble-ellipses-outline" size={18} color={C.primaryTeal} /><Text style={styles.consultDoctorText}>Consult Doctor</Text></TouchableOpacity><TouchableOpacity style={styles.bookTestBtn}><Text style={styles.bookTestText}>Book Package</Text></TouchableOpacity></View></View></View>);

export default function FullBodyGoldDetail() {
  const scrollRef = useRef(null);
  const [showGoTop, setShowGoTop] = useState(false);
  const handleScroll = useCallback((e) => setShowGoTop(e.nativeEvent.contentOffset.y > 500), []);
  const scrollToTop = useCallback(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <DetailHeader />
      <ScrollView ref={scrollRef} style={styles.container} onScroll={handleScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
        <HeroSection />
        <PackageInfoSection />
        <IncludedTestsSection />
        <PackageVariantsSection />
        <LabListingsSection />
        <SmartFiltersSection />
        <ReviewsSection />
        <FAQSection />
        <View style={{ height: 20 }} />
      </ScrollView>
      {showGoTop && <TouchableOpacity style={styles.goTopButton} onPress={scrollToTop}><Ionicons name="arrow-up" size={16} color="#FFF" /></TouchableOpacity>}
      <FinalCTASection />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bgWhite }, container: { flex: 1, backgroundColor: C.bgLight },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, backgroundColor: C.bgWhite, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  backButton: { padding: 6 }, headerTitleRow: { flex: 1, marginHorizontal: 8 }, headerTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary },
  shareButton: { padding: 6 }, heartButton: { padding: 6 },
  heroSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  heroContent: { flexDirection: 'row', marginBottom: 16 },
  iconContainer: { width: 80, height: 80, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  heroTextContainer: { flex: 1, justifyContent: 'center' },
  popularBadge: { backgroundColor: '#2E7D32', borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start', marginBottom: 8 },
  popularBadgeText: { fontSize: 10, fontWeight: '700', color: '#FFF' },
  testName: { fontSize: 20, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  testSubtitle: { fontSize: 13, color: C.textSecondary, marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginLeft: 4 },
  reviewsText: { fontSize: 12, color: C.textSecondary, marginLeft: 4 },
  featuresRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  featureText: { fontSize: 12, color: C.textSecondary },
  priceContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  discountBadge: { backgroundColor: C.discountRed, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4, marginRight: 8 },
  mrpText: { fontSize: 16, color: C.textSecondary, textDecorationLine: 'line-through' },
  priceText: { fontSize: 28, fontWeight: '800', color: C.primaryTeal },
  ctaButtons: { flexDirection: 'row', gap: 12 },
  addToCartBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.primaryTeal, borderRadius: 12, paddingVertical: 14, gap: 8 },
  addToCartText: { fontSize: 15, fontWeight: '700', color: C.primaryTeal },
  bookNowBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.primaryOrange, borderRadius: 12, paddingVertical: 14, gap: 8 },
  bookNowText: { fontSize: 15, fontWeight: '700', color: '#FFF' },
  infoSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary, marginBottom: 12 },
  subsectionTitle: { fontSize: 15, fontWeight: '600', color: C.textPrimary, marginBottom: 8, marginTop: 12 },
  descriptionText: { fontSize: 14, color: C.textSecondary, lineHeight: 22 },
  divider: { height: 1, backgroundColor: C.borderLight, marginVertical: 16 },
  testsSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  categoryCard: { backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginBottom: 10 },
  categoryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  categoryName: { fontSize: 15, fontWeight: '700', color: C.textPrimary },
  categoryCount: { fontSize: 12, color: C.primaryTeal, fontWeight: '600' },
  testsList: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  testItem: { flexDirection: 'row', alignItems: 'center', gap: 4, width: '48%' },
  testName: { fontSize: 12, color: C.textSecondary },
  variantsSection: { backgroundColor: C.bgWhite, paddingVertical: 20, marginTop: 12 },
  variantCard: { width: 160, backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginLeft: 16, borderWidth: 1, borderColor: C.borderLight },
  variantCardPopular: { borderColor: '#2E7D32', backgroundColor: '#E8F5E9' },
  variantPopularBadge: { backgroundColor: '#2E7D32', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, alignSelf: 'flex-start', marginBottom: 8 },
  variantPopularText: { fontSize: 9, fontWeight: '700', color: '#FFF' },
  variantName: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  variantTests: { fontSize: 12, color: C.textSecondary, marginBottom: 8 },
  variantPriceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  variantPrice: { fontSize: 16, fontWeight: '700', color: '#2E7D32' },
  variantMrp: { fontSize: 12, color: C.textSecondary, textDecorationLine: 'line-through', marginLeft: 6 },
  variantBookBtn: { backgroundColor: C.bgWhite, borderRadius: 8, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: '#2E7D32' },
  variantBookBtnPopular: { backgroundColor: '#2E7D32' },
  variantBookText: { fontSize: 13, fontWeight: '700', color: '#2E7D32' },
  variantBookTextPopular: { color: '#FFF' },
  labSection: { backgroundColor: C.bgWhite, paddingVertical: 20, marginTop: 12 },
  labHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12 },
  viewAllText: { fontSize: 14, fontWeight: '600', color: C.primaryOrange },
  labCard: { width: 280, backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginLeft: 16, borderWidth: 1, borderColor: C.borderLight },
  labHeaderRow: { flexDirection: 'row', marginBottom: 12 },
  labIconContainer: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  labInfo: { flex: 1 },
  labName: { fontSize: 15, fontWeight: '700', color: C.textPrimary, marginBottom: 2 },
  labRatingRow: { flexDirection: 'row', alignItems: 'center' },
  labRating: { fontSize: 13, fontWeight: '700', color: C.textPrimary, marginLeft: 2 },
  labReviews: { fontSize: 11, color: C.textSecondary, marginLeft: 2 },
  accreditedBadge: { marginLeft: 'auto' },
  labDetails: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  labDetailItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  labDetailText: { fontSize: 12, color: C.textSecondary },
  labBookBtn: { backgroundColor: '#2E7D32', borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  labBookText: { fontSize: 14, fontWeight: '700', color: '#FFF' },
  filtersSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  filtersRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.bgGrey, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, gap: 6, borderWidth: 1, borderColor: C.borderLight },
  filterChipText: { fontSize: 13, color: C.primaryTeal, fontWeight: '500' },
  reviewsSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  reviewsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  overallRating: { alignItems: 'center' },
  overallRatingText: { fontSize: 32, fontWeight: '800', color: C.textPrimary },
  starsRow: { flexDirection: 'row', marginVertical: 4 },
  totalReviewsText: { fontSize: 12, color: C.textSecondary },
  reviewCard: { backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginBottom: 12 },
  reviewHeader: { flexDirection: 'row', marginBottom: 10 },
  reviewerAvatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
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
  faqSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  faqItem: { borderBottomWidth: 1, borderBottomColor: C.borderLight, paddingVertical: 14 },
  faqQuestionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { fontSize: 14, fontWeight: '600', color: C.textPrimary, flex: 1, marginRight: 10 },
  faqAnswer: { fontSize: 13, color: C.textSecondary, marginTop: 10, lineHeight: 20 },
  finalCtaSection: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.bgWhite, borderTopWidth: 1, borderTopColor: C.borderLight, elevation: 10 },
  finalCtaContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  finalCtaPrice: { fontSize: 24, fontWeight: '800', color: C.textPrimary },
  finalCtaSavings: { fontSize: 12, color: C.successGreen },
  finalCtaButtons: { flexDirection: 'row', gap: 10 },
  consultDoctorBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F7F7', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 12, gap: 6 },
  consultDoctorText: { fontSize: 13, fontWeight: '600', color: C.primaryTeal },
  bookTestBtn: { backgroundColor: C.primaryOrange, borderRadius: 10, paddingHorizontal: 24, paddingVertical: 12 },
  bookTestText: { fontSize: 15, fontWeight: '700', color: '#FFF' },
  goTopButton: { position: 'absolute', bottom: 100, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: C.primaryTeal, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
