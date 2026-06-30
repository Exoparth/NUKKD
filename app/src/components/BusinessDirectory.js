import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { Building2, Phone, Compass, Star, ChevronRight } from 'lucide-react-native';

const PARTNERS = [
  {
    id: 'p-1',
    name: 'Vance Plumbing & Diagnostics',
    category: '🛠️ Repairs & Pipes',
    rating: 4.9,
    reviews: 164,
    phone: '+91 98101 23456',
    address: '42 Sector 3, Green Ridge Lane, New Delhi',
    logo: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=100&h=100',
  },
  {
    id: 'p-2',
    name: 'Flores Fermentation & Bakery',
    category: '🍞 Culinary Goods',
    rating: 5.0,
    reviews: 41,
    phone: '+91 99123 45678',
    address: 'Banyan Tree Boulevard, Block C, Vasant Vihar',
    logo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100',
  },
];

export default function BusinessDirectory({ user, onBackToFeed }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackToFeed} style={styles.backBtn}>
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verified Partners</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>BUSINESS DIRECTORY</Text>
          <Text style={styles.promoTitle}>Local Service Partners</Text>
          <Text style={styles.promoDesc}>
            Connect instantly with community verified shops. View schedules, launch telephone dial calls, or trigger route maps coordinates immediately.
          </Text>
        </View>

        <View style={styles.list}>
          {PARTNERS.map((p) => (
            <View key={p.id} style={styles.partnerCard}>
              <View style={styles.cardHeader}>
                <Image source={{ uri: p.logo }} style={styles.partnerLogo} />
                <View style={styles.partnerText}>
                  <Text style={styles.partnerCategory}>{p.category.toUpperCase()}</Text>
                  <Text style={styles.partnerName}>{p.name}</Text>
                  <View style={styles.starRow}>
                    <Star size={10} color="#E2A980" fill="#E2A980" />
                    <Text style={styles.starText}>{p.rating} ({p.reviews} reviews)</Text>
                  </View>
                </View>
              </View>

              <Text style={styles.addressText}>{p.address}</Text>

              <View style={styles.actionsRow}>
                <TouchableOpacity onPress={() => alert(`Dialing ${p.phone}...`)} style={styles.actionBtn}>
                  <Phone size={12} color="#121212" />
                  <Text style={styles.actionBtnText}>CALL SHOP</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => alert(`Opening route coordinates to ${p.address}...`)} style={styles.actionBtn}>
                  <Compass size={12} color="#121212" />
                  <Text style={styles.actionBtnText}>DIRECTIONS</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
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
    paddingBottom: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  promoCard: {
    backgroundColor: '#4A5D4E08',
    borderWidth: 1,
    borderColor: '#4A5D4E12',
    padding: 16,
    marginBottom: 20,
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
  list: {
    gap: 16,
  },
  partnerCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 16,
    backgroundColor: '#FDFCFB',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  partnerLogo: {
    width: 44,
    height: 44,
  },
  partnerText: {
    flex: 1,
  },
  partnerCategory: {
    fontSize: 8,
    color: '#12121250',
    fontWeight: 'bold',
  },
  partnerName: {
    fontSize: 11.5,
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 2,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  starText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#E2A980',
  },
  addressText: {
    fontSize: 10,
    color: '#12121280',
    marginTop: 12,
    lineHeight: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#1212120C',
    paddingTop: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#12121215',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  actionBtnText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#121212',
  },
});
