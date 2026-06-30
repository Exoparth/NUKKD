import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Megaphone, Plus, Star } from 'lucide-react-native';

export default function LocalMarketing({ user, onBackToFeed }) {
  const [couponCode, setCouponCode] = useState('NEIGHBOR10');
  const [discountValue, setDiscountValue] = useState('10%');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackToFeed} style={styles.backBtn}>
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Promotions & Ads</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>COUPON WIZARD</Text>
          <Text style={styles.promoTitle}>Active Promotions</Text>
          <Text style={styles.promoDesc}>
            Broadcast seasonal code discounts. Coupons broadcast automatically inside push alert triggers.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Create Custom Coupon</Text>
          <View style={styles.formCard}>
            <TextInput
              value={couponCode}
              onChangeText={setCouponCode}
              placeholder="Coupon Code..."
              placeholderTextColor="#12121240"
              style={styles.input}
            />
            <TextInput
              value={discountValue}
              onChangeText={setDiscountValue}
              placeholder="Discount Value (e.g. 10%)..."
              placeholderTextColor="#12121240"
              style={styles.input}
            />
            <TouchableOpacity onPress={() => alert('Promo saved.')} style={styles.submitBtn}>
              <Text style={styles.submitBtnText}>ACTIVATE PROMOTION</Text>
            </TouchableOpacity>
          </View>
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
  formCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 16,
    backgroundColor: '#FDFCFB',
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#12121220',
    paddingVertical: 6,
    fontSize: 12,
    color: '#121212',
    marginBottom: 14,
  },
  submitBtn: {
    height: 48,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  submitBtnText: {
    color: '#FDFCFB',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
