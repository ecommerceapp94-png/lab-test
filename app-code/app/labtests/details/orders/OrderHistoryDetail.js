/**
 * APOLLO 24|7 - ORDER HISTORY DETAIL SCREEN
 * Comprehensive order tracking and history page
 */
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const C = { primaryOrange: '#E05A2B', primaryTeal: '#006060', textPrimary: '#1A1A1A', textSecondary: '#666666', bgWhite: '#FFFFFF', bgLight: '#F8F9FA', bgGrey: '#F5F5F5', borderLight: '#E8E8E8', successGreen: '#4CAF50', ratingGold: '#F4C430', discountRed: '#D32F2F' };

const ORDER_DATA = {
  activeOrders: [
    { id: 'ORD-2024-001', test: 'Full Body Health Checkup Gold', date: '2024-01-25', status: 'Sample Collected', price: 2080, lab: 'Apollo Diagnostics', eta: 'Reports by Tomorrow' },
  ],
  pastOrders: [
    { id: 'ORD-2024-045', test: 'Thyroid Profile', date: '2024-01-15', status: 'Completed', price: 599, lab: 'Apollo Diagnostics', reportAvailable: true },
    { id: 'ORD-2024-038', test: 'Diabetes Screening', date: '2024-01-10', status: 'Completed', price: 299, lab: 'Dr. Lal PathLabs', reportAvailable: true },
    { id: 'ORD-2024-032', test: 'Lipid Profile', date: '2024-01-05', status: 'Completed', price: 499, lab: 'Metropolis Healthcare', reportAvailable: true },
    { id: 'ORD-2023-156', test: 'CBC Test', date: '2023-12-20', status: 'Completed', price: 399, lab: 'Apollo Diagnostics', reportAvailable: true },
    { id: 'ORD-2023-142', test: 'Liver Function Test', date: '2023-12-10', status: 'Completed', price: 799, lab: 'Apollo Diagnostics', reportAvailable: true },
  ],
  savedPrescriptions: [
    { id: '1', name: 'Dr. Sharma Prescription', date: '2024-01-20' },
    { id: '2', name: 'Annual Health Check', date: '2024-01-15' },
  ],
};

const FAQS = [
  { id: '1', question: 'How do I download my lab reports?', answer: 'You can download your lab reports from the "Past Orders" section. Click on the order and use the "Download Report" button.' },
  { id: '2', question: 'How long does it take to get reports?', answer: 'Most lab reports are delivered within 24-48 hours. Some specialized tests may take longer.' },
  { id: '3', question: 'Can I reschedule my sample collection?', answer: 'Yes, you can reschedule up to 24 hours before the scheduled appointment by contacting customer support.' },
];

const DetailHeader = () => {
  const router = useRouter();
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={C.textPrimary} /></TouchableOpacity>
      <View style={styles.headerTitleRow}><Text style={styles.headerTitle}>My Orders</Text></View>
      <TouchableOpacity style={styles.helpButton}><Text style={styles.helpText}>Help</Text></TouchableOpacity>
    </View>
  );
};

const ActiveOrdersSection = () => (
  <View style={styles.activeSection}>
    <Text style={styles.sectionTitle}>Active Orders</Text>
    {ORDER_DATA.activeOrders.map((order) => (
      <View key={order.id} style={styles.activeOrderCard}>
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderId}>{order.id}</Text>
            <Text style={styles.orderTest}>{order.test}</Text>
          </View>
          <View style={styles.statusBadge}>
            <Ionicons name="checkmark-circle" size={14} color={C.successGreen} />
            <Text style={styles.statusText}>{order.status}</Text>
          </View>
        </View>
        <View style={styles.orderDetails}>
          <View style={styles.orderDetailItem}><Ionicons name="calendar-outline" size={14} color={C.textSecondary} /><Text style={styles.orderDetailText}>Booked on {order.date}</Text></View>
          <View style={styles.orderDetailItem}><Ionicons name="medkit-outline" size={14} color={C.textSecondary} /><Text style={styles.orderDetailText}>{order.lab}</Text></View>
        </View>
        <View style={styles.trackingSection}>
          <View style={styles.trackingStep}>
            <View style={styles.trackingDotActive}><Ionicons name="checkmark" size={12} color="#FFF" /></View>
            <Text style={styles.trackingLabel}>Order Placed</Text>
          </View>
          <View style={styles.trackingLineActive} />
          <View style={styles.trackingStep}>
            <View style={styles.trackingDotActive}><Ionicons name="checkmark" size={12} color="#FFF" /></View>
            <Text style={styles.trackingLabel}>Sample Collected</Text>
          </View>
          <View style={styles.trackingLine} />
          <View style={styles.trackingStep}>
            <View style={styles.trackingDotPending} />
            <Text style={styles.trackingLabelPending}>Lab Processing</Text>
          </View>
          <View style={styles.trackingLine} />
          <View style={styles.trackingStep}>
            <View style={styles.trackingDotPending} />
            <Text style={styles.trackingLabelPending}>Reports Ready</Text>
          </View>
        </View>
        <View style={styles.etaSection}>
          <Ionicons name="time-outline" size={16} color={C.primaryOrange} />
          <Text style={styles.etaText}>{order.eta}</Text>
        </View>
        <View style={styles.orderActions}>
          <TouchableOpacity style={styles.trackBtn}><Ionicons name="location-outline" size={16} color={C.primaryTeal} /><Text style={styles.trackBtnText}>Track Order</Text></TouchableOpacity>
          <TouchableOpacity style={styles.viewDetailsBtn}><Text style={styles.viewDetailsText}>View Details</Text></TouchableOpacity>
        </View>
      </View>
    ))}
  </View>
);

const PastOrdersSection = () => (
  <View style={styles.pastSection}>
    <Text style={styles.sectionTitle}>Past Orders</Text>
    {ORDER_DATA.pastOrders.map((order) => (
      <TouchableOpacity key={order.id} style={styles.pastOrderCard}>
        <View style={styles.pastOrderHeader}>
          <View>
            <Text style={styles.pastOrderId}>{order.id}</Text>
            <Text style={styles.pastOrderTest}>{order.test}</Text>
          </View>
          <View style={styles.completedBadge}><Text style={styles.completedText}>{order.status}</Text></View>
        </View>
        <View style={styles.pastOrderDetails}>
          <View style={styles.orderDetailItem}><Ionicons name="calendar-outline" size={14} color={C.textSecondary} /><Text style={styles.orderDetailText}>{order.date}</Text></View>
          <View style={styles.orderDetailItem}><Ionicons name="medkit-outline" size={14} color={C.textSecondary} /><Text style={styles.orderDetailText}>{order.lab}</Text></View>
        </View>
        <View style={styles.pastOrderFooter}>
          <Text style={styles.orderPrice}>₹{order.price}</Text>
          {order.reportAvailable && (
            <TouchableOpacity style={styles.downloadBtn}><Ionicons name="download-outline" size={16} color={C.primaryTeal} /><Text style={styles.downloadText}>Download Report</Text></TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    ))}
  </View>
);

const BookAgainSection = () => (
  <View style={styles.bookAgainSection}>
    <Text style={styles.sectionTitle}>Book Again</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
      {ORDER_DATA.pastOrders.slice(0, 3).map((order) => (
        <TouchableOpacity key={order.id} style={styles.bookAgainCard}>
          <View style={styles.bookAgainIcon}><Ionicons name="refresh" size={24} color={C.primaryTeal} /></View>
          <Text style={styles.bookAgainTest}>{order.test}</Text>
          <Text style={styles.bookAgainPrice}>₹{order.price}</Text>
          <TouchableOpacity style={styles.bookAgainBtn}><Text style={styles.bookAgainBtnText}>Book Again</Text></TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

const QuickActionsSection = () => (
  <View style={styles.quickActionsSection}>
    <Text style={styles.sectionTitle}>Quick Actions</Text>
    <View style={styles.quickActionsGrid}>
      <TouchableOpacity style={styles.quickActionCard}><Ionicons name="document-text-outline" size={28} color={C.primaryTeal} /><Text style={styles.quickActionText}>Download Reports</Text></TouchableOpacity>
      <TouchableOpacity style={styles.quickActionCard}><Ionicons name="calendar-outline" size={28} color={C.primaryOrange} /><Text style={styles.quickActionText}>Book Appointment</Text></TouchableOpacity>
      <TouchableOpacity style={styles.quickActionCard}><Ionicons name="chatbubble-ellipses-outline" size={28} color="#7B1FA2" /><Text style={styles.quickActionText}>Chat with Us</Text></TouchableOpacity>
      <TouchableOpacity style={styles.quickActionCard}><Ionicons name="call-outline" size={28} color={C.successGreen} /><Text style={styles.quickActionText}>Call Support</Text></TouchableOpacity>
    </View>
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

export default function OrderHistoryDetail() {
  const scrollRef = useRef(null);
  const [showGoTop, setShowGoTop] = useState(false);
  const handleScroll = useCallback((e) => setShowGoTop(e.nativeEvent.contentOffset.y > 500), []);
  const scrollToTop = useCallback(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <DetailHeader />
      <ScrollView ref={scrollRef} style={styles.container} onScroll={handleScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <ActiveOrdersSection />
        <BookAgainSection />
        <QuickActionsSection />
        <PastOrdersSection />
        <FAQSection />
        <View style={{ height: 20 }} />
      </ScrollView>
      {showGoTop && <TouchableOpacity style={styles.goTopButton} onPress={scrollToTop}><Ionicons name="arrow-up" size={16} color="#FFF" /></TouchableOpacity>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bgLight }, container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 14, backgroundColor: C.bgWhite, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  backButton: { padding: 6 }, headerTitleRow: { flex: 1, marginHorizontal: 8 }, headerTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary }, helpButton: { padding: 6 }, helpText: { fontSize: 14, fontWeight: '600', color: C.primaryTeal },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary, marginBottom: 12, paddingHorizontal: 16, marginTop: 20 },
  activeSection: { backgroundColor: C.bgWhite, paddingTop: 16 },
  activeOrderCard: { backgroundColor: C.bgGrey, marginHorizontal: 16, borderRadius: 12, padding: 16 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  orderId: { fontSize: 12, color: C.textSecondary, marginBottom: 4 },
  orderTest: { fontSize: 16, fontWeight: '700', color: C.textPrimary },
  statusBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5E9', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, gap: 4 },
  statusText: { fontSize: 12, fontWeight: '600', color: C.successGreen },
  orderDetails: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  orderDetailItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  orderDetailText: { fontSize: 13, color: C.textSecondary },
  trackingSection: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  trackingStep: { alignItems: 'center' },
  trackingDotActive: { width: 24, height: 24, borderRadius: 12, backgroundColor: C.successGreen, justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  trackingDotPending: { width: 24, height: 24, borderRadius: 12, backgroundColor: C.borderLight, marginBottom: 4 },
  trackingLineActive: { flex: 1, height: 2, backgroundColor: C.successGreen, marginHorizontal: 4, marginBottom: 16 },
  trackingLine: { flex: 1, height: 2, backgroundColor: C.borderLight, marginHorizontal: 4, marginBottom: 16 },
  trackingLabel: { fontSize: 10, fontWeight: '600', color: C.successGreen },
  trackingLabelPending: { fontSize: 10, color: C.textSecondary },
  etaSection: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF3E0', borderRadius: 8, padding: 12, gap: 8, marginBottom: 12 },
  etaText: { fontSize: 14, fontWeight: '600', color: C.primaryOrange },
  orderActions: { flexDirection: 'row', gap: 10 },
  trackBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E0F7F7', borderRadius: 8, paddingVertical: 12, gap: 6 },
  trackBtnText: { fontSize: 14, fontWeight: '600', color: C.primaryTeal },
  viewDetailsBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: C.primaryTeal, borderRadius: 8, paddingVertical: 12 },
  viewDetailsText: { fontSize: 14, fontWeight: '600', color: '#FFF' },
  pastSection: { backgroundColor: C.bgWhite, paddingTop: 16 },
  pastOrderCard: { backgroundColor: C.bgGrey, marginHorizontal: 16, borderRadius: 12, padding: 14, marginBottom: 10 },
  pastOrderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  pastOrderId: { fontSize: 12, color: C.textSecondary, marginBottom: 4 },
  pastOrderTest: { fontSize: 15, fontWeight: '600', color: C.textPrimary },
  completedBadge: { backgroundColor: C.successGreen, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4 },
  completedText: { fontSize: 10, fontWeight: '700', color: '#FFF' },
  pastOrderDetails: { flexDirection: 'row', gap: 16, marginBottom: 10 },
  pastOrderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderPrice: { fontSize: 16, fontWeight: '700', color: C.textPrimary },
  downloadBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E0F7F7', borderRadius: 6, paddingHorizontal: 12, paddingVertical: 6, gap: 4 },
  downloadText: { fontSize: 12, fontWeight: '600', color: C.primaryTeal },
  bookAgainSection: { backgroundColor: C.bgWhite, paddingTop: 16 },
  bookAgainCard: { width: 140, backgroundColor: C.bgGrey, borderRadius: 12, padding: 14, marginLeft: 16 },
  bookAgainIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E0F7F7', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  bookAgainTest: { fontSize: 13, fontWeight: '600', color: C.textPrimary, marginBottom: 4 },
  bookAgainPrice: { fontSize: 14, fontWeight: '700', color: C.primaryTeal, marginBottom: 10 },
  bookAgainBtn: { backgroundColor: C.primaryTeal, borderRadius: 6, paddingVertical: 8, alignItems: 'center' },
  bookAgainBtnText: { fontSize: 12, fontWeight: '600', color: '#FFF' },
  quickActionsSection: { backgroundColor: C.bgWhite, paddingTop: 16 },
  quickActionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: 16 },
  quickActionCard: { width: (SCREEN_WIDTH - 42) / 2, backgroundColor: C.bgGrey, borderRadius: 12, padding: 16, alignItems: 'center' },
  quickActionText: { fontSize: 12, fontWeight: '600', color: C.textPrimary, marginTop: 8, textAlign: 'center' },
  faqSection: { backgroundColor: C.bgWhite, paddingTop: 16, paddingBottom: 20 },
  faqItem: { borderBottomWidth: 1, borderBottomColor: C.borderLight, paddingVertical: 14, paddingHorizontal: 16 },
  faqQuestionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { fontSize: 14, fontWeight: '600', color: C.textPrimary, flex: 1, marginRight: 10 },
  faqAnswer: { fontSize: 13, color: C.textSecondary, marginTop: 10, lineHeight: 20 },
  goTopButton: { position: 'absolute', bottom: 20, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: C.primaryTeal, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
