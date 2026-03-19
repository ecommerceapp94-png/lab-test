/**
 * APOLLO 24|7 - VITAMIN TESTS CATEGORY DETAIL SCREEN
 */
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const C = { primaryOrange: '#E05A2B', primaryTeal: '#006060', textPrimary: '#1A1A1A', textSecondary: '#666666', bgWhite: '#FFFFFF', bgLight: '#F8F9FA', bgGrey: '#F5F5F5', borderLight: '#E8E8E8', successGreen: '#4CAF50', ratingGold: '#F4C430', discountRed: '#D32F2F' };

const CATEGORY_INFO = {
  name: 'Vitamin Tests',
  subtitle: 'Essential Vitamin & Nutrient Screening',
  tests: [
    { id: '1', name: 'Vitamin D Test', price: 799, mrp: 1600, discount: '50% OFF', tests: 1, rating: 4.7 },
    { id: '2', name: 'Vitamin B12 Test', price: 599, mrp: 1200, discount: '50% OFF', tests: 1, rating: 4.6 },
    { id: '3', name: 'Iron Profile', price: 699, mrp: 1400, discount: '50% OFF', tests: 3, rating: 4.5 },
    { id: '4', name: 'Vitamin D + B12', price: 1199, mrp: 2400, discount: '50% OFF', tests: 2, rating: 4.8 },
  ],
};

const DetailHeader = () => { const router = useRouter(); return (<View style={styles.header}><TouchableOpacity style={styles.backButton} onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={C.textPrimary} /></TouchableOpacity><View style={styles.headerTitleRow}><Text style={styles.headerTitle}>Vitamin Tests</Text></View><TouchableOpacity style={styles.shareButton}><Ionicons name="share-outline" size={22} color={C.textPrimary} /></TouchableOpacity></View>); };

const HeroSection = () => (<View style={styles.heroSection}><View style={styles.heroContent}><View style={[styles.iconContainer, { backgroundColor: '#FFF8E1' }]}><MaterialCommunityIcons name="pill" size={48} color="#FF8F00" /></View><View style={styles.heroTextContainer}><Text style={styles.testName}>{CATEGORY_INFO.name}</Text><Text style={styles.testSubtitle}>{CATEGORY_INFO.subtitle}</Text></View></View></View>);

const TestsListSection = () => (<View style={styles.testsListSection}><Text style={styles.sectionTitle}>Available Tests</Text>{CATEGORY_INFO.tests.map((test) => (<TouchableOpacity key={test.id} style={styles.testCard}><View style={styles.testInfo}><Text style={styles.testName}>{test.name}</Text><Text style={styles.testCount}>{test.tests} Test{test.tests > 1 ? 's' : ''}</Text><View style={styles.testRatingRow}><Ionicons name="star" size={12} color={C.ratingGold} /><Text style={styles.testRating}>{test.rating}</Text></View></View><View style={styles.testPriceInfo}><View style={styles.testPriceRow}><Text style={styles.testDiscount}>{test.discount}</Text><Text style={styles.testPrice}>₹{test.price}</Text></View><Text style={styles.testMrp}>₹{test.mrp}</Text><TouchableOpacity style={styles.bookBtn}><Text style={styles.bookBtnText}>Book</Text></TouchableOpacity></View></TouchableOpacity>))}</View>);

const FinalCTASection = () => (<View style={styles.finalCtaSection}><View style={styles.finalCtaContent}><View style={styles.finalCtaInfo}><Text style={styles.finalCtaTitle}>Need Help?</Text><Text style={styles.finalCtaSubtitle}>Consult our nutritionist</Text></View><View style={styles.finalCtaButtons}><TouchableOpacity style={styles.consultBtn}><Ionicons name="chatbubble-ellipses-outline" size={18} color="#FFF" /><Text style={styles.consultBtnText}>Consult Now</Text></TouchableOpacity></View></View></View>);

export default function VitaminCategoryDetail() {
  const scrollRef = useRef(null);
  const [showGoTop, setShowGoTop] = useState(false);
  const handleScroll = useCallback((e) => setShowGoTop(e.nativeEvent.contentOffset.y > 500), []);
  const scrollToTop = useCallback(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), []);
  return (<SafeAreaView style={styles.safeArea} edges={['top']}><StatusBar barStyle="dark-content" backgroundColor="#FFF" /><DetailHeader /><ScrollView ref={scrollRef} style={styles.container} onScroll={handleScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}><HeroSection /><TestsListSection /><View style={{ height: 20 }} /></ScrollView>{showGoTop && <TouchableOpacity style={styles.goTopButton} onPress={scrollToTop}><Ionicons name="arrow-up" size={16} color="#FFF" /></TouchableOpacity>}<FinalCTASection /></SafeAreaView>);
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bgWhite }, container: { flex: 1, backgroundColor: C.bgLight },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, backgroundColor: C.bgWhite, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  backButton: { padding: 6 }, headerTitleRow: { flex: 1, marginHorizontal: 8 }, headerTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary }, shareButton: { padding: 6 },
  heroSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20 },
  heroContent: { flexDirection: 'row' },
  iconContainer: { width: 80, height: 80, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  heroTextContainer: { flex: 1, justifyContent: 'center' },
  testName: { fontSize: 22, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  testSubtitle: { fontSize: 14, color: C.textSecondary },
  testsListSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary, marginBottom: 12 },
  testCard: { flexDirection: 'row', backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginBottom: 10 },
  testInfo: { flex: 1 },
  testName: { fontSize: 15, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  testCount: { fontSize: 12, color: C.textSecondary, marginBottom: 4 },
  testRatingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  testRating: { fontSize: 12, fontWeight: '600', color: C.textPrimary },
  testPriceInfo: { alignItems: 'flex-end', justifyContent: 'center' },
  testPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  testDiscount: { fontSize: 10, fontWeight: '700', color: '#FFF', backgroundColor: C.discountRed, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  testPrice: { fontSize: 18, fontWeight: '800', color: '#FF8F00' },
  testMrp: { fontSize: 12, color: C.textSecondary, textDecorationLine: 'line-through', marginTop: 2 },
  bookBtn: { backgroundColor: '#FF8F00', borderRadius: 6, paddingHorizontal: 16, paddingVertical: 6, marginTop: 8 },
  bookBtnText: { fontSize: 12, fontWeight: '700', color: '#FFF' },
  finalCtaSection: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.bgWhite, borderTopWidth: 1, borderTopColor: C.borderLight, elevation: 10 },
  finalCtaContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  finalCtaInfo: {},
  finalCtaTitle: { fontSize: 16, fontWeight: '700', color: C.textPrimary },
  finalCtaSubtitle: { fontSize: 12, color: C.textSecondary },
  finalCtaButtons: { flexDirection: 'row', gap: 10 },
  consultBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FF8F00', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 12, gap: 8 },
  consultBtnText: { fontSize: 14, fontWeight: '700', color: '#FFF' },
  goTopButton: { position: 'absolute', bottom: 80, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: C.primaryTeal, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
