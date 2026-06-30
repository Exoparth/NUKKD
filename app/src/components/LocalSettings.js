import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Settings, ShieldAlert } from 'lucide-react-native';

export default function LocalSettings({ user, onBackToFeed }) {
  const [flatRate, setFlatRate] = useState('45.00');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackToFeed} style={styles.backBtn}>
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>System Logistics</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>BUSINESS LOGISTICS</Text>
          <Text style={styles.promoTitle}>Logistics & KYC Adjustments</Text>
          <Text style={styles.promoDesc}>
            Configure delivery radius rules, adjust flat service rates, or upload verified food licenses.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Adjust Service Rates</Text>
          <View style={styles.formCard}>
            <TextInput
              value={flatRate}
              onChangeText={setFlatRate}
              placeholder="Flat Delivery Rate (₹)..."
              placeholderTextColor="#12121240"
              keyboardType="numeric"
              style={styles.input}
            />
            <TouchableOpacity onPress={() => alert('Logistics rates saved.')} style={styles.submitBtn}>
              <Text style={styles.submitBtnText}>SAVE LOGISTICS RULES</Text>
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
