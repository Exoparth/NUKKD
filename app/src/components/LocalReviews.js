import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Star, MessageSquare } from 'lucide-react-native';

export default function LocalReviews({ user, onBackToFeed }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackToFeed} style={styles.backBtn}>
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reviews & Ratings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>TRUST & FEEDBACK</Text>
          <Text style={styles.promoTitle}>Specialist Average Rating</Text>
          <View style={styles.ratingHero}>
            <Text style={styles.heroScore}>4.9</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} color="#E2A980" fill="#E2A980" />
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customer Feedback Timeline</Text>
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewerName}>Marcus Davis</Text>
              <Text style={styles.reviewDate}>Yesterday</Text>
            </View>
            <Text style={styles.reviewText}>
              Response was incredibly fast and the leak diagnostics resolved the drip in Sector 3 central lines completely!
            </Text>
            <TouchableOpacity onPress={() => alert('Reply dialog simulated')} style={styles.replyBtn}>
              <MessageSquare size={12} color="#4A5D4E" />
              <Text style={styles.replyBtnText}>Write Official Reply</Text>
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
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  promoLabel: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
  },
  promoTitle: {
    fontSize: 13.5,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 4,
  },
  ratingHero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
  },
  heroScore: {
    fontSize: 32,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#121212',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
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
  reviewCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 14,
    backgroundColor: '#FDFCFB',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewerName: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  reviewDate: {
    fontSize: 8.5,
    color: '#12121240',
  },
  reviewText: {
    fontSize: 10.5,
    color: '#121212B0',
    lineHeight: 14,
  },
  replyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  replyBtnText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4A5D4E',
  },
});
