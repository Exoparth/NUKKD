import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, TextInput } from 'react-native';
import { Calendar, MapPin, Clock, Ticket, Bell, Sparkles } from 'lucide-react-native';

const PRESETS_EVENTS = [
  {
    id: 'evt-1',
    title: 'Sustain-&-Sip: Seed Swap & Botanical Social',
    description: 'Exchange Propagations tips with regional gardeners over fresh cold-brewed herbal teas.',
    date: '2026-07-04',
    time: '10:00 AM',
    location: 'Community Commons Deck',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=600',
    price: 0,
  },
  {
    id: 'evt-2',
    title: 'Nukkd Street Food Carnival: Spice & Stories',
    description: 'An evening of live acoustics, authentic street recipes, and elder storytelling.',
    date: '2026-07-11',
    time: '05:30 PM',
    location: 'Banyan Tree Boulevard',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600',
    price: 15,
  },
];

export default function LocalEvents({ user, onBackToFeed }) {
  const [currentView, setCurrentView] = useState('home');
  const [selectedEvent, setSelectedEvent] = useState(PRESETS_EVENTS[0]);
  const [ticketQuantity, setTicketQuantity] = useState(1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (currentView === 'home') onBackToFeed();
            else setCurrentView('home');
          }}
          style={styles.backBtn}
        >
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Local Events</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {currentView === 'home' && (
          <View style={styles.screen}>
            <View style={styles.heroCard}>
              <Image source={{ uri: PRESETS_EVENTS[0].image }} style={styles.heroImg} />
              <View style={styles.heroOverlay}>
                <Text style={styles.heroLabel}>⭐ FEATURED EVENT</Text>
                <Text style={styles.heroTitle}>{PRESETS_EVENTS[0].title}</Text>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedEvent(PRESETS_EVENTS[0]);
                    setCurrentView('detail');
                  }}
                  style={styles.heroCta}
                >
                  <Text style={styles.heroCtaText}>VIEW TICKET PASS</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Explore Meetups</Text>
              {PRESETS_EVENTS.map((evt) => (
                <TouchableOpacity
                  key={evt.id}
                  onPress={() => {
                    setSelectedEvent(evt);
                    setCurrentView('detail');
                  }}
                  style={styles.eventCard}
                >
                  <Image source={{ uri: evt.image }} style={styles.eventImg} />
                  <View style={styles.eventInfo}>
                    <Text style={styles.eventTitle}>{evt.title}</Text>
                    <View style={styles.metaRow}>
                      <MapPin size={10} color="#12121260" />
                      <Text style={styles.metaText}>{evt.location}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {currentView === 'detail' && (
          <View style={styles.screen}>
            <Image source={{ uri: selectedEvent.image }} style={styles.detailImg} />
            <View style={styles.detailContent}>
              <Text style={styles.detailTitle}>{selectedEvent.title}</Text>
              <Text style={styles.detailDesc}>{selectedEvent.description}</Text>
              <Text style={styles.detailMeta}>Date: {selectedEvent.date} • {selectedEvent.time}</Text>

              <TouchableOpacity onPress={() => setCurrentView('ticket')} style={styles.bookBtn}>
                <Text style={styles.bookBtnText}>
                  {selectedEvent.price === 0 ? 'CLAIM FREE PASS' : 'BOOK PASS (₹' + selectedEvent.price + ')'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {currentView === 'ticket' && (
          <View style={[styles.screen, styles.centerScreen]}>
            <View style={styles.ticketCard}>
              <Text style={styles.ticketEventTitle}>{selectedEvent.title}</Text>
              <Text style={styles.ticketMeta}>DATE: {selectedEvent.date} • PLACE: {selectedEvent.location}</Text>
              <View style={styles.qrPlaceholder}>
                {/* Simulated QR Code boxes */}
                <View style={styles.qrInnerBlock} />
              </View>
              <Text style={styles.qrCodeText}>NUK-SECURE-PASS-{selectedEvent.id.toUpperCase()}</Text>
            </View>

            <TouchableOpacity onPress={() => alert('Pass added to Google Wallet successfully')} style={styles.walletBtn}>
              <Text style={styles.walletBtnText}>ADD TO GOOGLE WALLET</Text>
            </TouchableOpacity>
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
  heroCard: {
    height: 180,
    position: 'relative',
    borderWidth: 1,
    borderColor: '#12121215',
    marginBottom: 20,
  },
  heroImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    backgroundColor: 'rgba(44, 76, 56, 0.75)',
    padding: 16,
    justifyContent: 'flex-end',
  },
  heroLabel: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#E2A980',
  },
  heroTitle: {
    fontSize: 14.5,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#FDFCFB',
    marginTop: 4,
  },
  heroCta: {
    backgroundColor: '#FDFCFB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  heroCtaText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#2C4C38',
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
  eventCard: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 10,
    backgroundColor: '#FDFCFB',
    marginBottom: 12,
    alignItems: 'center',
  },
  eventImg: {
    width: 64,
    height: 64,
    marginRight: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  metaText: {
    fontSize: 9,
    color: '#12121260',
  },
  detailImg: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  detailContent: {
    marginTop: 16,
  },
  detailTitle: {
    fontSize: 15,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
  },
  detailDesc: {
    fontSize: 11,
    color: '#121212B0',
    lineHeight: 15,
    marginVertical: 10,
  },
  detailMeta: {
    fontSize: 9.5,
    color: '#4A5D4E',
    fontWeight: 'bold',
  },
  bookBtn: {
    height: 48,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  bookBtnText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#FDFCFB',
    letterSpacing: 1.5,
  },
  ticketCard: {
    backgroundColor: '#FAF9F5',
    borderWidth: 1,
    borderColor: '#121212',
    padding: 24,
    width: '100%',
    maxWidth: 280,
    alignItems: 'center',
  },
  ticketEventTitle: {
    fontSize: 12.5,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ticketMeta: {
    fontSize: 8.5,
    color: '#12121260',
    marginTop: 6,
    textAlign: 'center',
  },
  qrPlaceholder: {
    width: 140,
    height: 140,
    backgroundColor: '#121212',
    marginVertical: 18,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrInnerBlock: {
    width: 120,
    height: 120,
    backgroundColor: '#FFFFFF',
    borderWidth: 4,
    borderColor: '#121212',
  },
  qrCodeText: {
    fontSize: 8,
    fontFamily: 'monospace',
    color: '#121212',
  },
  walletBtn: {
    height: 48,
    borderWidth: 1,
    borderColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 280,
    marginTop: 16,
  },
  walletBtnText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#121212',
    letterSpacing: 1.5,
  },
});
