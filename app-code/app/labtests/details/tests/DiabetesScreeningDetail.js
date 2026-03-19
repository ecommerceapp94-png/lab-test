/**
 * APOLLO 24|7 - DIABETES SCREENING TEST DETAIL SCREEN
 * Premium, production-ready detail page inspired by PharmEasy, Tata 1mg, Apollo 24/7
 */
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const C = {
  primaryOrange: '#E05A2B',
  primaryTeal: '#006060',
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  bgWhite: '#FFFFFF',
  bgLight: '#F8F9FA',
  bgGrey: '#F5F5F5',
  borderLight: '#E8E8E8',
  successGreen: '#4CAF50',
  ratingGold: '#F4C430',
  discountRed: '#D32F2F',
};

const TEST_INFO = {
  name: 'Diabetes Screening',
  subtitle: '2 Parameters • 15 Labs Available',
  price: 299,
  mrp: 600,
  discount: '50% OFF',
  rating: 4.6,
  reviews: 4520,
  description: 'Diabetes Screening test measures blood glucose levels to detect diabetes and pre-diabetes. It includes Fasting Blood Sugar (FBS) and Post Prandial (PP) blood sugar tests.',
  whyNeeded: 'Early detection of diabetes is crucial for preventing complications. Regular screening helps in timely diagnosis and management of blood sugar levels.',
  whoShouldTake: '• People above 35 years\n• Overweight individuals\n• Those with family history of diabetes\n• Women with gestational diabetes history\n• People with sedentary lifestyle',
  parameters: [
    { name: 'Fasting Blood Sugar', normal: '70-100 mg/dL', purpose: 'Blood glucose after fasting' },
    { name: 'Post Prandial Sugar', normal: 'Less than 140 mg/dL', purpose: 'Blood glucose after meals' },
  ],
};

const TEST_PACKAGES = [
  { id: '1', name: 'Diabetes Screening', price: 299, mrp: 600, tests: 2, popular: true },
  { id: '2', name: 'Diabetes Panel', price: 499, mrp: 1000, tests: 4, popular: false },
  { id: '3', name: 'Glucose Tolerance', price: 399, mrp: 800, tests: 3, popular: false },
];

const LAB_LISTINGS = [
  { id: '1', name: 'Apollo Diagnostics', rating: 4.8, reviews: 12540, distance: '1.2 km', available: true },
  { id: '2', name: 'Dr. Lal PathLabs', rating: 4.7, reviews: 8920, distance: '2.5 km', available: true },
  { id: '3', name: 'Metropolis Healthcare', rating: 4.6, reviews: 6540, distance: '3.1 km', available: true },
];

const REVIEWS = [
  { id: '1', name: 'Rajesh Kumar', rating: 5, date: '2024-01-20', comment: 'Quick and accurate results. Very helpful for monitoring my diabetes.', helpful: 78 },
  { id: '2', name: 'Sunita Devi', rating: 4, date: '2024-01-18', comment: 'Good service with professional staff. Reports delivered on time.', helpful: 34 },
];

const FAQS = [
  { id: '1', question: 'Do I need to fast before diabetes test?', answer: 'Yes, you need to fast for 8-12 hours before Fasting Blood Sugar test. Water is allowed.' },
  { id: '2', question: 'What is normal blood sugar level?', answer: 'Fasting blood sugar normal range is 70-100 mg/dL. PP should be less than 140 mg/dL.' },
  { id: '3', question: 'How often should I test for diabetes?', answer: 'If normal, test every 3 years. If pre-diabetic, test annually. Diabetics as per doctor advice.' },
];

const DetailHeader = () => {
  const router = useRouter();
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={C.textPrimary} />
      </TouchableOpacity>
      <View style={styles.headerTitleRow}>
        <Text style={styles.headerTitle} numberOfLines={1}>Diabetes Screening</Text>
      </View>
      <TouchableOpacity style={styles.shareButton}><Ionicons name="share-outline" size={22} color={C.textPrimary} /></TouchableOpacity>
      <TouchableOpacity style={styles.heartButton}><Ionicons name="heart-outline" size={22} color={C.textPrimary} /></TouchableOpacity>
    </View>
  );
};

const HeroSection = () => (
  <View style={styles.heroSection}>
    <View style={styles.heroContent}>
      <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
        <MaterialCommunityIcons name="water" size={48} color="#1976D2" />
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

const LabListingsSection = () => (
  <View style={styles.labSection}>
    <View style={styles.labHeader}>
      <Text style={styles.sectionTitle}>Available Labs</Text>
      <TouchableOpacity><Text style={styles.viewAllText}>View All</Text></TouchableOpacity>
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
      {LAB_LISTINGS.map((lab) => (
        <TouchableOpacity key={lab.id} style={styles.labCard}>
          <View style={styles.labHeaderRow}>
            <View style={[styles.labIconContainer, { backgroundColor: '#E3F2FD' }]}>
              <Ionicons name="medkit" size={24} color="#1976D2" />
            </View>
            <View style={styles.labInfo}>
              <Text style={styles.labName}>{lab.name}</Text>
              <View style={styles.labRatingRow}>
                <Ionicons name="star" size={12} color={C.ratingGold} />
                <Text style={styles.labRating}>{lab.rating}</Text>
                <Text style={styles.labReviews}>({lab.reviews.toLocaleString()})</Text>
              </View>
            </View>
          </View>
          <View style={styles.labDetails}>
            <View style={styles.labDetailItem}><Ionicons name="location-outline" size={14} color={C.textSecondary} /><Text style={styles.labDetailText}>{lab.distance}</Text></View>
            <View style={styles.labDetailItem}><Ionicons name="time-outline" size={14} color={C.textSecondary} /><Text style={styles.labDetailText}>Reports in 24 hrs</Text></View>
          </View>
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
    <View style={styles.reviewsHeader}>
      <Text style={styles.sectionTitle}>Reviews & Ratings</Text>
      <View style={styles.overallRating}>
        <Text style={styles.overallRatingText}>{TEST_INFO.rating}</Text>
        <View style={styles.starsRow}>{[1,2,3,4,5].map((s) => <Ionicons key={s} name={s<=4.6?"star":"star-half"} size={16} color={C.ratingGold} />)}</View>
        <Text style={styles.totalReviewsText}>{TEST_INFO.reviews.toLocaleString()} reviews</Text>
      </View>
    </View>
    {REVIEWS.map((r) => (
      <View key={r.id} style={styles.reviewCard}>
        <View style={styles.reviewHeader}>
          <View style={[styles.reviewerAvatar, { backgroundColor: '#1976D2' }]}><Text style={styles.reviewerInitial}>{r.name.charAt(0)}</Text></View>
          <View style={styles.reviewerInfo}>
            <Text style={styles.reviewerName}>{r.name}</Text>
            <View style={styles.reviewDateRow}>
              <View style={styles.reviewStars}>{[1,2,3,4,5].map((s) => <Ionicons key={s} name={s<=r.rating?"star":"star-outline"} size={12} color={C.ratingGold} />)}</View>
              <Text style={styles.reviewDate}>{r.date}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.reviewComment}>{r.comment}</Text>
        <TouchableOpacity style={styles.helpfulButton}><Ionicons name="thumbs-up-outline" size={14} color={C.textSecondary} /><Text style={styles.helpfulText}>Helpful ({r.helpful})</Text></TouchableOpacity>
      </View>
    ))}
    <TouchableOpacity style={styles.viewAllReviewsBtn}><Text style={styles.viewAllReviewsText}>View All Reviews</Text></TouchableOpacity>
  </View>
);

const FAQSection = () => {
  const [expandedId, setExpandedId] = useState(null);
  return (
    <View style={styles.faqSection}>
      <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
      {FAQS.map((faq) => (
        <TouchableOpacity key={faq.id} style={styles.faqItem} onPress={() => setExpandedId(expandedId === faq.id ? null : faq.id)}>
          <View style={styles.faqQuestionRow}>
            <Text style={styles.faqQuestion}>{faq.question}</Text>
            <Ionicons name={expandedId === faq.id ? "chevron-up" : "chevron-down"} size={20} color={C.textSecondary} />
          </View>
          {expandedId === faq.id && <Text style={styles.faqAnswer}>{faq.answer}</Text>}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const FinalCTASection = () => (
  <View style={styles.finalCtaSection}>
    <View style={styles.finalCtaContent}>
      <View style={styles.finalCtaInfo}>
        <Text style={styles.finalCtaPrice}>₹{TEST_INFO.price}</Text>
        <Text style={styles.finalCtaSavings}>Save ₹{TEST_INFO.mrp - TEST_INFO.price}</Text>
      </View>
      <View style={styles.finalCtaButtons}>
        <TouchableOpacity style={styles.consultDoctorBtn}><Ionicons name="chatbubble-ellipses-outline" size={18} color={C.primaryTeal} /><Text style={styles.consultDoctorText}>Consult Doctor</Text></TouchableOpacity>
        <TouchableOpacity style={styles.bookTestBtn}><Text style={styles.bookTestText}>Book Test</Text></TouchableOpacity>
      </View>
    </View>
  </View>
);

export default function DiabetesScreeningDetail() {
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
        <TestInfoSection />
        <ParametersSection />
        <TestPackagesSection />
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
  testName: { fontSize: 20, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  testSubtitle: { fontSize: 13, color: C.textSecondary, marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginLeft: 4 },
  reviewsText: { fontSize: 12, color: C.textSecondary, marginLeft: 4 },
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
  parametersSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  parametersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  parameterCard: { width: (SCREEN_WIDTH - 44) / 2, backgroundColor: C.bgGrey, borderRadius: 10, padding: 12 },
  paramName: { fontSize: 13, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  paramNormal: { fontSize: 11, color: C.successGreen, marginBottom: 2 },
  paramPurpose: { fontSize: 10, color: C.textSecondary },
  packagesSection: { backgroundColor: C.bgWhite, paddingVertical: 20, marginTop: 12 },
  packageCard: { width: 160, backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginLeft: 16, borderWidth: 1, borderColor: C.borderLight },
  packageCardPopular: { borderColor: '#1976D2', backgroundColor: '#E3F2FD' },
  popularBadge: { backgroundColor: '#1976D2', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, alignSelf: 'flex-start', marginBottom: 8 },
  popularBadgeText: { fontSize: 9, fontWeight: '700', color: '#FFF' },
  packageName: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  packageTests: { fontSize: 12, color: C.textSecondary, marginBottom: 8 },
  packagePriceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  packagePrice: { fontSize: 16, fontWeight: '700', color: '#1976D2' },
  packageMrp: { fontSize: 12, color: C.textSecondary, textDecorationLine: 'line-through', marginLeft: 6 },
  packageBookBtn: { backgroundColor: C.bgWhite, borderRadius: 8, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: '#1976D2' },
  packageBookBtnPopular: { backgroundColor: '#1976D2' },
  packageBookText: { fontSize: 13, fontWeight: '700', color: '#1976D2' },
  packageBookTextPopular: { color: '#FFF' },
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
  labDetails: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  labDetailItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  labDetailText: { fontSize: 12, color: C.textSecondary },
  labBookBtn: { backgroundColor: '#1976D2', borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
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
  finalCtaSection: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.bgWhite, borderTopWidth: 1, borderTopColor: C.borderLight, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.1, shadowRadius: 6 },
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
