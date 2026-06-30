import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import {
  Wrench,
  ChevronRight,
  Star,
  MapPin,
  Clock,
  Calendar as CalendarIcon,
  CheckCircle,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const PROVIDERS = {
  'prov-1': {
    id: 'prov-1',
    name: 'David Vance',
    username: 'vance_plumbing',
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=150&h=150',
    rating: 4.9,
    reviewsCount: 164,
    bio: 'Professional licensed plumber with 14 years of residential experience. Specialize in leak diagnostics, copper repiping, faucet upgrades, and water heaters.',
    joined: 'Jan 2017',
    location: 'Crescent Creek Central',
    verified: true,
  },
};

const SERVICES = [
  {
    id: 'srv-1',
    title: 'Emergency Pipe Leak & Faucet Repair',
    category: '🛠️ Home Repairs',
    pricePerHour: 65.00,
    description: 'Complete diagnostic and repair of active plumbing leaks, dripping kitchen faucets, or rattling copper lines. Price includes small sealant materials.',
    durationMinutes: 120,
    providerId: 'prov-1',
    rating: 4.9,
  },
];

export default function LocalServices({ user, onBackToFeed }) {
  const [activeScreen, setActiveScreen] = useState('home');
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [selectedProvider, setSelectedProvider] = useState(PROVIDERS['prov-1']);

  // Booking states
  const [selectedDate, setSelectedDate] = useState('2026-07-02');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:00 AM - 12:00 PM');
  const [bookingNotes, setBookingNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('credits');

  // Tracking simulator
  const [progressValue, setProgressValue] = useState(30);
  const [trackingMsg, setTrackingMsg] = useState('Technician packing tools and starting engine.');

  useEffect(() => {
    let timer;
    if (activeScreen === 'tracking') {
      timer = setTimeout(() => {
        setProgressValue(75);
        setTrackingMsg('Technician driving on Redwood Avenue, 1.2km away.');
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [activeScreen]);

  const subtotal = selectedService.pricePerHour * (selectedService.durationMinutes / 60);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <View style={styles.container}>
      {/* Dev Switcher */}
      <View style={styles.devControls}>
        <View style={styles.devHeader}>
          <Text style={styles.devTitle}>Local Services Switcher</Text>
          <Text style={styles.devBadge}>14 SCREENS</Text>
        </View>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.devButtonsScroll}>
          {[
            { id: 'home', label: 'Home' },
            { id: 'categories', label: 'Categories' },
            { id: 'providers', label: 'Providers' },
            { id: 'profile', label: 'Profile' },
            { id: 'detail', label: 'Detail' },
            { id: 'calendar', label: 'Calendar' },
            { id: 'slots', label: 'Slots' },
            { id: 'summary', label: 'Summary' },
            { id: 'payment', label: 'Payment' },
            { id: 'confirmation', label: 'Confirm' },
            { id: 'tracking', label: 'Tracking' },
            { id: 'completed', label: 'Completed' },
            { id: 'rate', label: 'Rate' },
            { id: 'history', label: 'History' },
          ].map((screen) => (
            <TouchableOpacity
              key={screen.id}
              onPress={() => setActiveScreen(screen.id)}
              style={[styles.devBtn, activeScreen === screen.id ? styles.devBtnActive : null]}
            >
              <Text style={styles.devBtnText}>{screen.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackToFeed} style={styles.backBtn}>
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>nukkd Services</Text>
      </View>

      {/* Screen Router */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {activeScreen === 'home' && (
          <View style={styles.screen}>
            <View style={styles.promoCard}>
              <Text style={styles.promoLabel}>ON-DEMAND LOCAL SERVICES</Text>
              <Text style={styles.promoTitle}>Verified Block Specialists</Text>
              <Text style={styles.promoDesc}>
                Directly book on-call local plumbers, gardeners, and handymen living right inside your block.
              </Text>
            </View>

            <TouchableOpacity onPress={() => setActiveScreen('categories')} style={styles.categoriesCta}>
              <Text style={styles.categoriesCtaText}>EXPLORE SERVICE CATEGORIES</Text>
              <ChevronRight size={14} color="#121212" />
            </TouchableOpacity>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Featured Neighbor Provider</Text>
              <TouchableOpacity
                onPress={() => {
                  setSelectedProvider(PROVIDERS['prov-1']);
                  setActiveScreen('profile');
                }}
                style={styles.providerCard}
              >
                <Image source={{ uri: PROVIDERS['prov-1'].avatar }} style={styles.providerAvatar} />
                <View style={styles.providerInfo}>
                  <Text style={styles.providerName}>{PROVIDERS['prov-1'].name}</Text>
                  <Text style={styles.providerBio}>{PROVIDERS['prov-1'].bio}</Text>
                  <View style={styles.starRow}>
                    <Star size={10} color="#E2A980" fill="#E2A980" />
                    <Text style={styles.starText}>{PROVIDERS['prov-1'].rating} rating</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeScreen === 'categories' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Directory Categories</Text>
            {['🛠️ Home Repairs', '🌱 Gardening & Outdoors', '🐾 Pet Care', '🍳 Workshops & Lessons'].map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setActiveScreen('providers')}
                style={styles.categoryItem}
              >
                <Text style={styles.categoryTitle}>{cat}</Text>
                <ChevronRight size={14} color="#12121250" />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeScreen === 'providers' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Available Providers</Text>
            <TouchableOpacity
              onPress={() => {
                setSelectedService(SERVICES[0]);
                setActiveScreen('detail');
              }}
              style={styles.providerCard}
            >
              <Image source={{ uri: PROVIDERS['prov-1'].avatar }} style={styles.providerAvatar} />
              <View style={styles.providerInfo}>
                <Text style={styles.providerName}>{PROVIDERS['prov-1'].name}</Text>
                <Text style={styles.serviceTitle}>{SERVICES[0].title}</Text>
                <Text style={styles.servicePrice}>₹{SERVICES[0].pricePerHour}/hr</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'profile' && (
          <View style={styles.screen}>
            <View style={styles.profileCard}>
              <Image source={{ uri: selectedProvider.avatar }} style={styles.providerBigAvatar} />
              <Text style={styles.providerBigName}>{selectedProvider.name}</Text>
              <Text style={styles.providerBigBio}>{selectedProvider.bio}</Text>
              <TouchableOpacity onPress={() => setActiveScreen('calendar')} style={styles.bookCta}>
                <Text style={styles.bookCtaText}>BOOK AN APPOINTMENT</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeScreen === 'detail' && (
          <View style={styles.screen}>
            <Text style={styles.detailTitle}>{selectedService.title}</Text>
            <Text style={styles.detailCategory}>{selectedService.category.toUpperCase()}</Text>
            <Text style={styles.detailDesc}>{selectedService.description}</Text>
            <Text style={styles.detailDuration}>Duration: {selectedService.durationMinutes} mins</Text>

            <TouchableOpacity onPress={() => setActiveScreen('calendar')} style={styles.bookCta}>
              <Text style={styles.bookCtaText}>CONTINUE TO BOOKING</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'calendar' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Select Date</Text>
            <View style={styles.datesRow}>
              {[
                { day: 'Thu', dateNum: '02', full: '2026-07-02' },
                { day: 'Fri', dateNum: '03', full: '2026-07-03' },
                { day: 'Sat', dateNum: '04', full: '2026-07-04' },
              ].map((d) => (
                <TouchableOpacity
                  key={d.full}
                  onPress={() => {
                    setSelectedDate(d.full);
                    setActiveScreen('slots');
                  }}
                  style={[styles.dateCard, selectedDate === d.full ? styles.dateCardActive : null]}
                >
                  <Text style={styles.dateDay}>{d.day}</Text>
                  <Text style={styles.dateNum}>{d.dateNum}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {activeScreen === 'slots' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Select Time Slot</Text>
            {['08:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '02:00 PM - 04:00 PM', '04:00 PM - 06:00 PM'].map((slot) => (
              <TouchableOpacity
                key={slot}
                onPress={() => {
                  setSelectedTimeSlot(slot);
                  setActiveScreen('summary');
                }}
                style={[styles.slotItem, selectedTimeSlot === slot ? styles.slotItemActive : null]}
              >
                <Text style={styles.slotText}>{slot}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeScreen === 'summary' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Booking Summary</Text>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryText}>Service: {selectedService.title}</Text>
              <Text style={styles.summaryText}>Date: {selectedDate}</Text>
              <Text style={styles.summaryText}>Time: {selectedTimeSlot}</Text>
              <View style={styles.divider} />
              <Text style={styles.summaryTotal}>Total Payout: ₹{total.toFixed(2)}</Text>
            </View>

            <TouchableOpacity onPress={() => setActiveScreen('payment')} style={styles.bookCta}>
              <Text style={styles.bookCtaText}>PROCEED TO PAYMENT</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'payment' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Select Payout Channel</Text>
            {['credits', 'card', 'cash'].map((method) => (
              <TouchableOpacity
                key={method}
                onPress={() => {
                  setPaymentMethod(method);
                  setActiveScreen('confirmation');
                }}
                style={[styles.paymentItem, paymentMethod === method ? styles.paymentItemActive : null]}
              >
                <Text style={styles.paymentText}>{method.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeScreen === 'confirmation' && (
          <View style={[styles.screen, styles.centerScreen]}>
            <CheckCircle size={36} color="#4A5D4E" />
            <Text style={styles.successTitle}>Booking Confirmed!</Text>
            <Text style={styles.successDesc}>
              Your request has been accepted by {selectedProvider.name}.
            </Text>
            <TouchableOpacity onPress={() => setActiveScreen('tracking')} style={styles.bookCta}>
              <Text style={styles.bookCtaText}>TRACK SERVICE DISPATCH</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'tracking' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Real-time tracking</Text>
            <View style={styles.trackingCard}>
              <Text style={styles.trackingText}>Dispatch progress: {progressValue}%</Text>
              <Text style={styles.trackingMsg}>{trackingMsg}</Text>
            </View>
            <TouchableOpacity onPress={() => setActiveScreen('completed')} style={[styles.bookCta, { marginTop: 12 }]}>
              <Text style={styles.bookCtaText}>MARK WORK COMPLETED</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'completed' && (
          <View style={[styles.screen, styles.centerScreen]}>
            <CheckCircle size={36} color="#4A5D4E" />
            <Text style={styles.successTitle}>Work Completed!</Text>
            <Text style={styles.successDesc}>
              David Vance finished all repairs at your residence.
            </Text>
            <TouchableOpacity onPress={() => setActiveScreen('rate')} style={styles.bookCta}>
              <Text style={styles.bookCtaText}>RATE SPECIALIST</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'rate' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Rate Service Provider</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => alert(`Rated ${star} stars`)}>
                  <Star size={24} color="#E2A980" fill="#E2A980" />
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              placeholder="Write feedback..."
              placeholderTextColor="#12121240"
              style={styles.feedbackInput}
            />
            <TouchableOpacity onPress={() => setActiveScreen('history')} style={styles.bookCta}>
              <Text style={styles.bookCtaText}>SUBMIT RATING</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'history' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Service History Logs</Text>
            <View style={styles.historyCard}>
              <Text style={styles.historyTitle}>{SERVICES[0].title}</Text>
              <Text style={styles.historyMeta}>COMPLETED • HDFC UPI PAID</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  devControls: {
    backgroundColor: '#121212',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#121212',
  },
  devHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  devTitle: {
    color: '#E2A980',
    fontSize: 9,
    fontWeight: 'bold',
  },
  devBadge: {
    color: '#FDFCFB50',
    fontSize: 8,
  },
  devButtonsScroll: {
    flexDirection: 'row',
  },
  devBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#FDFCFB20',
    marginRight: 4,
  },
  devBtnActive: {
    backgroundColor: '#E2A980',
    borderColor: '#E2A980',
  },
  devBtnText: {
    color: '#FDFCFB',
    fontSize: 8,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    height: 48,
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  backBtn: {
    padding: 6,
  },
  backBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    fontFamily: 'Georgia',
    color: '#121212',
    marginLeft: 12,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  screen: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  centerScreen: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  promoCard: {
    backgroundColor: '#4A5D4E08',
    borderWidth: 1,
    borderColor: '#4A5D4E12',
    padding: 16,
    marginBottom: 16,
  },
  promoLabel: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
  },
  promoTitle: {
    fontSize: 13,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 4,
  },
  promoDesc: {
    fontSize: 10,
    color: '#121212B0',
    lineHeight: 14,
    marginTop: 4,
  },
  categoriesCta: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoriesCtaText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#121212',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  providerCard: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 12,
    alignItems: 'center',
  },
  providerAvatar: {
    width: 48,
    height: 48,
    marginRight: 12,
  },
  providerInfo: {
    flex: 1,
  },
  providerName: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  providerBio: {
    fontSize: 9.5,
    color: '#12121280',
    marginTop: 2,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  starText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#E2A980',
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  categoryTitle: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  serviceTitle: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  servicePrice: {
    fontSize: 10.5,
    color: '#4A5D4E',
    fontWeight: 'bold',
    marginTop: 4,
  },
  profileCard: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 20,
  },
  providerBigAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 12,
  },
  providerBigName: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  providerBigBio: {
    fontSize: 10,
    color: '#12121260',
    textAlign: 'center',
    marginVertical: 10,
  },
  bookCta: {
    backgroundColor: '#121212',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 10,
  },
  bookCtaText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#FDFCFB',
    letterSpacing: 1.5,
  },
  detailTitle: {
    fontSize: 15,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
  },
  detailCategory: {
    fontSize: 9,
    color: '#4A5D4E',
    fontWeight: 'bold',
    marginTop: 4,
  },
  detailDesc: {
    fontSize: 10.5,
    color: '#121212CC',
    lineHeight: 15,
    marginVertical: 12,
  },
  detailDuration: {
    fontSize: 10,
    color: '#12121260',
  },
  datesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dateCard: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#12121215',
    alignItems: 'center',
  },
  dateCardActive: {
    borderColor: '#121212',
    backgroundColor: '#12121204',
  },
  dateDay: {
    fontSize: 9,
    color: '#12121260',
  },
  dateNum: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 4,
  },
  slotItem: {
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#12121215',
    alignItems: 'center',
    marginBottom: 8,
  },
  slotItemActive: {
    borderColor: '#121212',
    backgroundColor: '#12121204',
  },
  slotText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  summaryCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 14,
  },
  summaryText: {
    fontSize: 11,
    marginBottom: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#12121215',
    marginVertical: 10,
  },
  summaryTotal: {
    fontSize: 12.5,
    fontWeight: 'bold',
  },
  paymentItem: {
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#12121215',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentItemActive: {
    borderColor: '#121212',
    backgroundColor: '#12121204',
  },
  paymentText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  successTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 12,
  },
  successDesc: {
    fontSize: 10.5,
    color: '#12121260',
    textAlign: 'center',
    marginVertical: 8,
    maxWidth: 240,
  },
  trackingCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 16,
    alignItems: 'center',
  },
  trackingText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  trackingMsg: {
    fontSize: 10,
    color: '#12121260',
    marginTop: 6,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginVertical: 16,
  },
  feedbackInput: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 10,
    height: 48,
    fontSize: 11,
    marginVertical: 12,
  },
  historyCard: {
    padding: 14,
    borderWidth: 1,
    borderColor: '#12121215',
  },
  historyTitle: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  historyMeta: {
    fontSize: 8.5,
    color: '#4A5D4E',
    fontWeight: 'bold',
    marginTop: 4,
  },
});
