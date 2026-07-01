import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Dimensions 
} from 'react-native';
import { 
  MapPin, 
  Search, 
  Filter, 
  Calendar, 
  Sparkles, 
  Plus, 
  Trophy, 
  Coins, 
  Flame, 
  Compass, 
  Grid, 
  List, 
  Info
} from 'lucide-react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { ACTIVITY_CATEGORIES, INITIAL_BADGES, LEADERBOARD } from './MockData';

const { width } = Dimensions.get('window');

export const HomeView = ({
  activities,
  onSelectActivity,
  onSearchClick,
  onCreateClick,
  onViewMyActivities,
  onSelectCategory
}) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [isMapView, setIsMapView] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [activeGamificationTab, setActiveGamificationTab] = useState('streak'); // 'streak' | 'badges' | 'leaderboard'

  const quickFilters = [
    'All', 'Today', 'Tomorrow', 'This Weekend', 'Sports', 'Fitness', 'Community', 'Free', 'Paid', 'Women Only', 'Family Friendly'
  ];

  const filteredActivities = activities.filter(act => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Today') return act.date.toLowerCase().includes('today') || act.date.toLowerCase().includes('july 1');
    if (selectedFilter === 'Tomorrow') return act.date.toLowerCase().includes('tomorrow') || act.date.toLowerCase().includes('july 2');
    if (selectedFilter === 'This Weekend') return act.date.toLowerCase().includes('sunday') || act.date.toLowerCase().includes('saturday');
    if (selectedFilter === 'Sports') return act.category === 'Sports';
    if (selectedFilter === 'Fitness') return act.category === 'Fitness';
    if (selectedFilter === 'Community') return act.category === 'Community' || act.category === 'Volunteering';
    if (selectedFilter === 'Free') return act.price === 0;
    if (selectedFilter === 'Paid') return act.price > 0;
    if (selectedFilter === 'Women Only') return act.genderRestriction === 'Women Only';
    if (selectedFilter === 'Family Friendly') return act.genderRestriction === 'Family Friendly';
    return true;
  });

  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.headerRow}>
          <View style={{ alignItems: 'flex-start' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
              <MapPin size={10} color="#2563EB" />
              <Text style={styles.locationLabel}>Current Area</Text>
            </View>
            <TouchableOpacity style={styles.locationBtn}>
              <Text style={styles.locationText}>Greater Noida West</Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={onViewMyActivities} style={styles.myBookingsBtn}>
              <Text style={styles.myBookingsText}>My Bookings</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setIsMapView(!isMapView)} 
              style={[styles.mapToggleBtn, isMapView ? styles.mapToggleBtnActive : null]}
            >
              <Text style={[styles.mapToggleText, isMapView ? styles.mapToggleTextActive : null]}>
                {isMapView ? 'List' : 'Map'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SEARCH BAR INPUT */}
        <TouchableOpacity onPress={onSearchClick} style={styles.searchBar}>
          <Search size={18} color="#9CA3AF" style={{ marginRight: 8 }} />
          <Text style={styles.searchBarPlaceholder}>Search Cricket, Cycling, Yoga, Open Mic...</Text>
          <View style={styles.filterBadge}>
            <Filter size={14} color="#2563EB" />
          </View>
        </TouchableOpacity>

        {/* QUICK FILTERS HORIZONTAL SCROLL */}
        <View style={styles.filterScrollContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {quickFilters.map((filter) => (
              <TouchableOpacity
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                style={[
                  styles.filterChip,
                  selectedFilter === filter ? styles.filterChipActive : null
                ]}
              >
                <Text style={[styles.filterChipText, selectedFilter === filter ? styles.filterChipTextActive : null]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* MAP VIEW SWITCHED ON */}
        {isMapView ? (
          <View style={{ gap: 12 }}>
            <View style={styles.mapContainer}>
              {/* Svg grid streets mapping */}
              <Svg style={StyleSheet.absoluteFill}>
                {/* Major streets lines */}
                <Path d="M0,120 Q120,150 400,110" stroke="#CBD5E1" strokeWidth="8" fill="none" />
                <Path d="M120,0 L160,400" stroke="#CBD5E1" strokeWidth="6" fill="none" />
                <Path d="M280,0 L220,400" stroke="#CBD5E1" strokeWidth="6" fill="none" />
                {/* Park circle */}
                <Circle cx="150" cy="220" r="45" fill="#E8F5E9" />
              </Svg>

              <View style={styles.mapTag}>
                <Compass size={12} color="#1E3A8A" />
                <Text style={styles.mapTagText}>Map View: Greater Noida West</Text>
              </View>

              {/* Loop and draw colored pins */}
              {activities.map((act) => (
                <TouchableOpacity
                  key={act.id}
                  onPress={() => onSelectActivity(act)}
                  style={[styles.pinItem, { left: `${act.coordinates.x}%`, top: `${act.coordinates.y}%` }]}
                >
                  <View style={styles.pinContent}>
                    <Text style={styles.pinEmoji}>
                      {act.category === 'Sports' ? '🏏' : act.category === 'Fitness' ? '🧘' : '✨'}
                    </Text>
                    <Text style={styles.pinText} numberOfLines={1}>{act.title}</Text>
                  </View>
                  <View style={styles.pinDot} />
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.infoBox}>
              <Info size={16} color="#2563EB" style={{ marginRight: 8, marginTop: 2 }} />
              <Text style={styles.infoText}>
                Showing {activities.length} active neighborhood gathering points near you. Click on any pin badge to view details, join, or discuss.
              </Text>
            </View>
          </View>
        ) : (
          <View style={{ gap: 16 }}>
            
            {/* GAMIFICATION DASHBOARD */}
            <View style={styles.gamificationCard}>
              <View style={styles.gamiHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <View style={styles.gamiBadge}><Trophy size={16} color="#D97706" /></View>
                  <View style={{ alignItems: 'flex-start' }}>
                    <Text style={styles.gamiTitle}>NUKKD Activity Club</Text>
                    <Text style={styles.gamiSubtitle}>Streak, Badges & Leaderboard</Text>
                  </View>
                </View>
                <View style={styles.coinsBadge}>
                  <Coins size={12} color="#D97706" />
                  <Text style={styles.coinsText}>750 Coins</Text>
                </View>
              </View>

              <View style={styles.gamiTabsRow}>
                <TouchableOpacity 
                  onPress={() => setActiveGamificationTab('streak')}
                  style={[styles.gamiTabBtn, activeGamificationTab === 'streak' ? styles.gamiTabBtnActive : null]}
                >
                  <Flame size={14} color="#EA580C" />
                  <Text style={[styles.gamiTabText, activeGamificationTab === 'streak' ? styles.gamiTabTextActive : null]}>Streak</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={() => setActiveGamificationTab('badges')}
                  style={[styles.gamiTabBtn, activeGamificationTab === 'badges' ? styles.gamiTabBtnActive : null]}
                >
                  <Trophy size={14} color="#D97706" />
                  <Text style={[styles.gamiTabText, activeGamificationTab === 'badges' ? styles.gamiTabTextActive : null]}>Badges</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={() => setActiveGamificationTab('leaderboard')}
                  style={[styles.gamiTabBtn, activeGamificationTab === 'leaderboard' ? styles.gamiTabBtnActive : null]}
                >
                  <Grid size={14} color="#2563EB" />
                  <Text style={[styles.gamiTabText, activeGamificationTab === 'leaderboard' ? styles.gamiTabTextActive : null]}>Rank</Text>
                </TouchableOpacity>
              </View>

              {/* Tab Contents */}
              {activeGamificationTab === 'streak' && (
                <View style={{ gap: 8 }}>
                  <View style={styles.streakDetailsRow}>
                    <View style={{ alignItems: 'flex-start' }}>
                      <Text style={styles.streakTitle}>5-Day Active Streak!</Text>
                      <Text style={styles.streakSubtitle}>You are a certified Weekend Warrior.</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Flame size={20} color="#EA580C" fill="#EA580C" />
                      <Text style={styles.streakCount}>5 Days</Text>
                    </View>
                  </View>
                  
                  {/* Calendar Dots */}
                  <View style={styles.calendarRow}>
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
                      const isActive = idx < 5;
                      return (
                        <View key={idx} style={styles.calCol}>
                          <Text style={styles.calLabel}>{day}</Text>
                          <View style={[styles.calDot, isActive ? styles.calDotActive : null]}>
                            {isActive && <Text style={styles.calDotCheck}>✓</Text>}
                          </View>
                        </View>
                      );
                    })}
                  </View>
                </View>
              )}

              {activeGamificationTab === 'badges' && (
                <View style={styles.badgesGrid}>
                  {INITIAL_BADGES.slice(0, 4).map((badge) => (
                    <View key={badge.id} style={styles.badgeMiniCard}>
                      <View style={styles.badgeMiniCircle}><Text style={{ fontSize: 14 }}>🎖️</Text></View>
                      <View style={{ flex: 1, alignItems: 'flex-start' }}>
                        <Text style={styles.badgeMiniName} numberOfLines={1}>{badge.name}</Text>
                        <Text style={styles.badgeMiniDesc} numberOfLines={1}>{badge.description}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}

              {activeGamificationTab === 'leaderboard' && (
                <View style={{ gap: 6 }}>
                  {LEADERBOARD.map((user) => (
                    <View key={user.rank} style={[styles.leaderboardRow, user.isCurrentUser ? styles.leaderboardRowMe : null]}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Text style={styles.leaderboardRank}>{user.rank}</Text>
                        <Image source={{ uri: user.avatar }} style={styles.leaderboardAvatar} />
                        <Text style={styles.leaderboardName} numberOfLines={1}>{user.name}</Text>
                      </View>
                      <View style={styles.leaderboardScoreBadge}>
                        <Text style={styles.leaderboardScoreText}>{user.score} XP</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>

            {/* CATEGORIES MATRIX */}
            <View style={{ gap: 8 }}>
              <Text style={styles.sectionTitle}>✨ Popular Categories</Text>
              <View style={styles.categoriesGrid}>
                {ACTIVITY_CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat.name}
                    onPress={() => onSelectCategory(cat.name)}
                    style={styles.catBox}
                  >
                    <View style={styles.catIconCircle}>
                      <Text style={{ fontSize: 18 }}>{cat.icon}</Text>
                    </View>
                    <Text style={styles.catLabel} numberOfLines={1}>{cat.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* TRENDING SECTION */}
            <View style={{ gap: 8 }}>
              <Text style={styles.sectionTitle}>🔥 Trending Near You</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                {filteredActivities.slice(0, 3).map((act) => (
                  <TouchableOpacity
                    key={act.id}
                    onPress={() => onSelectActivity(act)}
                    style={styles.trendCard}
                  >
                    <View style={styles.trendBannerBox}>
                      <Image source={{ uri: act.banner }} style={styles.trendBanner} />
                      <View style={styles.trendCatBadge}>
                        <Text style={styles.trendCatText}>{act.category}</Text>
                      </View>
                      <View style={styles.trendPriceBadge}>
                        <Text style={styles.trendPriceText}>
                          {act.price > 0 ? `₹${act.price}` : 'Free'}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.trendContent}>
                      <Text style={styles.trendTitle} numberOfLines={1}>{act.title}</Text>
                      <Text style={styles.trendMeta} numberOfLines={1}>📅 {act.date.split(', ')[0]} • {act.time.split(' - ')[0]}</Text>
                      <Text style={styles.trendMeta} numberOfLines={1}>📍 {act.locationName}</Text>
                      
                      <View style={styles.trendFooter}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                          <View style={styles.avatarOverlaps}>
                            <Image source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&auto=format&fit=crop&q=80' }} style={styles.overlapAvatar} />
                            <Image source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&auto=format&fit=crop&q=80' }} style={[styles.overlapAvatar, { marginLeft: -6 }]} />
                          </View>
                          <Text style={styles.joinedCountText}>{act.joinedCount}/{act.maxSpots} Joined</Text>
                        </View>
                        <TouchableOpacity style={styles.joinBtn}>
                          <Text style={styles.joinBtnText}>Join</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* RECOMMENDED FOR YOU */}
            <View style={{ gap: 8 }}>
              <View style={styles.recommendedHeader}>
                <Text style={styles.sectionTitle}>🌟 Recommended For You</Text>
                <View style={styles.toggleViewMode}>
                  <TouchableOpacity onPress={() => setViewMode('grid')} style={[styles.modeBtn, viewMode === 'grid' ? styles.modeBtnActive : null]}>
                    <Grid size={12} color={viewMode === 'grid' ? '#2563EB' : '#9CA3AF'} />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setViewMode('list')} style={[styles.modeBtn, viewMode === 'list' ? styles.modeBtnActive : null]}>
                    <List size={12} color={viewMode === 'list' ? '#2563EB' : '#9CA3AF'} />
                  </TouchableOpacity>
                </View>
              </View>

              {filteredActivities.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Text style={{ fontSize: 24 }}>🏜️</Text>
                  <Text style={styles.emptyTitle}>No events match your selection</Text>
                  <Text style={styles.emptyDesc}>Try changing your filters or choosing another category.</Text>
                </View>
              ) : viewMode === 'grid' ? (
                <View style={styles.gridContainer}>
                  {filteredActivities.map((act) => (
                    <TouchableOpacity
                      key={act.id}
                      onPress={() => onSelectActivity(act)}
                      style={styles.gridCard}
                    >
                      <View style={styles.gridCardBannerBox}>
                        <Image source={{ uri: act.banner }} style={styles.gridCardBanner} />
                        <View style={styles.gridCatBadge}>
                          <Text style={styles.gridCatText}>{act.category}</Text>
                        </View>
                      </View>
                      <View style={styles.gridCardBody}>
                        <Text style={styles.gridCardTitle} numberOfLines={1}>{act.title}</Text>
                        <Text style={styles.gridCardLoc} numberOfLines={1}>{act.locationName.split(', ')[0]}</Text>
                        <Text style={styles.gridCardTime}>{act.time.split(' - ')[0]} • {act.date.split(', ')[0]}</Text>
                        <View style={styles.gridCardFooter}>
                          <Text style={styles.gridCardSpots}>{act.joinedCount}/{act.maxSpots} spots</Text>
                          <Text style={styles.gridCardPrice}>{act.price > 0 ? `₹${act.price}` : 'Free'}</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : (
                <View style={{ gap: 10 }}>
                  {filteredActivities.map((act) => (
                    <TouchableOpacity
                      key={act.id}
                      onPress={() => onSelectActivity(act)}
                      style={styles.listCard}
                    >
                      <Image source={{ uri: act.banner }} style={styles.listCardImg} />
                      <View style={styles.listCardBody}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                          <View style={styles.listCatBadge}><Text style={styles.listCatBadgeText}>{act.category}</Text></View>
                          <Text style={styles.listPriceText}>{act.price > 0 ? `₹${act.price}` : 'Free'}</Text>
                        </View>
                        <Text style={styles.listTitle} numberOfLines={1}>{act.title}</Text>
                        <Text style={styles.listLoc} numberOfLines={1}>{act.locationName}</Text>
                        <View style={styles.listFooter}>
                          <Text style={styles.listTimeText}>🕒 {act.date.split(', ')[0]} • {act.time.split(' - ')[0]}</Text>
                          <Text style={styles.listSpotsText}>{act.joinedCount}/{act.maxSpots} Joined</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

          </View>
        )}

      </ScrollView>

      {/* FLOATING ACTION BUTTON */}
      <TouchableOpacity
        onPress={onCreateClick}
        style={styles.fab}
      >
        <Plus size={20} color="#FFFFFF" style={{ marginRight: 6 }} />
        <Text style={styles.fabText}>Organize</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    paddingBottom: 120,
  },
  headerRow: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationLabel: {
    fontSize: 9,
    color: '#6B7280',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#111827',
  },
  dropdownArrow: {
    fontSize: 8,
    color: '#2563EB',
    marginLeft: 3,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  myBookingsBtn: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  myBookingsText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  mapToggleBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  mapToggleBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  mapToggleText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  mapToggleTextActive: {
    color: '#FFFFFF',
  },
  searchBar: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  searchBarPlaceholder: {
    fontSize: 12,
    color: '#9CA3AF',
    flex: 1,
    textAlign: 'left',
  },
  filterBadge: {
    padding: 4,
    backgroundColor: '#EFF6FF',
    borderRadius: 6,
  },
  filterScrollContainer: {
    marginBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    marginLeft: 8,
  },
  filterChipActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  filterChipText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  mapContainer: {
    height: 320,
    backgroundColor: '#E3F2FD',
    borderRadius: 24,
    marginHorizontal: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  mapTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mapTagText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#1E3A8A',
  },
  pinItem: {
    position: 'absolute',
    alignItems: 'center',
  },
  pinContent: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    maxWidth: 96,
  },
  pinEmoji: {
    fontSize: 10,
  },
  pinText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  pinDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    marginTop: -2,
  },
  infoBox: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
  },
  infoText: {
    fontSize: 9,
    color: '#1E3A8A',
    flex: 1,
    textAlign: 'left',
    lineHeight: 13,
  },
  gamificationCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    marginHorizontal: 16,
  },
  gamiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 8,
    marginBottom: 8,
  },
  gamiBadge: {
    padding: 6,
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
  },
  gamiTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  gamiSubtitle: {
    fontSize: 8,
    color: '#9CA3AF',
  },
  coinsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 3,
  },
  coinsText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#D97706',
  },
  gamiTabsRow: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    padding: 3,
    borderRadius: 12,
    marginBottom: 8,
  },
  gamiTabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: 8,
    gap: 3,
  },
  gamiTabBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  gamiTabText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#6B7280',
  },
  gamiTabTextActive: {
    color: '#2563EB',
  },
  streakDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  streakTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  streakSubtitle: {
    fontSize: 9,
    color: '#6B7280',
  },
  streakCount: {
    fontSize: 12,
    fontWeight: '950',
    color: '#EA580C',
  },
  calendarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 8,
    marginTop: 6,
  },
  calCol: {
    alignItems: 'center',
    gap: 3,
  },
  calLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  calDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  calDotActive: {
    backgroundColor: '#F97316',
  },
  calDotCheck: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badgeMiniCard: {
    width: '48%',
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 6,
    alignItems: 'center',
    gap: 6,
  },
  badgeMiniCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFBEB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeMiniName: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#374151',
  },
  badgeMiniDesc: {
    fontSize: 7,
    color: '#9CA3AF',
  },
  leaderboardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 6,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
  },
  leaderboardRowMe: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  leaderboardRank: {
    fontSize: 10,
    fontWeight: '900',
    color: '#9CA3AF',
    width: 14,
    textAlign: 'center',
  },
  leaderboardAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
  },
  leaderboardName: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#374151',
  },
  leaderboardScoreBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  leaderboardScoreText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '950',
    color: '#111827',
    marginHorizontal: 16,
    textAlign: 'left',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 16,
  },
  catBox: {
    width: (width - 32 - 30) / 4,
    alignItems: 'center',
  },
  catIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  catLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4B5563',
    marginTop: 4,
  },
  horizontalScroll: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  trendCard: {
    width: 240,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 12,
  },
  trendBannerBox: {
    height: 100,
    position: 'relative',
  },
  trendBanner: {
    width: '100%',
    height: '100%',
  },
  trendCatBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  trendCatText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  trendPriceBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: '#2563EB',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  trendPriceText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  trendContent: {
    padding: 12,
    alignItems: 'flex-start',
  },
  trendTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  trendMeta: {
    fontSize: 9,
    color: '#6B7280',
    marginTop: 2,
  },
  trendFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 8,
    marginTop: 8,
  },
  avatarOverlaps: {
    flexDirection: 'row',
  },
  overlapAvatar: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  joinedCountText: {
    fontSize: 9,
    color: '#4B5563',
    fontWeight: 'bold',
    marginLeft: 2,
  },
  joinBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  joinBtnText: {
    fontSize: 9,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  recommendedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleViewMode: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 2,
    marginRight: 16,
  },
  modeBtn: {
    padding: 4,
    borderRadius: 4,
  },
  modeBtnActive: {
    backgroundColor: '#F3F4F6',
  },
  emptyBox: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 8,
  },
  emptyDesc: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 2,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    gap: 10,
  },
  gridCard: {
    width: (width - 32 - 10) / 2,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    overflow: 'hidden',
  },
  gridCardBannerBox: {
    height: 80,
    position: 'relative',
  },
  gridCardBanner: {
    width: '100%',
    height: '100%',
  },
  gridCatBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  gridCatText: {
    fontSize: 7,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  gridCardBody: {
    padding: 8,
    alignItems: 'flex-start',
  },
  gridCardTitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#111827',
  },
  gridCardLoc: {
    fontSize: 8,
    color: '#9CA3AF',
    marginTop: 1,
  },
  gridCardTime: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 2,
  },
  gridCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 6,
    marginTop: 6,
  },
  gridCardSpots: {
    fontSize: 8,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  gridCardPrice: {
    fontSize: 8,
    fontWeight: '900',
    color: '#111827',
  },
  listCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 8,
    marginHorizontal: 16,
    flexDirection: 'row',
    gap: 10,
  },
  listCardImg: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  listCardBody: {
    flex: 1,
    justifyContent: 'space-between',
  },
  listCatBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  listCatBadgeText: {
    fontSize: 7,
    color: '#2563EB',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  listPriceText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#111827',
  },
  listTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'left',
  },
  listLoc: {
    fontSize: 8,
    color: '#9CA3AF',
    textAlign: 'left',
  },
  listFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  listTimeText: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  listSpotsText: {
    fontSize: 8,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#2563EB',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 99,
  },
  fabText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#FFFFFF',
  }
});
