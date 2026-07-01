import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Image, 
  Alert,
  Dimensions
} from 'react-native';
import { 
  ArrowLeft, 
  Search, 
  Mic, 
  X
} from 'lucide-react-native';
import { INITIAL_ACTIVITIES } from './activities/MockData';
import { HomeView } from './activities/HomeView';
import { DetailsView } from './activities/DetailsView';
import { CreateActivityView } from './activities/CreateActivityView';
import { ChatView } from './activities/ChatView';
import { MyActivitiesView } from './activities/MyActivitiesView';

const { width } = Dimensions.get('window');

export const NearbyActivitiesFlow = ({
  onScreenChange,
  onBack,
  userData
}) => {
  // Navigation stack: 'home' | 'details' | 'create' | 'chat' | 'my_activities' | 'search'
  const [currentScreen, setCurrentScreen] = useState('home');
  const [activitiesList, setActivitiesList] = useState(INITIAL_ACTIVITIES);
  const [selectedActivity, setSelectedActivity] = useState(null);

  // User States
  const [joinedActivityIds, setJoinedActivityIds] = useState(['act3', 'act4']); // Pre-registered
  const [hostedActivityIds, setHostedActivityIds] = useState(['act2']); // Pre-hosting

  // Search Screen States
  const [searchQuery, setSearchQuery] = useState('');
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [recentSearches, setRecentSearches] = useState([
    'Sunday cricket match', 'morning cycling Noida', 'Zumba Sector 137'
  ]);

  const handleSelectActivity = (activity) => {
    setSelectedActivity(activity);
    setCurrentScreen('details');
  };

  const handleJoinSuccess = (activityId) => {
    if (!joinedActivityIds.includes(activityId)) {
      setJoinedActivityIds([...joinedActivityIds, activityId]);
      setActivitiesList(prev => prev.map(act => {
        if (act.id === activityId) {
          return {
            ...act,
            joinedCount: Math.min(act.maxSpots, act.joinedCount + 1)
          };
        }
        return act;
      }));
    }
  };

  const handleCreateSubmit = (newActivityData) => {
    const newId = `act_${Date.now()}`;
    const createdActivity = {
      ...newActivityData,
      id: newId,
      joinedCount: 1, // host joins automatically
      coordinates: { x: 30 + Math.random() * 40, y: 20 + Math.random() * 50 } 
    };

    setActivitiesList([createdActivity, ...activitiesList]);
    setHostedActivityIds([...hostedActivityIds, newId]);
    setJoinedActivityIds([...joinedActivityIds, newId]); 
  };

  const handleVoiceSearch = () => {
    setIsVoiceActive(true);
    setTimeout(() => {
      setIsVoiceActive(false);
      setSearchQuery('Cricket Sector 137');
    }, 2000);
  };

  const searchedActivitiesList = activitiesList.filter(act => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return act.title.toLowerCase().includes(query) || 
           act.category.toLowerCase().includes(query) || 
           act.locationName.toLowerCase().includes(query) ||
           act.description.toLowerCase().includes(query);
  });

  return (
    <View style={styles.mainContainer}>
      
      {/* 1. HOME SCREEN */}
      {currentScreen === 'home' && (
        <HomeView 
          activities={activitiesList}
          onSelectActivity={handleSelectActivity}
          onSearchClick={() => setCurrentScreen('search')}
          onCreateClick={() => setCurrentScreen('create')}
          onViewMyActivities={() => setCurrentScreen('my_activities')}
          onSelectCategory={(catName) => {
            setSearchQuery(catName);
            setCurrentScreen('search');
          }}
        />
      )}

      {/* 2. SEARCH SCREEN OVERLAY */}
      {currentScreen === 'search' && (
        <View style={styles.searchOverlay}>
          {/* Header Input bar */}
          <View style={styles.searchHeader}>
            <TouchableOpacity 
              onPress={() => {
                setSearchQuery('');
                setCurrentScreen('home');
              }}
              style={styles.backButton}
            >
              <ArrowLeft size={20} color="#374151" />
            </TouchableOpacity>

            <View style={styles.searchInputWrapper}>
              <Search size={16} color="#9CA3AF" style={styles.searchIconLeft} />
              <TextInput
                autoFocus
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search sports, yoga, fitness, art..."
                placeholderTextColor="#9CA3AF"
                style={styles.searchTextInput}
              />
              <View style={styles.searchRightRow}>
                {searchQuery !== '' && (
                  <TouchableOpacity onPress={() => setSearchQuery('')} style={{ padding: 4 }}>
                    <X size={14} color="#9CA3AF" />
                  </TouchableOpacity>
                )}
                <TouchableOpacity onPress={handleVoiceSearch} style={{ padding: 4 }}>
                  <Mic size={14} color="#2563EB" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Voice Listening indicator */}
          {isVoiceActive && (
            <View style={styles.voiceWaveBox}>
              <Text style={styles.voiceWaveTitle}>Listening for voice match...</Text>
              <View style={styles.voiceWaveBars}>
                {[6, 12, 18, 12, 6, 12, 18, 12, 6].map((h, i) => (
                  <View key={i} style={[styles.voiceBar, { height: h }]} />
                ))}
              </View>
              <Text style={styles.voiceWaveSubtitle}>Say "cricket matches on sunday"</Text>
            </View>
          )}

          {/* Results Stream */}
          <ScrollView contentContainerStyle={styles.searchScroll} showsVerticalScrollIndicator={false}>
            {searchQuery !== '' ? (
              <View style={{ gap: 12 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.resultLabel}>Search Results ({searchedActivitiesList.length})</Text>
                  {searchedActivitiesList.length > 0 && <Text style={styles.resultLocLabel}>Noida West</Text>}
                </View>

                {searchedActivitiesList.length === 0 ? (
                  <View style={styles.emptyResultsBox}>
                    <Text style={{ fontSize: 24 }}>🔍</Text>
                    <Text style={styles.emptyResultsTitle}>No matching activities found</Text>
                    <Text style={styles.emptyResultsDesc}>Try checking spelling or exploring other keywords.</Text>
                  </View>
                ) : (
                  searchedActivitiesList.map((act) => (
                    <TouchableOpacity
                      key={act.id}
                      onPress={() => handleSelectActivity(act)}
                      style={styles.searchResultCard}
                    >
                      <Image source={{ uri: act.banner }} style={styles.resultCardImg} />
                      <View style={styles.resultCardBody}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                          <View style={styles.resultCatBadge}><Text style={styles.resultCatText}>{act.category}</Text></View>
                          <Text style={styles.resultPriceText}>{act.price > 0 ? `₹${act.price}` : 'Free'}</Text>
                        </View>
                        <Text style={styles.resultTitle} numberOfLines={1}>{act.title}</Text>
                        <Text style={styles.resultLoc} numberOfLines={1}>{act.locationName}</Text>
                        <View style={styles.resultFooter}>
                          <Text style={styles.resultTimeText}>🕒 {act.date.split(', ')[0]} • {act.time.split(' - ')[0]}</Text>
                          <Text style={styles.resultSpotsText}>{act.joinedCount}/{act.maxSpots} spots</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ))
                )}
              </View>
            ) : (
              <View style={{ gap: 20 }}>
                {/* SUGGESTIONS */}
                <View style={{ gap: 8 }}>
                  <Text style={styles.sectionHeading}>🔥 Trending Neighborhood Searches</Text>
                  <View style={styles.trendingGrid}>
                    {[
                      'Cricket match Sunday', 
                      'Yoga park', 
                      'Cycling morning ride', 
                      'Zumba session', 
                      'Guitar cafe open mic', 
                      'Volunteering plantation'
                    ].map((item) => (
                      <TouchableOpacity
                        key={item}
                        onPress={() => setSearchQuery(item)}
                        style={styles.trendChip}
                      >
                        <Text style={styles.trendChipText}>🔍 {item}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* RECENT */}
                <View style={{ gap: 8 }}>
                  <Text style={styles.sectionHeading}>Recent Searches</Text>
                  <View style={{ gap: 8 }}>
                    {recentSearches.map((search, index) => (
                      <View key={index} style={styles.recentItemRow}>
                        <TouchableOpacity onPress={() => setSearchQuery(search)} style={{ flex: 1 }}>
                          <Text style={styles.recentItemText}>🕒 {search}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setRecentSearches(recentSearches.filter((_, idx) => idx !== index))}>
                          <X size={14} color="#EF4444" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            )}
          </ScrollView>
        </View>
      )}

      {/* 3. DETAILS SCREEN */}
      {currentScreen === 'details' && selectedActivity && (
        <DetailsView 
          activity={selectedActivity}
          onBack={() => {
            setSelectedActivity(null);
            setCurrentScreen('home');
          }}
          onJoinSuccess={handleJoinSuccess}
          onOpenChat={(activityId) => {
            setCurrentScreen('chat');
          }}
          isAlreadyJoined={joinedActivityIds.includes(selectedActivity.id)}
        />
      )}

      {/* 4. CREATE SCREEN */}
      {currentScreen === 'create' && (
        <CreateActivityView 
          onBack={() => setCurrentScreen('home')}
          onSubmit={(newActData) => {
            handleCreateSubmit(newActData);
          }}
        />
      )}

      {/* 5. CHAT SCREEN */}
      {currentScreen === 'chat' && selectedActivity && (
        <ChatView 
          activity={selectedActivity}
          onBack={() => {
            setCurrentScreen('my_activities');
          }}
        />
      )}

      {/* 6. MY ACTIVITIES */}
      {currentScreen === 'my_activities' && (
        <MyActivitiesView 
          joinedIds={joinedActivityIds}
          hostedIds={hostedActivityIds}
          activities={activitiesList}
          onSelectActivity={handleSelectActivity}
          onOpenChat={(activityId) => {
            const found = activitiesList.find(act => act.id === activityId);
            if (found) {
              setSelectedActivity(found);
              setCurrentScreen('chat');
            }
          }}
          onBack={() => setCurrentScreen('home')}
        />
      )}

    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  searchOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    zIndex: 999,
  },
  searchHeader: {
    height: 56,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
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
  searchInputWrapper: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  searchIconLeft: {
    marginRight: 6,
  },
  searchTextInput: {
    flex: 1,
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  searchRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  voiceWaveBox: {
    backgroundColor: '#EFF6FF',
    borderBottomWidth: 1,
    borderBottomColor: '#DBEAFE',
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceWaveTitle: {
    fontSize: 9,
    fontWeight: '900',
    color: '#2563EB',
    textTransform: 'uppercase',
  },
  voiceWaveBars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginVertical: 10,
  },
  voiceBar: {
    width: 3,
    backgroundColor: '#2563EB',
    borderRadius: 1.5,
  },
  voiceWaveSubtitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
  searchScroll: {
    padding: 16,
  },
  resultLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  resultLocLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#2563EB',
  },
  emptyResultsBox: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  emptyResultsTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 8,
  },
  emptyResultsDesc: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 2,
  },
  searchResultCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 8,
    flexDirection: 'row',
    gap: 10,
  },
  resultCardImg: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  resultCardBody: {
    flex: 1,
    justifyContent: 'space-between',
  },
  resultCatBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  resultCatText: {
    fontSize: 7,
    color: '#2563EB',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  resultPriceText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#111827',
  },
  resultTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'left',
  },
  resultLoc: {
    fontSize: 8,
    color: '#9CA3AF',
    textAlign: 'left',
  },
  resultFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultTimeText: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  resultSpotsText: {
    fontSize: 8,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '950',
    color: '#111827',
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  trendingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  trendChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  trendChipText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  recentItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    padding: 10,
  },
  recentItemText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
    textAlign: 'left',
  }
});
