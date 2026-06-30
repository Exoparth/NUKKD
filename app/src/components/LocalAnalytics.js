import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { BarChart3, TrendingUp, Download } from 'lucide-react-native';

export default function LocalAnalytics({ user, onBackToFeed }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackToFeed} style={styles.backBtn}>
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Business Analytics</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>REPORTS & LEDGERS</Text>
          <Text style={styles.promoTitle}>Turnover Performance</Text>
          <Text style={styles.promoDesc}>
            Review completion timelines, average margins, or download detailed monthly sheets.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Performance Indicators</Text>
          <View style={styles.metricGrid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>SERVICES FULFILLED</Text>
              <Text style={styles.metricValue}>14</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>AVERAGE JOB SCORE</Text>
              <Text style={styles.metricValue}>4.9/5</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity onPress={() => alert('PDF export requested')} style={styles.downloadBtn}>
          <Download size={14} color="#FDFCFB" />
          <Text style={styles.downloadBtnText}>EXPORT FINANCIAL LEDGERS (PDF)</Text>
        </TouchableOpacity>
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
  metricGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  metricCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 14,
    backgroundColor: '#FDFCFB',
  },
  metricLabel: {
    fontSize: 7.5,
    fontWeight: 'bold',
    color: '#12121260',
    letterSpacing: 0.5,
  },
  metricValue: {
    fontSize: 18,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 4,
  },
  downloadBtn: {
    height: 48,
    backgroundColor: '#121212',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  downloadBtnText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#FDFCFB',
    letterSpacing: 1,
  },
});
