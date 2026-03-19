/**
 * APOLLO 24|7 - LIPID PROFILE TEST DETAIL SCREEN
 */
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const C = { primaryOrange: '#E05A2B', primaryTeal: '#006060', textPrimary: '#1A1A1A', textSecondary: '#666666', bgWhite: '#FFFFFF', bgLight: '#F8F9FA', bgGrey: '#F5F5F5', borderLight: '#E8E8E8', successGreen: '#4CAF50', ratingGold: '#F4C430', discountRed: '#D32F2F' };

const TEST_INFO = { name: 'Lipid Profile', subtitle: '9 Parameters • 14 Labs Available', price: 499, mrp: 1000, discount: '50% OFF', rating: 4.7, reviews: 3200 };

const TEST_PACKAGES = [{ id: '1', name: 'Lipid Profile', price: 499, mrp: 1000, tests: 9, popular: true }, { id: '2', name: 'Lipid + Heart', price: 899, mrp: 1800, tests: 12, popular: false }];
const LAB_LISTINGS = [{ id: '1', name: 'Apollo Diagnostics', rating: 4.8, reviews: 12540, distance: '1.2 km', available: true }, { id: '2', name: 'Dr. Lal PathLabs', rating: 4.7, reviews: 8920, distance: '2.5 km', available: true }];
const REVIEWS = [{ id: '1', name: 'Vijay Malhotra', rating: 5, date: '2024-01-22', comment: 'Very detailed report. Good for heart health monitoring.', helpful: 48 }];
const FAQS = [{ id: '1', question: 'Do I need to fast for Lipid Profile?', answer: 'Yes, you need to fast for 9-12 hours before the test. Only water is allowed.' }];

const DetailHeader = () => { const router = useRouter(); return (<View style={styles.header}><TouchableOpacity style={styles.backButton} onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={C.textPrimary} /></TouchableOpacity><View style={styles.headerTitleRow}><Text style={styles.headerTitle}>Lipid Profile</Text></View><TouchableOpacity style={styles.shareButton}><Ionicons name="share-outline" size={22} color={C.textPrimary} /></TouchableOpacity><TouchableOpacity style={styles.heartButton}><Ionicons name="heart-outline" size={22} color={C.textPrimary} /></TouchableOpacity></View>); };

const HeroSection = () => (<View style={styles.heroSection}><View style={styles.heroContent}><View style={[styles.iconContainer, { backgroundColor: '#FFEBEE' }]}><MaterialCommunityIcons name="heart" size={48} color="#D32F2F" /></View><View style={styles.heroTextContainer}><Text style={styles.testName}>{TEST_INFO.name}</Text><Text style={styles.testSubtitle}>{TEST_INFO.subtitle}</Text><View style={styles.ratingRow}><Ionicons name="star" size={16} color={C.ratingGold} /><Text style={styles.ratingText}>{TEST_INFO.rating}</Text><Text style={styles.reviewsText}>({TEST_INFO.reviews.toLocaleString()} reviews)</Text></View></View></View><View style={styles.priceContainer}><View style={styles.priceRow}><Text style={styles.discountBadge}>{TEST_INFO.discount}</Text><Text style={styles.mrpText}>₹{TEST_INFO.mrp}</Text></View><Text style={styles.priceText}>₹{TEST_INFO.price}</Text></View><View style={styles.ctaButtons}><TouchableOpacity style={styles.addToCartBtn}><Ionicons name="cart-outline" size={20} color={C.primaryTeal} /><Text style={styles.addToCartText}>Add to Cart</Text></TouchableOpacity><TouchableOpacity style={styles.bookNowBtn}><Text style={styles.bookNowText}>Book Now</Text><Ionicons name="arrow-forward" size={20} color="#FFF" /></TouchableOpacity></View></View>);

const TestInfoSection = () => (<View style={styles.infoSection}><Text style={styles.sectionTitle}>About This Test</Text><Text style={styles.descriptionText}>Lipid Profile measures cholesterol and triglyceride levels in your blood. It helps assess heart disease risk and monitor treatment effectiveness.</Text><View style={styles.divider} /><Text style={styles.subsectionTitle}>Why This Test is Needed</Text><Text style={styles.descriptionText}>High cholesterol often has no symptoms but increases heart disease risk. Regular testing helps in early detection and management.</Text><View style={styles.divider} /><Text style={styles.subsectionTitle}>Who Should Take This Test</Text><Text style={styles.descriptionText}>• Adults over 20 years\n• People with family history of heart disease\n• Those with diabetes or hypertension\n• Overweight individuals</Text></View>);

const ParametersSection = () => {
  const params = [{ name: 'Total Cholesterol', normal: '<200 mg/dL', purpose: 'Total cholesterol' }, { name: 'Triglycerides', normal: '<150 mg/dL', purpose: 'Blood fat' }, { name: 'HDL Cholesterol', normal: '>40 mg/dL', purpose: 'Good cholesterol' }, { name: 'LDL Cholesterol', normal: '<100 mg/dL', purpose: 'Bad cholesterol' }, { name: 'VLDL', normal: '5-40 mg/dL', purpose: 'Very bad cholesterol' }, { name: 'TC/HDL Ratio', normal: '<3.5', purpose: 'Risk ratio' }, { name: 'LDL/HDL Ratio', normal: '<2.5', purpose: 'Risk ratio' }];
  return (<View style={styles.parametersSection}><Text style={styles.sectionTitle}>Test Parameters ({params.length})</Text><View style={styles.parametersGrid}>{params.map((p, i) => <View key={i} style={styles.parameterCard}><Text style={styles.paramName}>{p.name}</Text><Text style={styles.paramNormal}>Normal: {p.normal}</Text><Text style={styles.paramPurpose}>{p.purpose}</Text></View>)}</View></View>);
};

const TestPackagesSection = () => (<View style={styles.packagesSection}><Text style={styles.sectionTitle}>Available Packages</Text><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>{TEST_PACKAGES.map((pkg) => <TouchableOpacity key={pkg.id} style={[styles.packageCard, pkg.popular && styles.packageCardPopular]}>{pkg.popular && <View style={styles.popularBadge}><Text style={styles.popularBadgeText}>MOST POPULAR</Text></View>}<Text style={styles.packageName}>{pkg.name}</Text><Text style={styles.packageTests}>{pkg.tests} Parameters</Text><View style={styles.packagePriceRow}><Text style={styles.packagePrice}>₹{pkg.price}</Text><Text style={styles.packageMrp}>₹{pkg.mrp}</Text></View><TouchableOpacity style={[styles.packageBookBtn, pkg.popular && styles.packageBookBtnPopular]}><Text style={[styles.packageBookText, pkg.popular && styles.packageBookTextPopular]}>Select</Text></TouchableOpacity></TouchableOpacity>)}</ScrollView></View>);

const LabListingsSection = () => (<View style={styles.labSection}><View style={styles.labHeader}><Text style={styles.sectionTitle}>Available Labs</Text><TouchableOpacity><Text style={styles.viewAllText}>View All</Text></TouchableOpacity></View><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>{LAB_LISTINGS.map((lab) => <TouchableOpacity key={lab.id} style={styles.labCard}><View style={styles.labHeaderRow}><View style={[styles.labIconContainer, { backgroundColor: '#FFEBEE' }]}><Ionicons name="medkit" size={24} color="#D32F2F" /></View><View style={styles.labInfo}><Text style={styles.labName}>{lab.name}</Text><View style={styles.labRatingRow}><Ionicons name="star" size={12} color={C.ratingGold} /><Text style={styles.labRating}>{lab.rating}</Text></View></View></View><View style={styles.labDetails}><View style={styles.labDetailItem}><Ionicons name="location-outline" size={14} color={C.textSecondary} /><Text style={styles.labDetailText}>{lab.distance}</Text></View></View><TouchableOpacity style={styles.labBookBtn}><Text style={styles.labBookText}>Book Now</Text></TouchableOpacity></TouchableOpacity>)}</ScrollView></View>);

const SmartFiltersSection = () => (<View style={styles.filtersSection}><Text style={styles.sectionTitle}>Smart Filters</Text><View style={styles.filtersRow}><TouchableOpacity style={styles.filterChip}><Ionicons name="pricetag-outline" size={16} color={C.primaryTeal} /><Text style={styles.filterChipText}>Price: Low to High</Text></TouchableOpacity><TouchableOpacity style={styles.filterChip}><Ionicons name="star-outline" size={16} color={C.primaryTeal} /><Text style={styles.filterChipText}>Rating: 4.5+</Text></TouchableOpacity><TouchableOpacity style={styles.filterChip}><Ionicons name="home-outline" size={16} color={C.primaryTeal} /><Text style={styles.filterChipText}>Home Collection</Text></TouchableOpacity></View></View>);

const ReviewsSection = () => (<View style={styles.reviewsSection}><View style={styles.reviewsHeader}><Text style={styles.sectionTitle}>Reviews</Text><View style={styles.overallRating}><Text style={styles.overallRatingText}>{TEST_INFO.rating}</Text><View style={styles.starsRow}>{[1,2,3,4,5].map(s => <Ionicons key={s} name={s<=4.7?"star":"star-outline"} size={16} color={C.ratingGold} />)}</View></View></View>{REVIEWS.map(r => <View key={r.id} style={styles.reviewCard}><View style={styles.reviewHeader}><View style={[styles.reviewerAvatar, { backgroundColor: '#D32F2F' }]}><Text style={styles.reviewerInitial}>{r.name.charAt(0)}</Text></View><View style={styles.reviewerInfo}><Text style={styles.reviewerName}>{r.name}</Text><Text style={styles.reviewDate}>{r.date}</Text></View></View><Text style={styles.reviewComment}>{r.comment}</Text></View>)}</View>);

const FAQSection = () => { const [expandedId, setExpandedId] = useState(null); return (<View style={styles.faqSection}><Text style={styles.sectionTitle}>FAQs</Text>{FAQS.map(faq => <TouchableOpacity key={faq.id} style={styles.faqItem} onPress={() => setExpandedId(expandedId === faq.id ? null : faq.id)}><View style={styles.faqQuestionRow}><Text style={styles.faqQuestion}>{faq.question}</Text><Ionicons name={expandedId === faq.id ? "chevron-up" : "chevron-down"} size={20} color={C.textSecondary} /></View>{expandedId === faq.id && <Text style={styles.faqAnswer}>{faq.answer}</Text>}</TouchableOpacity>)}</View>); };

const FinalCTASection = () => (<View style={styles.finalCtaSection}><View style={styles.finalCtaContent}><View style={styles.finalCtaInfo}><Text style={styles.finalCtaPrice}>₹{TEST_INFO.price}</Text><Text style={styles.finalCtaSavings}>Save ₹{TEST_INFO.mrp - TEST_INFO.price}</Text></View><View style={styles.finalCtaButtons}><TouchableOpacity style={styles.consultDoctorBtn}><Ionicons name="chatbubble-ellipses-outline" size={18} color={C.primaryTeal} /><Text style={styles.consultDoctorText}>Consult Doctor</Text></TouchableOpacity><TouchableOpacity style={styles.bookTestBtn}><Text style={styles.bookTestText}>Book Test</Text></TouchableOpacity></View></View></View>);

export default function LipidProfileDetail() {
  const scrollRef = useRef(null);
  const [showGoTop, setShowGoTop] = useState(false);
  const handleScroll = useCallback((e) => setShowGoTop(e.nativeEvent.contentOffset.y > 500), []);
  const scrollToTop = useCallback(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), []);
  return (<SafeAreaView style={styles.safeArea} edges={['top']}><StatusBar barStyle="dark-content" backgroundColor="#FFF" /><DetailHeader /><ScrollView ref={scrollRef} style={styles.container} onScroll={handleScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}><HeroSection /><TestInfoSection /><ParametersSection /><TestPackagesSection /><LabListingsSection /><SmartFiltersSection /><ReviewsSection /><FAQSection /><View style={{ height: 20 }} /></ScrollView>{showGoTop && <TouchableOpacity style={styles.goTopButton} onPress={scrollToTop}><Ionicons name="arrow-up" size={16} color="#FFF" /></TouchableOpacity>}<FinalCTASection /></SafeAreaView>);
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
  packageCardPopular: { borderColor: '#D32F2F', backgroundColor: '#FFEBEE' },
  popularBadge: { backgroundColor: '#D32F2F', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, alignSelf: 'flex-start', marginBottom: 8 },
  popularBadgeText: { fontSize: 9, fontWeight: '700', color: '#FFF' },
  packageName: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  packageTests: { fontSize: 12, color: C.textSecondary, marginBottom: 8 },
  packagePriceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  packagePrice: { fontSize: 16, fontWeight: '700', color: '#D32F2F' },
  packageMrp: { fontSize: 12, color: C.textSecondary, textDecorationLine: 'line-through', marginLeft: 6 },
  packageBookBtn: { backgroundColor: C.bgWhite, borderRadius: 8, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: '#D32F2F' },
  packageBookBtnPopular: { backgroundColor: '#D32F2F' },
  packageBookText: { fontSize: 13, fontWeight: '700', color: '#D32F2F' },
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
  labDetails: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  labDetailItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  labDetailText: { fontSize: 12, color: C.textSecondary },
  labBookBtn: { backgroundColor: '#D32F2F', borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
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
  reviewCard: { backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginBottom: 12 },
  reviewHeader: { flexDirection: 'row', marginBottom: 10 },
  reviewerAvatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  reviewerInitial: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  reviewerInfo: { flex: 1 },
  reviewerName: { fontSize: 14, fontWeight: '600', color: C.textPrimary, marginBottom: 2 },
  reviewDate: { fontSize: 11, color: C.textSecondary },
  reviewComment: { fontSize: 13, color: C.textSecondary, lineHeight: 20 },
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
