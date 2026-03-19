/**
 * APOLLO 24|7 - PROHEALTH SUBSCRIPTION DETAIL SCREEN
 * Premium health subscription page
 */
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const C = { primaryOrange: '#E05A2B', primaryTeal: '#006060', textPrimary: '#1A1A1A', textSecondary: '#666666', bgWhite: '#FFFFFF', bgLight: '#F8F9FA', bgGrey: '#F5F5F5', borderLight: '#E8E8E8', successGreen: '#4CAF50', ratingGold: '#F4C430', discountRed: '#D32F2F' };

const SUBSCRIPTION_INFO = {
  name: 'Apollo ProHealth',
  subtitle: 'Premium Health Subscription',
  tagline: 'Complete Health Check in Just 150 Minutes',
  description: 'Apollo ProHealth is a premium subscription service that provides comprehensive annual health checkups with priority booking, free home sample collection, and exclusive benefits.',
  price: 4999,
  period: 'year',
  savings: '40% OFF',
  features: [
    { icon: 'checkmark-circle', title: 'Complete Health Checkup', desc: '100+ tests in one package' },
    { icon: 'time', title: '150 Minutes Total', desc: 'Complete in just 2.5 hours' },
    { icon: 'home', title: 'Free Home Collection', desc: 'Sample collection at your doorstep' },
    { icon: 'document-text', title: 'Digital Reports', desc: 'Access reports online anytime' },
    { icon: 'call', title: '24/7 Doctor Support', desc: 'Free consultations anytime' },
    { icon: 'heart', title: 'Health Coach', desc: 'Personalized health guidance' },
    { icon: 'calendar', title: 'Flexible Scheduling', desc: 'Book at your convenience' },
    { icon: 'shield-checkmark', title: 'Priority Support', desc: 'Dedicated relationship manager' },
  ],
  tests: [
    'Complete Blood Count (CBC)', 'Lipid Profile', 'Liver Function Test', 'Kidney Function Test',
    'Thyroid Profile', 'Diabetes Screening', 'Vitamin D', 'Vitamin B12', 'Iron Studies',
    'ECG', 'Chest X-Ray', 'Ultrasound Whole Abdomen', 'Eye Checkup', 'Dental Checkup',
  ],
  testimonials: [
    { name: 'Rajesh Kumar', comment: 'ProHealth subscription is a game changer! Complete checkup in just 150 minutes.', rating: 5 },
    { name: 'Priya Sharma', comment: 'Excellent service. The home collection was very convenient and reports were detailed.', rating: 5 },
  ],
};

const FAQS = [
  { id: '1', question: 'What is included in ProHealth subscription?', answer: 'ProHealth includes 100+ tests, free home sample collection, digital reports, 24/7 doctor support, and a personal health coach.' },
  { id: '2', question: 'How long does the health check take?', answer: 'The complete health checkup is finished in just 150 minutes (2.5 hours).' },
  { id: '3', question: 'Is home sample collection free?', answer: 'Yes, home sample collection is completely free for all ProHealth subscribers.' },
  { id: '4', question: 'Can I reschedule my appointment?', answer: 'Yes, you can reschedule your appointment up to 24 hours before the scheduled time.' },
];

const DetailHeader = () => {
  const router = useRouter();
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={C.textPrimary} /></TouchableOpacity>
      <View style={styles.headerTitleRow}><Text style={styles.headerTitle}>ProHealth Subscription</Text></View>
      <TouchableOpacity style={styles.shareButton}><Ionicons name="share-outline" size={22} color={C.textPrimary} /></TouchableOpacity>
    </View>
  );
};

const HeroSection = () => (
  <View style={styles.heroSection}>
    <View style={styles.heroContent}>
      <View style={[styles.iconContainer, { backgroundColor: '#E8F5E9' }]}><MaterialCommunityIcons name="heart-pulse" size={48} color="#2E7D32" /></View>
      <View style={styles.heroTextContainer}>
        <View style={styles.proBadge}><Text style={styles.proBadgeText}>PRO</Text></View>
        <Text style={styles.testName}>{SUBSCRIPTION_INFO.name}</Text>
        <Text style={styles.testSubtitle}>{SUBSCRIPTION_INFO.tagline}</Text>
      </View>
    </View>
    <View style={styles.priceCard}>
      <View style={styles.priceInfo}>
        <Text style={styles.priceLabel}>Annual Subscription</Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceText}>₹{SUBSCRIPTION_INFO.price}</Text>
          <Text style={styles.periodText}>/{SUBSCRIPTION_INFO.period}</Text>
        </View>
        <View style={styles.savingsBadge}><Text style={styles.savingsText}>{SUBSCRIPTION_INFO.savings}</Text></View>
      </View>
      <TouchableOpacity style={styles.subscribeBtn}><Text style={styles.subscribeBtnText}>Subscribe Now</Text></TouchableOpacity>
    </View>
  </View>
);

const AboutSection = () => (
  <View style={styles.infoSection}>
    <Text style={styles.sectionTitle}>About ProHealth</Text>
    <Text style={styles.descriptionText}>{SUBSCRIPTION_INFO.description}</Text>
  </View>
);

const FeaturesSection = () => (
  <View style={styles.featuresSection}>
    <Text style={styles.sectionTitle}>Exclusive Benefits</Text>
    <View style={styles.featuresGrid}>
      {SUBSCRIPTION_INFO.features.map((feature, index) => (
        <View key={index} style={styles.featureCard}>
          <View style={styles.featureIcon}><Ionicons name={feature.icon} size={24} color="#2E7D32" /></View>
          <Text style={styles.featureTitle}>{feature.title}</Text>
          <Text style={styles.featureDesc}>{feature.desc}</Text>
        </View>
      ))}
    </View>
  </View>
);

const TestsIncludedSection = () => (
  <View style={styles.testsSection}>
    <Text style={styles.sectionTitle}>Tests Included ({SUBSCRIPTION_INFO.tests.length}+)</Text>
    <View style={styles.testsList}>
      {SUBSCRIPTION_INFO.tests.map((test, index) => (
        <View key={index} style={styles.testItem}><Ionicons name="checkmark-circle" size={16} color={C.successGreen} /><Text style={styles.testName}>{test}</Text></View>
      ))}
      <TouchableOpacity style={styles.viewAllBtn}><Text style={styles.viewAllText}>View All {SUBSCRIPTION_INFO.tests.length}+ Tests</Text></TouchableOpacity>
    </View>
  </View>
);

const HowItWorksSection = () => (
  <View style={styles.howItWorksSection}>
    <Text style={styles.sectionTitle}>How It Works</Text>
    <View style={styles.stepsContainer}>
      <View style={styles.step}><View style={styles.stepNumber}><Text style={styles.stepNumberText}>1</Text></View><Text style={styles.stepTitle}>Book Appointment</Text><Text style={styles.stepDesc}>Schedule your preferred date and time</Text></View>
      <View style={styles.step}><View style={styles.stepNumber}><Text style={styles.stepNumberText}>2</Text></View><Text style={styles.stepTitle}>Home Collection</Text><Text style={styles.stepDesc}>Free sample collection at your home</Text></View>
      <View style={styles.step}><View style={styles.stepNumber}><Text style={styles.stepNumberText}>3</Text></View><Text style={styles.stepTitle}>Get Reports</Text><Text style={styles.stepDesc}>Digital reports within 48 hours</Text></View>
      <View style={styles.step}><View style={styles.stepNumber}><Text style={styles.stepNumberText}>4</Text></View><Text style={styles.stepTitle}>Free Consultation</Text><Text style={styles.stepDesc}>Doctor consultation on report review</Text></View>
    </View>
  </View>
);

const TestimonialsSection = () => (
  <View style={styles.testimonialsSection}>
    <Text style={styles.sectionTitle}>What Members Say</Text>
    {SUBSCRIPTION_INFO.testimonials.map((testimonial, index) => (
      <View key={index} style={styles.testimonialCard}>
        <View style={styles.testimonialHeader}>
          <View style={[styles.testimonialAvatar, { backgroundColor: '#2E7D32' }]}><Text style={styles.testimonialInitial}>{testimonial.name.charAt(0)}</Text></View>
          <View style={styles.testimonialInfo}><Text style={styles.testimonialName}>{testimonial.name}</Text><View style={styles.testimonialStars}>{[1,2,3,4,5].map((s) => <Ionicons key={s} name={s<=testimonial.rating?"star":"star-outline"} size={14} color={C.ratingGold} />)}</View></View>
        </View>
        <Text style={styles.testimonialComment}>"{testimonial.comment}"</Text>
      </View>
    ))}
  </View>
);

const FAQSection = () => {
  const [expandedId, setExpandedId] = useState(null);
  return (
    <View style={styles.faqSection}>
      <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
      {FAQS.map((faq) => (
        <TouchableOpacity key={faq.id} style={styles.faqItem} onPress={() => setExpandedId(expandedId === faq.id ? null : faq.id)}>
          <View style={styles.faqQuestionRow}><Text style={styles.faqQuestion}>{faq.question}</Text><Ionicons name={expandedId === faq.id ? "chevron-up" : "chevron-down"} size={20} color={C.textSecondary} /></View>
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
        <Text style={styles.finalCtaPrice}>₹{SUBSCRIPTION_INFO.price}</Text>
        <Text style={styles.finalCtaSubtitle}>per year</Text>
      </View>
      <View style={styles.finalCtaButtons}>
        <TouchableOpacity style={styles.callBtn}><Ionicons name="call" size={18} color={C.primaryTeal} /><Text style={styles.callBtnText}>Call to Book</Text></TouchableOpacity>
        <TouchableOpacity style={styles.subscribeBtnLarge}><Text style={styles.subscribeBtnLargeText}>Subscribe Now</Text></TouchableOpacity>
      </View>
    </View>
  </View>
);

export default function ProHealthSubscriptionDetail() {
  const scrollRef = useRef(null);
  const [showGoTop, setShowGoTop] = useState(false);
  const handleScroll = useCallback((e) => setShowGoTop(e.nativeEvent.contentOffset.y > 500), []);
  const scrollToTop = useCallback(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <DetailHeader />
      <ScrollView ref={scrollRef} style={styles.container} onScroll={handleScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <TestsIncludedSection />
        <HowItWorksSection />
        <TestimonialsSection />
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
  shareButton: { padding: 6 },
  heroSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20 },
  heroContent: { flexDirection: 'row', marginBottom: 20 },
  iconContainer: { width: 80, height: 80, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  heroTextContainer: { flex: 1, justifyContent: 'center' },
  proBadge: { backgroundColor: '#2E7D32', borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start', marginBottom: 8 },
  proBadgeText: { fontSize: 12, fontWeight: '800', color: '#FFF' },
  testName: { fontSize: 22, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  testSubtitle: { fontSize: 14, color: C.textSecondary },
  priceCard: { backgroundColor: '#E8F5E9', borderRadius: 16, padding: 20 },
  priceInfo: { alignItems: 'center', marginBottom: 16 },
  priceLabel: { fontSize: 14, color: C.textSecondary, marginBottom: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline' },
  priceText: { fontSize: 36, fontWeight: '800', color: '#2E7D32' },
  periodText: { fontSize: 16, color: C.textSecondary, marginLeft: 4 },
  savingsBadge: { backgroundColor: C.primaryOrange, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, marginTop: 8 },
  savingsText: { fontSize: 12, fontWeight: '700', color: '#FFF' },
  subscribeBtn: { backgroundColor: '#2E7D32', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  subscribeBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  infoSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary, marginBottom: 12 },
  descriptionText: { fontSize: 14, color: C.textSecondary, lineHeight: 22 },
  featuresSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  featuresGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  featureCard: { width: (SCREEN_WIDTH - 44) / 2, backgroundColor: C.bgGrey, borderRadius: 12, padding: 14 },
  featureIcon: { marginBottom: 8 },
  featureTitle: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  featureDesc: { fontSize: 11, color: C.textSecondary },
  testsSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  testsList: { backgroundColor: C.bgGrey, borderRadius: 12, padding: 14 },
  testItem: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  testName: { fontSize: 13, color: C.textPrimary },
  viewAllBtn: { alignItems: 'center', marginTop: 12 },
  viewAllText: { fontSize: 14, fontWeight: '600', color: C.primaryOrange },
  howItWorksSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  stepsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  step: { width: (SCREEN_WIDTH - 44) / 2, alignItems: 'center' },
  stepNumber: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#2E7D32', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  stepNumberText: { fontSize: 14, fontWeight: '700', color: '#FFF' },
  stepTitle: { fontSize: 14, fontWeight: '700', color: C.textPrimary, marginBottom: 4 },
  stepDesc: { fontSize: 11, color: C.textSecondary, textAlign: 'center' },
  testimonialsSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  testimonialCard: { backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginBottom: 12 },
  testimonialHeader: { flexDirection: 'row', marginBottom: 10 },
  testimonialAvatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  testimonialInitial: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  testimonialInfo: { flex: 1 },
  testimonialName: { fontSize: 14, fontWeight: '600', color: C.textPrimary, marginBottom: 2 },
  testimonialStars: { flexDirection: 'row' },
  testimonialComment: { fontSize: 13, color: C.textSecondary, fontStyle: 'italic', lineHeight: 20 },
  faqSection: { backgroundColor: C.bgWhite, paddingHorizontal: 16, paddingVertical: 20, marginTop: 12 },
  faqItem: { borderBottomWidth: 1, borderBottomColor: C.borderLight, paddingVertical: 14 },
  faqQuestionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { fontSize: 14, fontWeight: '600', color: C.textPrimary', flex: 1, marginRight: 10 },
  faqAnswer: { fontSize: 13, color: C.textSecondary, marginTop: 10, lineHeight: 20 },
  finalCtaSection: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.bgWhite, borderTopWidth: 1, borderTopColor: C.borderLight, elevation: 10 },
  finalCtaContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  finalCtaInfo: {},
  finalCtaPrice: { fontSize: 24, fontWeight: '800', color: '#2E7D32' },
  finalCtaSubtitle: { fontSize: 12, color: C.textSecondary },
  finalCtaButtons: { flexDirection: 'row', gap: 10 },
  callBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5E9', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, gap: 6 },
  callBtnText: { fontSize: 13, fontWeight: '600', color: C.primaryTeal },
  subscribeBtnLarge: { backgroundColor: '#2E7D32', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 12 },
  subscribeBtnLargeText: { fontSize: 15, fontWeight: '700', color: '#FFF' },
  goTopButton: { position: 'absolute', bottom: 100, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: C.primaryTeal, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
