/**
 * APOLLO 24|7 - BASIC HEALTH CHECKUP DETAIL SCREEN
 */
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const C = { primaryOrange: '#E05A2B', primaryTeal: '#006060', textPrimary: '#1A1A1A', textSecondary: '#666666', bgWhite: '#FFFFFF', bgLight: '#F8F9FA', bgGrey: '#F5F5F5', borderLight: '#E8E8E8', successGreen: '#4CAF50', ratingGold: '#F4C430', discountRed: '#D32F2F' };

const PACKAGE_INFO = { name: 'Basic Health Checkup', subtitle: '30 Tests • Essential Health Screening', price: 999, mrp: 2499, discount: '60% OFF', rating: 4.5, reviews: 3200, description: 'Basic health checkup package covering essential tests for overall health assessment.', features: ['Free Home Collection', 'Digital Reports', 'NABL Labs', '30 Tests Included'] };

const INCLUDED_TESTS = [
  { category: 'Complete Blood Count', tests: ['Hemoglobin', 'RBC', 'WBC', 'Platelets'] },
  { category: 'Lipid Profile', tests: ['Total Cholesterol', 'Triglycerides', 'HDL', 'LDL'] },
  { category: 'Liver Function', tests: ['SGOT', 'SGPT', 'Bilirubin'] },
  { category: 'Kidney Function', tests: ['Creatinine', 'BUN'] },
  { category: 'Diabetes', tests: ['Fasting Blood Sugar'] },
];

const LAB_LISTINGS = [{ id: '1', name: 'Apollo Diagnostics', rating: 4.8, distance: '1.2 km', available: true }, { id: '2', name: 'Dr. Lal PathLabs', rating: 4.7, distance: '2.5 km', available: true }];
const REVIEWS = [{ id: '1', name: 'Amit Sharma', rating: 5, date: '2024-01-20', comment: 'Good value for money. Quick reports.', helpful: 25 }];
const FAQS = [{ id: '1', question: 'Do I need to fast?', answer: 'Yes, 10-12 hours fasting required.' }];

const DetailHeader = () => { const router = useRouter(); return (<View style={styles.header}><TouchableOpacity style={styles.backButton} onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={C.textPrimary} /></TouchableOpacity><View style={styles.headerTitleRow}><Text style={styles.headerTitle}>Basic Health Checkup</Text></View><TouchableOpacity style={styles.shareButton}><Ionicons name="share-outline" size={22} color={C.textPrimary} /></TouchableOpacity></View>); };

const HeroSection = () => (<View style={styles.heroSection}><View style={styles.heroContent}><View style={[styles.iconContainer, { backgroundColor: '#E0F7F7' }]}><MaterialCommunityIcons name="hospital-building" size={48} color={C.primaryTeal} /></View><View style={styles.heroTextContainer}><Text style={styles.testName}>{PACKAGE_INFO.name}</Text><Text style={styles.testSubtitle}>{PACKAGE_INFO.subtitle}</Text><View style={styles.ratingRow}><Ionicons name="star" size={16} color={C.ratingGold} /><Text style={styles.ratingText}>{PACKAGE_INFO.rating}</Text><Text style={styles.reviewsText}>({PACKAGE_INFO.reviews.toLocaleString()} reviews)</Text></View></View></View><View style={styles.priceContainer}><View style={styles.priceRow}><Text style={styles.discountBadge}>{PACKAGE_INFO.discount}</Text><Text style={styles.mrpText}>₹{PACKAGE_INFO.mrp}</Text></View><Text style={styles.priceText}>₹{PACKAGE_INFO.price}</Text></View><View style={styles.ctaButtons}><TouchableOpacity style={styles.addToCartBtn}><Ionicons name="cart-outline" size={20} color={C.primaryTeal} /><Text style={styles.addToCartText}>Add to Cart</Text></TouchableOpacity><TouchableOpacity style={styles.bookNowBtn}><Text style={styles.bookNowText}>Book Now</Text><Ionicons name="arrow-forward" size={20} color="#FFF" /></TouchableOpacity></View></View>);

const PackageInfoSection = () => (<View style={styles.infoSection}><Text style={styles.sectionTitle}>About This Package</Text><Text style={styles.descriptionText}>{PACKAGE_INFO.description}</Text><View style={styles.featuresRow}>{PACKAGE_INFO.features.map((f, i) => <View key={i} style={styles.featureItem}><Ionicons name="checkmark-circle" size={14} color={C.successGreen} /><Text style={styles.featureText}>{f}</Text></View>)}</View></View>);

const IncludedTestsSection = () => (<View style={styles.testsSection}><Text style={styles.sectionTitle}>Tests Included ({INCLUDED_TESTS.length} Categories)</Text>{INCLUDED_TESTS.map((cat, i) => <View key={i} style={styles.categoryCard}><View style={styles.categoryHeader}><Text style={styles.categoryName}>{cat.category}</Text><Text style={styles.categoryCount}>{cat.tests.length} tests</Text></View><View style={styles.testsList}>{cat.tests.map((t, j) => <View key={j} style={styles.testItem}><Ionicons name="checkmark" size={12} color={C.successGreen} /><Text style={styles.testName}>{t}</Text></View>)}</View></View>)}</View>);

const LabListingsSection = () => (<View style={styles.labSection}><View style={styles.labHeader}><Text style={styles.sectionTitle}>Available Labs</Text></View><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>{LAB_LISTINGS.map((lab) => <TouchableOpacity key={lab.id} style={styles.labCard}><View style={styles.labHeaderRow}><View style={[styles.labIconContainer, { backgroundColor: '#E0F7F7' }]}><Ionicons name="medkit" size={24} color={C.primaryTeal} /></View><View style={styles.labInfo}><Text style={styles.labName}>{lab.name}</Text><View style={styles.labRatingRow}><Ionicons name="star" size={12} color={C.ratingGold} /><Text style={styles.labRating}>{lab.rating}</Text></View></View></View><View style={styles.labDetails}><View style={styles.labDetailItem}><Ionicons name="location-outline" size={14} color={C.textSecondary} /><Text style={styles.labDetailText}>{lab.distance}</Text></View></View><TouchableOpacity style={styles.labBookBtn}><Text style={styles.labBookText}>Book Now</Text></TouchableOpacity></TouchableOpacity>)}</ScrollView></View>);

const ReviewsSection = () => (<View style={styles.reviewsSection}><Text style={styles.sectionTitle}>Reviews</Text>{REVIEWS.map(r => <View key={r.id} style={styles.reviewCard}><View style={styles.reviewHeader}><View style={[styles.reviewerAvatar, { backgroundColor: C.primaryTeal }]}><Text style={styles.reviewerInitial}>{r.name.charAt(0)}</Text></View><View style={styles.reviewerInfo}><Text style={styles.reviewerName}>{r.name}</Text><Text style={styles.reviewDate}>{r.date}</Text></View></View><Text style={styles.reviewComment}>{r.comment}</Text></View>)}</View>);

const FAQSection = () => { const [expandedId, setExpandedId] = useState(null); return (<View style={styles.faqSection}><Text style={styles.sectionTitle}>FAQs</Text>{FAQS.map(faq => <TouchableOpacity key={faq.id} style={styles.faqItem} onPress={() => setExpandedId(expandedId === faq.id ? null : faq.id)}><View style={styles.faqQuestionRow}><Text style={styles.faqQuestion}>{faq.question}</Text><Ionicons name={expandedId === faq.id ? "chevron-up" : "chevron-down"} size={20} color={C.textSecondary} /></View>{expandedId === faq.id && <Text style={styles.faqAnswer}>{faq.answer}</Text>}</TouchableOpacity>)}</View>); };

const FinalCTASection = () => (<View style={styles.finalCtaSection}><View style={styles.finalCtaContent}><View style={styles.finalCtaInfo}><Text style={styles.finalCtaPrice}>₹{PACKAGE_INFO.price}</Text><Text style={styles.finalCtaSavings}>Save ₹{PACKAGE_INFO.mrp - PACKAGE_INFO.price}</Text></View><View style={styles.finalCtaButtons}><TouchableOpacity style={styles.bookTestBtn}><Text style={styles.bookTestText}>Book Package</Text></TouchableOpacity></View></View></View>);

export default function BasicHealthCheckupDetail() {
  const scrollRef = useRef(null);
  const [showGoTop, setShowGoTop] = useState(false);
  const handleScroll = useCallback((e) => setShowGoTop(e.nativeEvent.contentOffset.y > 500), []);
  const scrollToTop = useCallback(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), []);
  return (<SafeAreaView style={styles.safeArea} edges={['top']}><StatusBar barStyle="dark-content" backgroundColor="#FFF" /><DetailHeader /><ScrollView ref={scrollRef} style={styles.container} onScroll={handleScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}><HeroSection /><PackageInfoSection /><IncludedTestsSection /><LabListingsSection /><ReviewsSection /><FAQSection /><View style={{ height: 20 }} /></ScrollView>{showGoTop && <TouchableOpacity style={styles.goTopButton} onPress={scrollToTop}><Ionicons name="arrow-up" size={16} color="#FFF" /></TouchableOpacity>}<FinalCTASection /></SafeAreaView>);
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bgWhite }, container: { flex: 1, backgroundColor: C.bgLight },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, backgroundColor: C.bgWhite, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  backButton: { padding: 6 }, headerTitleRow: { flex: 1, marginHorizontal: 8 }, headerTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary },
  shareButton: { padding: 6 },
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
  descriptionText: { fontSize: 14, color: C.textSecondary, lineHeight: 22 },
  featuresRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  featureText: { fontSize: 12, color: C.textSecondary },
  testsSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  categoryCard: { backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginBottom: 10 },
  categoryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  categoryName: { fontSize: 15, fontWeight: '700', color: C.textPrimary },
  categoryCount: { fontSize: 12, color: C.primaryTeal, fontWeight: '600' },
  testsList: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  testItem: { flexDirection: 'row', alignItems: 'center', gap: 4, width: '48%' },
  testName: { fontSize: 12, color: C.textSecondary },
  labSection: { backgroundColor: C.bgWhite, paddingVertical: 20, marginTop: 12 },
  labHeader: { paddingHorizontal: 16, marginBottom: 12 },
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
  labBookBtn: { backgroundColor: C.primaryTeal, borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  labBookText: { fontSize: 14, fontWeight: '700', color: '#FFF' },
  reviewsSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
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
  bookTestBtn: { backgroundColor: C.primaryOrange, borderRadius: 10, paddingHorizontal: 24, paddingVertical: 12 },
  bookTestText: { fontSize: 15, fontWeight: '700', color: '#FFF' },
  goTopButton: { position: 'absolute', bottom: 100, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: C.primaryTeal, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
