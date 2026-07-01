import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Image, 
  Alert,
  Share,
  Dimensions
} from 'react-native';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Users, 
  Share2, 
  Bookmark, 
  Star, 
  Sparkles, 
  MessageSquare, 
  Check, 
  ChevronRight, 
  Sun, 
  CloudRain
} from 'lucide-react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { INITIAL_ORGANIZERS } from './MockData';

const { width } = Dimensions.get('window');

export const DetailsView = ({
  activity,
  onBack,
  onJoinSuccess,
  onOpenChat,
  isAlreadyJoined
}) => {
  const [currentSubScreen, setCurrentSubScreen] = useState('details'); // 'details' | 'join_sheet' | 'success' | 'organizer_profile'
  const [organizer, setOrganizer] = useState(INITIAL_ORGANIZERS[activity.organizerId] || {
    id: 'org1',
    name: 'Rahul Sharma',
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=120&auto=format&fit=crop&q=80',
    isVerified: true,
    rating: 4.9,
    reviewsCount: 142,
    eventsHosted: 48,
    followers: 1240,
    bio: 'Founder of NCR Cricket Guild and active community sports organizer. Love uniting sports enthusiasts across Noida!',
    upcomingActivities: []
  });

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isFollowingOrganizer, setIsFollowingOrganizer] = useState(false);

  // Join Sheet State
  const [guestCount, setGuestCount] = useState(1);
  const [emergencyPhone, setEmergencyPhone] = useState('9876543210');
  const [customNote, setCustomNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'wallet'
  const [isTermsChecked, setIsTermsChecked] = useState(true);
  const [isJoiningProgress, setIsJoiningProgress] = useState(false);

  // Success Screen Countdown
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, mins: 42 });

  const handleJoinSubmit = () => {
    if (!isTermsChecked) return;
    setIsJoiningProgress(true);
    setTimeout(() => {
      setIsJoiningProgress(false);
      setCurrentSubScreen('success');
      onJoinSuccess(activity.id);
    }, 1200);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Hey, let's join this nearby ${activity.title} on NUKKD!`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const toggleFollow = () => {
    setIsFollowingOrganizer(!isFollowingOrganizer);
    setOrganizer(prev => ({
      ...prev,
      followers: isFollowingOrganizer ? prev.followers - 1 : prev.followers + 1
    }));
  };

  return (
    <View style={styles.mainContainer}>
      
      {/* 1. SUCCESS SCREEN */}
      {currentSubScreen === 'success' && (
        <View style={styles.successScreen}>
          <ScrollView contentContainerStyle={styles.successScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.successCircle}>
              <Check size={36} color="#FFFFFF" strokeWidth={3} />
            </View>

            <View style={styles.badgeWrapper}>
              <View style={styles.successBadge}>
                <Text style={styles.successBadgeText}>Booking Confirmed</Text>
              </View>
            </View>
            <Text style={styles.successTitleText}>You're Checked In!</Text>
            <Text style={styles.successDescText}>
              Your spot has been successfully secured for <Text style={{ fontWeight: 'bold', color: '#FFFFFF' }}>"{activity.title}"</Text>.
            </Text>

            {/* Countdown block */}
            <View style={styles.countdownBox}>
              <Text style={styles.countdownTitle}>Event Countdown</Text>
              <View style={styles.countdownGrid}>
                <View style={styles.countdownItem}>
                  <Text style={styles.countdownVal}>{timeLeft.days}</Text>
                  <Text style={styles.countdownLabel}>Days</Text>
                </View>
                <View style={styles.countdownItem}>
                  <Text style={styles.countdownVal}>{timeLeft.hours}</Text>
                  <Text style={styles.countdownLabel}>Hours</Text>
                </View>
                <View style={styles.countdownItem}>
                  <Text style={styles.countdownVal}>{timeLeft.mins}</Text>
                  <Text style={styles.countdownLabel}>Mins</Text>
                </View>
              </View>
            </View>

            {/* Directions map button */}
            <View style={styles.actionBtnBlock}>
              <TouchableOpacity
                onPress={() => Alert.alert('GPS Directions', `Starting directions to ${activity.locationName}`)}
                style={styles.navMapBtn}
              >
                <MapPin size={16} color="#2563EB" style={{ marginRight: 6 }} />
                <Text style={styles.navMapBtnText}>Get Directions on Map</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => Alert.alert('Invited', 'Referral link shared with WhatsApp contacts!')}
                style={styles.inviteShareBtn}
              >
                <Share2 size={16} color="#9CA3AF" style={{ marginRight: 6 }} />
                <Text style={styles.inviteShareBtnText}>Invite Friends & Neighbors</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={styles.successFooter}>
            <TouchableOpacity 
              onPress={() => onOpenChat(activity.id)}
              style={styles.chatGropBtn}
            >
              <MessageSquare size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.chatGropBtnText}>Open Activity Group Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={onBack}
              style={styles.returnHomeBtn}
            >
              <Text style={styles.returnHomeBtnText}>Back to Home Explore</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 2. ORGANIZER PROFILE OVERLAY */}
      {currentSubScreen === 'organizer_profile' && (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={() => setCurrentSubScreen('details')} style={styles.backButton}>
                <ChevronRight size={20} color="#374151" style={{ transform: [{ rotate: '180deg' }] }} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Organizer Portfolio</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.orgPortHeader}>
              <View style={{ position: 'relative' }}>
                <Image source={{ uri: organizer.avatar }} style={styles.orgPortAvatar} />
                {organizer.isVerified && (
                  <View style={styles.orgVerifiedBadge}>
                    <ShieldCheck size={12} color="#FFFFFF" />
                  </View>
                )}
              </View>

              <Text style={styles.orgPortName}>{organizer.name}</Text>
              <Text style={styles.orgPortSubtitle}>Verified Local Organizer</Text>

              {/* Stats Bar */}
              <View style={styles.orgStatsGrid}>
                <View style={styles.orgStatItem}>
                  <Text style={styles.orgStatVal}>{organizer.eventsHosted}</Text>
                  <Text style={styles.orgStatLabel}>Hosted</Text>
                </View>
                <View style={[styles.orgStatItem, { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#E5E7EB' }]}>
                  <Text style={styles.orgStatVal}>{organizer.followers}</Text>
                  <Text style={styles.orgStatLabel}>Followers</Text>
                </View>
                <View style={styles.orgStatItem}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2, justifyContent: 'center' }}>
                    <Star size={12} color="#D97706" fill="#D97706" />
                    <Text style={[styles.orgStatVal, { color: '#D97706' }]}>{organizer.rating}</Text>
                  </View>
                  <Text style={styles.orgStatLabel}>Rating</Text>
                </View>
              </View>

              <Text style={styles.orgBioText}>"{organizer.bio}"</Text>

              <View style={styles.orgActionsRow}>
                <TouchableOpacity 
                  onPress={toggleFollow}
                  style={[styles.orgFollowBtn, isFollowingOrganizer ? styles.orgFollowBtnActive : null]}
                >
                  <Text style={[styles.orgFollowBtnText, isFollowingOrganizer ? styles.orgFollowBtnTextActive : null]}>
                    {isFollowingOrganizer ? '✓ Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => Alert.alert('Chat', `Opening conversation with ${organizer.name}`)} style={styles.orgChatBtn}>
                  <MessageSquare size={20} color="#4B5563" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Upcoming Hosted Events */}
            <Text style={styles.sectionHeading}>Upcoming Hosted Events</Text>
            <View style={styles.cardDetailsBox}>
              <View style={styles.listItemBtn}>
                <View style={{ flex: 1, alignItems: 'flex-start' }}>
                  <Text style={styles.listItemTitle}>🏏 Midweek T20 Friendly</Text>
                  <Text style={styles.listItemDesc}>Wednesday, 5:30 PM • Noida Stadium</Text>
                </View>
                <ChevronRight size={16} color="#9CA3AF" />
              </View>
              <View style={styles.divider} />
              <View style={styles.listItemBtn}>
                <View style={{ flex: 1, alignItems: 'flex-start' }}>
                  <Text style={styles.listItemTitle}>🎾 Weekend Tennis Doubles</Text>
                  <Text style={styles.listItemDesc}>Saturday, 8:00 AM • Sector 137 Turf</Text>
                </View>
                <ChevronRight size={16} color="#9CA3AF" />
              </View>
            </View>
          </ScrollView>
        </View>
      )}

      {/* 3. DETAILS VIEW */}
      {currentSubScreen === 'details' && (
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
            {/* Banner Cover */}
            <View style={styles.heroCoverBox}>
              <Image source={{ uri: activity.banner }} style={styles.heroImg} />
              <View style={styles.bannerOverlay} />

              {/* Actions Header Row */}
              <View style={styles.bannerHeaderRow}>
                <TouchableOpacity onPress={onBack} style={styles.bannerBackBtn}>
                  <ArrowLeft size={20} color="#FFFFFF" />
                </TouchableOpacity>

                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <TouchableOpacity onPress={handleShare} style={styles.bannerBackBtn}>
                    <Share2 size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setIsBookmarked(!isBookmarked)} style={styles.bannerBackBtn}>
                    <Bookmark size={20} color={isBookmarked ? '#F59E0B' : '#FFFFFF'} fill={isBookmarked ? '#F59E0B' : 'transparent'} />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Overlaid details */}
              <View style={styles.heroDetailContent}>
                <View style={styles.heroCatBadge}><Text style={styles.heroCatText}>{activity.category}</Text></View>
                <Text style={styles.heroTitle}>{activity.title}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
                  <MapPin size={12} color="#93C5FD" />
                  <Text style={styles.heroLoc}>{activity.locationName.split(', ')[0]}</Text>
                </View>
              </View>
            </View>

            {/* Quick Grid cards */}
            <View style={styles.detailsContentContainer}>
              <View style={styles.infoGridRow}>
                <View style={styles.infoGridItem}>
                  <View style={styles.infoIconSquare}><Calendar size={16} color="#2563EB" /></View>
                  <View style={{ flex: 1, alignItems: 'flex-start' }}>
                    <Text style={styles.infoItemLabel}>Date & Day</Text>
                    <Text style={styles.infoItemVal} numberOfLines={1}>{activity.date.split(', ').slice(1).join(', ') || activity.date}</Text>
                  </View>
                </View>

                <View style={styles.infoGridItem}>
                  <View style={styles.infoIconSquare}><Clock size={16} color="#2563EB" /></View>
                  <View style={{ flex: 1, alignItems: 'flex-start' }}>
                    <Text style={styles.infoItemLabel}>Time slot</Text>
                    <Text style={styles.infoItemVal} numberOfLines={1}>{activity.time.split(' - ')[0]}</Text>
                  </View>
                </View>
              </View>

              {/* Host Profile */}
              <TouchableOpacity
                onPress={() => setCurrentSubScreen('organizer_profile')}
                style={styles.hostProfileCard}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={{ position: 'relative' }}>
                    <Image source={{ uri: organizer.avatar }} style={styles.hostAvatar} />
                    {organizer.isVerified && (
                      <View style={styles.hostCheckBadge}>
                        <Check size={8} color="#FFFFFF" strokeWidth={3} />
                      </View>
                    )}
                  </View>
                  <View style={{ alignItems: 'flex-start' }}>
                    <Text style={styles.hostBadgeLabel}>Hosted By</Text>
                    <Text style={styles.hostName}>{organizer.name}  <Text style={{ color: '#D97706' }}>★ {organizer.rating}</Text></Text>
                    <Text style={styles.hostSubText}>Tap to see reviews & upcoming events</Text>
                  </View>
                </View>
                <ChevronRight size={16} color="#9CA3AF" />
              </TouchableOpacity>

              {/* About description */}
              <Text style={styles.sectionHeading}>About Activity</Text>
              <Text style={styles.descBody}>{activity.description}</Text>

              {/* Specifications tags */}
              <Text style={styles.sectionHeading}>Gathering Specifications</Text>
              <View style={styles.specificationsTagsGrid}>
                <View style={styles.specTag}><Text style={styles.specTagText}>🏷️ Age Group: {activity.ageRestriction}</Text></View>
                <View style={styles.specTag}><Text style={styles.specTagText}>🚲 Level: {activity.difficulty}</Text></View>
                <View style={styles.specTag}><Text style={styles.specTagText}>🗣️ Speak: {activity.languages.join(', ')}</Text></View>
                <View style={styles.specTag}><Text style={styles.specTagText}>⏱️ Duration: {activity.duration}</Text></View>
              </View>

              {/* Guidelines lists */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                <View style={styles.guidelinesBox}>
                  <Text style={styles.guidelinesBoxTitle}>💼 Things to Bring</Text>
                  {activity.thingsToBring.map((item, index) => (
                    <Text key={index} style={styles.bulletText}>• {item}</Text>
                  ))}
                </View>

                <View style={styles.guidelinesBox}>
                  <Text style={styles.guidelinesBoxTitle}>📜 Ground Guidelines</Text>
                  {activity.rules.map((rule, index) => (
                    <Text key={index} style={styles.bulletText}>{index + 1}. {rule}</Text>
                  ))}
                </View>
              </View>

              {/* Weather Info */}
              <View style={styles.weatherCard}>
                <View style={styles.weatherIconBox}>
                  {activity.weather === 'Sunny' ? <Sun size={20} color="#FFFFFF" /> : <CloudRain size={20} color="#FFFFFF" />}
                </View>
                <View style={{ flex: 1, alignItems: 'flex-start' }}>
                  <Text style={styles.weatherTitle}>Weather advice: {activity.weather} Forecast</Text>
                  <Text style={styles.weatherDesc}>
                    {activity.weather === 'Sunny' 
                      ? 'The weather is forecast to be bright and warm. Wear loose clothes, apply sunscreen, and bring extra hydration.' 
                      : 'Light scattered showers possible. The organizer has arranged tarps & weather protection, but carrying an umbrella is recommended.'}
                  </Text>
                </View>
              </View>

              {/* Map location coordinate */}
              <Text style={styles.sectionHeading}>Gathering Coordinates</Text>
              <View style={styles.miniMapPlaceholder}>
                <Svg style={StyleSheet.absoluteFill}>
                  <Path d="M0,70 L400,90" stroke="#CBD5E1" strokeWidth="4" />
                  <Path d="M120,0 L130,150" stroke="#CBD5E1" strokeWidth="3" />
                </Svg>
                <View style={{ alignItems: 'center' }}>
                  <View style={styles.mapCenterPin}>
                    <MapPin size={18} color="#FFFFFF" />
                  </View>
                  <View style={styles.mapLabel}><Text style={styles.mapLabelText}>Meet Here</Text></View>
                </View>
              </View>

              <View style={styles.navBarAddress}>
                <View style={{ flex: 1, alignItems: 'flex-start' }}>
                  <Text style={styles.addressName} numberOfLines={1}>{activity.locationName}</Text>
                  <Text style={styles.addressSub}>Greater Noida, India</Text>
                </View>
                <TouchableOpacity onPress={() => Alert.alert('GPS Directions', 'Opening map directions...')} style={styles.navMapButton}>
                  <Compass size={12} color="#2563EB" style={{ marginRight: 3 }} />
                  <Text style={styles.navMapButtonText}>Navigate</Text>
                </TouchableOpacity>
              </View>

            </View>
          </ScrollView>

          {/* Sticky Book / Chat Footer */}
          <View style={styles.stickyBookFooter}>
            <View style={{ alignItems: 'flex-start' }}>
              <Text style={styles.joinedCountLabel}>Joined Counter</Text>
              <Text style={styles.joinedCountVal}>{activity.joinedCount} <Text style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 'bold' }}>/ {activity.maxSpots} Joined</Text></Text>
            </View>

            {isAlreadyJoined ? (
              <TouchableOpacity onPress={() => onOpenChat(activity.id)} style={styles.gamiJoinBtn}>
                <MessageSquare size={16} color="#FFFFFF" />
                <Text style={styles.gamiJoinBtnText}>Open Group Chat</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => setCurrentSubScreen('join_sheet')} style={styles.gamiJoinBtn}>
                <Text style={styles.gamiJoinBtnText}>Join Activity Slot</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* 4. JOIN BOTTOM SHEET OVERLAY */}
      {currentSubScreen === 'join_sheet' && (
        <View style={styles.overlaySheet}>
          <TouchableOpacity onPress={() => setCurrentSubScreen('details')} style={styles.sheetBackdrop} />
          
          <View style={styles.sheetContent}>
            <View style={styles.grabHandle} />

            <View style={styles.sheetHeader}>
              <View style={{ alignItems: 'flex-start' }}>
                <Text style={styles.sheetTitle}>Confirm Your Slot</Text>
                <Text style={styles.sheetSubtitle}>Weekly cricket, fitness & learning clubs</Text>
              </View>
              <TouchableOpacity onPress={() => setCurrentSubScreen('details')} style={styles.sheetCancelBtn}>
                <Text style={styles.sheetCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>

            {/* Guest Counter */}
            <View style={styles.counterBox}>
              <View style={{ alignItems: 'flex-start' }}>
                <Text style={styles.counterLabel}>Booking Seats</Text>
                <Text style={styles.counterDesc}>Bring up to 3 friends with you</Text>
              </View>
              <View style={styles.counterBtnRow}>
                <TouchableOpacity onPress={() => setGuestCount(prev => Math.max(1, prev - 1))} style={styles.miniMathBtn}>
                  <Text style={styles.miniMathBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.counterCountVal}>{guestCount}</Text>
                <TouchableOpacity onPress={() => setGuestCount(prev => Math.min(4, prev + 1))} style={styles.miniMathBtn}>
                  <Text style={styles.miniMathBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Phone contact input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputTitleLabel}>Emergency Mobile Connection (+91)</Text>
              <TextInput
                keyboardType="phone-pad"
                maxLength={10}
                value={emergencyPhone}
                onChangeText={setEmergencyPhone}
                style={styles.sheetTextInput}
              />
            </View>

            {/* Message to organizer */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputTitleLabel}>Optional message to organizer</Text>
              <TextInput
                multiline
                numberOfLines={2}
                value={customNote}
                onChangeText={setCustomNote}
                placeholder="I am coming from Sector 76, can anyone carpool?"
                placeholderTextColor="#9CA3AF"
                style={[styles.sheetTextInput, { height: 60, textAlignVertical: 'top' }]}
              />
            </View>

            {/* Billing summary */}
            <View style={styles.billingCard}>
              <View style={styles.billingRow}>
                <Text style={styles.billingLabel}>Seat Ticket Price:</Text>
                <Text style={styles.billingVal}>
                  {activity.price > 0 ? `₹${activity.price} x ${guestCount}` : 'Free'}
                </Text>
              </View>
              {activity.price > 0 && (
                <View style={styles.billingRow}>
                  <Text style={styles.billingLabel}>Booking Platform Fee:</Text>
                  <Text style={styles.billingVal}>₹0.00 (NUKKD Waiver)</Text>
                </View>
              )}
              <View style={styles.billingTotalRow}>
                <Text style={styles.billingTotalLabel}>Total payable amount:</Text>
                <Text style={styles.billingTotalVal}>
                  {activity.price > 0 ? `₹${activity.price * guestCount}` : 'Free'}
                </Text>
              </View>
            </View>

            {/* Terms checkbox */}
            <TouchableOpacity onPress={() => setIsTermsChecked(!isTermsChecked)} style={styles.checkboxRow}>
              <View style={[styles.checkboxCircle, isTermsChecked ? styles.checkboxCircleActive : null]}>
                {isTermsChecked && <Check size={10} color="#FFFFFF" strokeWidth={3} />}
              </View>
              <Text style={styles.checkboxLabel}>
                I agree to show up on time. I understand that multiple unexcused no-shows will affect my NUKKD Activity Club streak and wallet rating.
              </Text>
            </TouchableOpacity>

            {/* Submit btn */}
            <TouchableOpacity
              id="btn-join-activity-submit"
              onPress={handleJoinSubmit}
              disabled={!isTermsChecked || isJoiningProgress}
              style={[
                styles.confirmJoinBtn,
                (isTermsChecked && !isJoiningProgress) ? styles.confirmJoinBtnActive : null
              ]}
            >
              <Text style={styles.confirmJoinBtnText}>
                {isJoiningProgress ? 'Generating Secure Booking...' : 'Secure Join & Confirm Spot'}
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      )}

    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#111827',
  },
  successScreen: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0A1128',
    zIndex: 999,
    padding: 16,
    justifyContent: 'space-between',
  },
  successScroll: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  successCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  badgeWrapper: {
    alignItems: 'center',
    marginBottom: 6,
  },
  successBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderColor: 'rgba(59, 130, 246, 0.25)',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  successBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#3B82F6',
    textTransform: 'uppercase',
  },
  successTitleText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  successDescText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 6,
    lineHeight: 16,
    paddingHorizontal: 24,
  },
  countdownBox: {
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderColor: 'rgba(30, 41, 59, 0.8)',
    borderWidth: 1,
    borderRadius: 24,
    padding: 14,
    width: '100%',
    marginTop: 20,
    alignItems: 'center',
  },
  countdownTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  countdownGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  countdownItem: {
    flex: 1,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    padding: 8,
    borderRadius: 12,
  },
  countdownVal: {
    fontSize: 16,
    fontWeight: '900',
    color: '#60A5FA',
  },
  countdownLabel: {
    fontSize: 7,
    color: '#6B7280',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  actionBtnBlock: {
    width: '100%',
    gap: 10,
    marginTop: 20,
  },
  navMapBtn: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navMapBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827',
  },
  inviteShareBtn: {
    height: 42,
    backgroundColor: '#0F172A',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteShareBtnText: {
    fontSize: 11,
    color: '#D1D5DB',
    fontWeight: 'bold',
  },
  successFooter: {
    gap: 10,
    paddingBottom: 20,
  },
  chatGropBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatGropBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  returnHomeBtn: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  returnHomeBtnText: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  orgPortHeader: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
  },
  orgPortAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F3F4F6',
  },
  orgVerifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    padding: 4,
    backgroundColor: '#2563EB',
    borderRadius: 12,
  },
  orgPortName: {
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
    marginTop: 10,
  },
  orgPortSubtitle: {
    fontSize: 9,
    color: '#2563EB',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  orgStatsGrid: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 10,
    width: '100%',
    marginTop: 14,
  },
  orgStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  orgStatVal: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  orgStatLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  orgBioText: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 16,
    marginTop: 12,
  },
  orgActionsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 8,
    marginTop: 14,
  },
  orgFollowBtn: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orgFollowBtnActive: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  orgFollowBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  orgFollowBtnTextActive: {
    color: '#2563EB',
  },
  orgChatBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '950',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginTop: 18,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  cardDetailsBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 10,
    width: '100%',
  },
  listItemBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  listItemTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  listItemDesc: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  heroCoverBox: {
    height: 250,
    position: 'relative',
    backgroundColor: '#0F172A',
  },
  heroImg: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  bannerHeaderRow: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  bannerBackBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  heroDetailContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    alignItems: 'flex-start',
  },
  heroCatBadge: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  heroCatText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 4,
    textAlign: 'left',
  },
  heroLoc: {
    fontSize: 11,
    color: '#E5E7EB',
    fontWeight: 'bold',
  },
  detailsContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  infoGridRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  infoGridItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoIconSquare: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoItemLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  infoItemVal: {
    fontSize: 11,
    fontWeight: '900',
    color: '#374151',
  },
  hostProfileCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  hostAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  hostCheckBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    padding: 2,
    backgroundColor: '#2563EB',
    borderRadius: 8,
  },
  hostBadgeLabel: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  hostName: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  hostSubText: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 1,
  },
  descBody: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    textAlign: 'left',
  },
  specificationsTagsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 16,
  },
  specTag: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  specTagText: {
    fontSize: 10,
    color: '#4B5563',
    fontWeight: 'bold',
  },
  guidelinesBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 12,
    alignItems: 'flex-start',
  },
  guidelinesBoxTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 8,
  },
  bulletText: {
    fontSize: 10,
    color: '#6B7280',
    lineHeight: 14,
    marginVertical: 1,
    textAlign: 'left',
  },
  weatherCard: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A',
    borderWidth: 1,
    borderRadius: 20,
    padding: 12,
    flexDirection: 'row',
    marginTop: 16,
    gap: 10,
  },
  weatherIconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#78350F',
  },
  weatherDesc: {
    fontSize: 9,
    color: '#92400E',
    marginTop: 2,
    lineHeight: 13,
  },
  miniMapPlaceholder: {
    height: 120,
    backgroundColor: '#EFF6FF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  mapCenterPin: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapLabel: {
    backgroundColor: 'rgba(15,23,42,0.85)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  mapLabelText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  navBarAddress: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  addressName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  addressSub: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 1,
  },
  navMapButton: {
    backgroundColor: '#EFF6FF',
    borderColor: '#DBEAFE',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navMapButtonText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  stickyBookFooter: {
    position: 'absolute',
    bottom: 0,
    insetX: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  joinedCountLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  joinedCountVal: {
    fontSize: 15,
    fontWeight: '900',
    color: '#111827',
    marginTop: 2,
  },
  gamiJoinBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
    gap: 6,
  },
  gamiJoinBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  overlaySheet: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    justifyContent: 'flex-end',
  },
  sheetBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  sheetContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 20,
    gap: 14,
  },
  grabHandle: {
    width: 44,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    alignSelf: 'center',
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 8,
  },
  sheetTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#111827',
  },
  sheetSubtitle: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  sheetCancelBtn: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  sheetCancelText: {
    fontSize: 9,
    color: '#4B5563',
    fontWeight: 'bold',
  },
  counterBox: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  counterLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  counterDesc: {
    fontSize: 9,
    color: '#9CA3AF',
  },
  counterBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 2,
    gap: 10,
  },
  miniMathBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
  },
  miniMathBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
  },
  counterCountVal: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  inputGroup: {
    alignItems: 'flex-start',
  },
  inputTitleLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  sheetTextInput: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 40,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  billingCard: {
    backgroundColor: '#EFF6FF',
    borderColor: '#DBEAFE',
    borderWidth: 1,
    borderRadius: 20,
    padding: 12,
    gap: 6,
  },
  billingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  billingLabel: {
    fontSize: 11,
    color: '#1E3A8A',
    fontWeight: 'bold',
  },
  billingVal: {
    fontSize: 11,
    color: '#1D4ED8',
    fontWeight: 'bold',
  },
  billingTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(30,58,138,0.1)',
    paddingTop: 8,
    marginTop: 4,
  },
  billingTotalLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: '#1E3A8A',
  },
  billingTotalVal: {
    fontSize: 14,
    fontWeight: '950',
    color: '#2563EB',
  },
  checkboxRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
  },
  checkboxCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxCircleActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  checkboxLabel: {
    fontSize: 8.5,
    color: '#9CA3AF',
    lineHeight: 12,
    flex: 1,
    textAlign: 'left',
  },
  confirmJoinBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmJoinBtnActive: {
    backgroundColor: '#2563EB',
  },
  confirmJoinBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  }
});
