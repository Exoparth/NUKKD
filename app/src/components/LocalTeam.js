import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Users, Clock } from 'lucide-react-native';

export default function LocalTeam({ user, onBackToFeed }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackToFeed} style={styles.backBtn}>
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Team Roster</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>ONBOARD COWORKERS</Text>
          <Text style={styles.promoTitle}>Staff & Shift Manager</Text>
          <Text style={styles.promoDesc}>
            Allocate roles, track daily clock-ins, or manage shifts for local shop helpers.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Verified Staff</Text>
          <View style={styles.teamCard}>
            <View style={styles.teamHeader}>
              <Text style={styles.staffName}>Arjun Sharma</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>CLOCKED IN</Text>
              </View>
            </View>
            <Text style={styles.staffRole}>Delivery Assistant • Sector 3 North</Text>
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
  teamCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 14,
    backgroundColor: '#FDFCFB',
  },
  teamHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  staffName: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  statusBadge: {
    backgroundColor: '#E2ECE5',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 8,
    color: '#4A5D4E',
    fontWeight: 'bold',
  },
  staffRole: {
    fontSize: 9.5,
    color: '#12121260',
  },
});
