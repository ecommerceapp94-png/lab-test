/**
 * APOLLO 24|7 - THYROID CATEGORY DETAIL SCREEN
 */
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const C = { primaryOrange: '#E05A2B', primaryTeal: '#006060', textPrimary: '#1A1A1A', textSecondary: '#666666', bgWhite: '#FFFFFF', bgLight: '#F8F9FA', bgGrey: '#F5F5F5', borderLight: '#E8E8E8', successGreen: '#4CAF50', ratingGold: '#F4C430', discountRed: '#D32F2F' };

const CATEGORY_INFO = {
  name: 'Thyroid Tests',
  subtitle: 'Complete Thyroid Function Testing',
  description: 'Comprehensive thyroid testing for diagnosis and monitoring of thyroid disorders including hypothyroidism and hyperthyroidism.',
  whyImportant: 'Thyroid disorders affect millions of Indians. Early detection through proper testing helps in timely treatment and management.',
  tests: [
    { id: '1', name: 'Thyroid Profile', price: 599, mrp: 1200, discount: '50% OFF', tests: 3, rating: 4.8 },
    { id: '2', name: 'Thyroid Panel Extended', price: 899, mrp: 1800, discount: '50% OFF', tests: 6, rating: 4.7 },
    { id: '3', name: 'T3 Test', price: 299, mrp: 600, discount: '50% OFF', tests: 1, rating: 4.6 },
    { id: '4', name: 'T4 Test', price: 299, mrp: 600, discount: '50% OFF', tests: 1, rating: 4.6 },
    { id: '5', name: 'TSH Test', price: 249, mrp: 500, discount: '50% OFF', tests: 1, rating: 4.7 },
    { id: '6', name: 'Anti-TPO Antibody', price: 549, mrp: 1100, discount: '50% OFF', tests: 1, rating: 4.5 },
  ],
};

const FAQS = [
  { id: '1', question: 'What is Thyroid Profile?', answer: 'Thyroid Profile is a blood test that measures T3, T4, and TSH hormones to assess thyroid function.' },
  { id: '2', question: 'Do I need to fast?', answer: 'No, fasting is not required for thyroid tests.' },
];

const DetailHeader = () => { const router = useRouter(); return (<View style={styles.header}><TouchableOpacity style={styles.backButton} onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={C.textPrimary} /></TouchableOpacity><View style={styles.headerTitleRow}><Text style={styles.headerTitle}>Thyroid Tests</Text></View><TouchableOpacity style={styles.shareButton}><Ionicons name="share-outline" size={22} color={C.textPrimary} /></TouchableOpacity></View>); };

const HeroSection = () => (<View style={styles.heroSection}><View style={styles.heroContent}><View style={[styles.iconContainer, { backgroundColor: '#F3E5F5' }]}><MaterialCommunityIcons name="pulse" size={48} color="#7B1FA2" /></View><View style={styles.heroTextContainer}><Text style={styles.testName}>{CATEGORY_INFO.name}</Text><Text style={styles.testSubtitle}>{CATEGORY_INFO.subtitle}</Text></View></View><Text style={styles.descriptionText}>{CATEGORY_INFO.description}</Text></View>);

const WhyImportantSection = () => (<View style={styles.infoSection}><Text style={styles.sectionTitle}>Why Thyroid Testing is Important</Text><Text style={styles.descriptionText}>{CATEGORY_INFO.whyImportant}</Text><View style={styles.statsRow}><View style={styles.statCard}><Text style={styles.statNumber}>42M</Text><Text style={styles.statLabel}>Thyroid Patients</Text></View><View style={styles.statCard}><Text style={styles.statNumber}>1 in 8</Text><Text style={styles.statLabel}>Women Affected</Text></View></View></View>);

const TestsListSection = () => (<View style={styles.testsListSection}><Text style={styles.sectionTitle}>Available Tests</Text>{CATEGORY_INFO.tests.map((test) => (<TouchableOpacity key={test.id} style={styles.testCard}><View style={styles.testInfo}><Text style={styles.testName}>{test.name}</Text><Text style={styles.testCount}>{test.tests} Test{test.tests > 1 ? 's' : ''}</Text><View style={styles.testRatingRow}><Ionicons name="star" size={12} color={C.ratingGold} /><Text style={styles.testRating}>{test.rating}</Text></View></View><View style={styles.testPriceInfo}><View style={styles.testPriceRow}><Text style={styles.testDiscount}>{test.discount}</Text><Text style={styles.testPrice}>₹{test.price}</Text></View><Text style={styles.testMrp}>₹{test.mrp}</Text><TouchableOpacity style={styles.bookBtn}><Text style={styles.bookBtnText}>Book</Text></TouchableOpacity></View></TouchableOpacity>))}</View>);

const SmartFiltersSection = () => (<View style={styles.filtersSection}><Text style={styles.sectionTitle}>Filter Tests</Text><View style={styles.filtersRow}><TouchableOpacity style={styles.filterChip}><Ionicons name="pricetag-outline" size={16} color={C.primaryTeal} /><Text style={styles.filterChipText}>Price: Low to High</Text></TouchableOpacity><TouchableOpacity style={styles.filterChip}><Ionicons name="star-outline" size={16} color={C.primaryTeal} /><Text style={styles.filterChipText}>Rating: 4.5+</Text></TouchableOpacity></View></View>);

const FAQSection = () => { const [expandedId, setExpandedId] = useState(null); return (<View style={styles.faqSection}><Text style={styles.sectionTitle}>FAQs</Text>{FAQS.map(faq => <TouchableOpacity key={faq.id} style={styles.faqItem} onPress={() => setExpandedId(expandedId === faq.id ? null : faq.id)}><View style={styles.faqQuestionRow}><Text style={styles.faqQuestion}>{faq.question}</Text><Ionicons name={expandedId === faq.id ? "chevron-up" : "chevron-down"} size={20} color={C.textSecondary} /></View>{expandedId === faq.id && <Text style={styles.faqAnswer}>{faq.answer}</Text>}</TouchableOpacity>)}</View>); };

const FinalCTASection = () => (<View style={styles.finalCtaSection}><View style={styles.finalCtaContent}><View style={styles.finalCtaInfo}><Text style={styles.finalCtaTitle}>Need Help?</Text><Text style={styles.finalCtaSubtitle}>Consult our endocrinologist</Text></View><View style={styles.finalCtaButtons}><TouchableOpacity style={styles.consultBtn}><Ionicons name="chatbubble-ellipses-outline" size={18} color="#FFF" /><Text style={styles.consultBtnText}>Consult Now</Text></TouchableOpacity></View></View></View>);

export default function ThyroidCategoryDetail() {
  const scrollRef = useRef(null);
  const [showGoTop, setShowGoTop] = useState(false);
  const handleScroll = useCallback((e) => setShowGoTop(e.nativeEvent.contentOffset.y > 500), []);
  const scrollToTop = useCallback(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), []);
  return (<SafeAreaView style={styles.safeArea} edges={['top']}><StatusBar barStyle="dark-content" backgroundColor="#FFF" /><DetailHeader /><ScrollView ref={scrollRef} style={styles.container} onScroll={handleScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}><HeroSection /><WhyImportantSection /><TestsListSection /><SmartFiltersSection /><FAQSection /><View style={{ height: 20 }} /></ScrollView>{showGoTop && <TouchableOpacity style={styles.goTopButton} onPress={scrollToTop}><Ionicons name="arrow-up" size={16} color="#FFF" /></TouchableOpacity>}<FinalCTASection /></SafeAreaView>);
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bgWhite }, container: { flex: 1, backgroundColor: C.bgLight },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, backgroundColor: C.bgWhite, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  backButton: { padding: 6 }, headerTitleRow: { flex: 1, marginHorizontal: 8 }, headerTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary },
  shareButton: { padding: 6 },
  heroSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20 },
  heroContent: { flexDirection: 'row', marginBottom: 12 },
  iconContainer: { width: 80, height: 80, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  heroTextContainer: { flex: 1, justifyContent: 'center' },
  testName: { fontSize: 22, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  testSubtitle: { fontSize: 14, color: C.textSecondary },
  descriptionText: { fontSize: 14, color: C.textSecondary, lineHeight: 22 },
  infoSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary, marginBottom: 8 },
  statsRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  statCard: { flex: 1, backgroundColor: '#F3E5F5', borderRadius: 12, padding: 16, alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: '800', color: '#7B1FA2' },
  statLabel: { fontSize: 12, color: C.textSecondary, marginTop: 4 },
  testsListSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  testCard: { flexDirection: 'row', backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginBottom: 10 },
  testInfo: { flex: 1 },
  testName: { fontSize: 15, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  testCount: { fontSize: 12, color: C.textSecondary, marginBottom: 4 },
  testRatingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  testRating: { fontSize: 12, fontWeight: '600', color: C.textPrimary },
  testPriceInfo: { alignItems: 'flex-end', justifyContent: 'center' },
  testPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  testDiscount: { fontSize: 10, fontWeight: '700', color: '#FFF', backgroundColor: C.discountRed, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  testPrice: { fontSize: 18, fontWeight: '800', color: '#7B1FA2' },
  testMrp: { fontSize: 12, color: C.textSecondary, textDecorationLine: 'line-through', marginTop: 2 },
  bookBtn: { backgroundColor: '#7B1FA2', borderRadius: 6, paddingHorizontal: 16, paddingVertical: 6, marginTop: 8 },
  bookBtnText: { fontSize: 12, fontWeight: '700', color: '#FFF' },
  filtersSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  filtersRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.bgGrey, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, gap: 6, borderWidth: 1, borderColor: C.borderLight },
  filterChipText: { fontSize: 13, color: C.primaryTeal, fontWeight: '500' },
  faqSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  faqItem: { borderBottomWidth: 1, borderBottomColor: C.borderLight, paddingVertical: 14 },
  faqQuestionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { fontSize: 14, fontWeight: '600', color: C.textPrimary, flex: 1, marginRight: 10 },
  faqAnswer: { fontSize: 13, color: C.textSecondary, marginTop: 10, lineHeight: 20 },
  finalCtaSection: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.bgWhite, borderTopWidth: 1, borderTopColor: C.borderLight, elevation: 10 },
  finalCtaContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  finalCtaInfo: {},
  finalCtaTitle: { fontSize: 16, fontWeight: '700', color: C.textPrimary },
  finalCtaSubtitle: { fontSize: 12, color: C.textSecondary },
  finalCtaButtons: { flexDirection: 'row', gap: 10 },
  consultBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#7B1FA2', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 12, gap: 8 },
  consultBtnText: { fontSize: 14, fontWeight: '700', color: '#FFF' },
  goTopButton: { position: 'absolute', bottom: 80, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: C.primaryTeal, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
