import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Dimensions,
  Slider,
  Modal,
} from 'react-native';
import {
  Search as SearchIcon,
  ArrowLeft,
  X,
  Heart,
  MessageCircle,
  Share2,
  Sparkles,
  Filter,
  Clock,
  TrendingUp,
  Sliders,
  ChevronRight,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const POPULAR_SEARCHES = [
  { term: 'tabby cat', count: 18, category: '🐾 Pets', trend: 'high' },
  { term: 'kitchen plumber', count: 14, category: '🛠️ Recommendations', trend: 'rising' },
  { term: 'park pavilion', count: 22, category: '🍔 Events', trend: 'hot' },
  { term: 'homemade cookies', count: 9, category: '🏡 General', trend: 'stable' },
  { term: 'stray dog collar', count: 12, category: '🐾 Pets', trend: 'rising' },
  { term: 'leaking kitchen sink', count: 7, category: '🛠️ Recommendations', trend: 'stable' },
];

const INITIAL_RECENT_SEARCHES = [
  { term: 'block meeting tonight', time: '10m ago' },
  { term: 'trustworthy plumber', time: '2h ago' },
  { term: 'crescent creek park', time: 'Yesterday' },
  { term: 'lost pets', time: '3 days ago' },
];

export default function VelocitySearch({ posts, user, onSelectPost }) {
  const [previewScreen, setPreviewScreen] = useState('live');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState(INITIAL_RECENT_SEARCHES);

  // Filters state
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterDate, setFilterDate] = useState('any');
  const [filterSort, setFilterSort] = useState('relevance');
  const [filterDistance, setFilterDistance] = useState(1.5);
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  useEffect(() => {
    let count = 0;
    if (filterCategory !== 'All') count++;
    if (filterDate !== 'any') count++;
    if (filterSort !== 'relevance') count++;
    if (filterDistance !== 1.5) count++;
    setActiveFiltersCount(count);
  }, [filterCategory, filterDate, filterSort, filterDistance]);

  const handleSearchSubmit = (term) => {
    const trimmed = term.trim();
    if (!trimmed) return;

    setSearchQuery(trimmed);
    setIsFocused(false);
    setPreviewScreen('live');

    const exists = recentSearches.some((s) => s.term.toLowerCase() === trimmed.toLowerCase());
    let updated = [...recentSearches];
    if (exists) {
      updated = updated.filter((s) => s.term.toLowerCase() !== trimmed.toLowerCase());
    }
    updated = [{ term: trimmed, time: 'Just now' }, ...updated].slice(0, 6);
    setRecentSearches(updated);

    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
    }, 1500);
  };

  const handleRemoveRecent = (termToRemove) => {
    const updated = recentSearches.filter((s) => s.term !== termToRemove);
    setRecentSearches(updated);
  };

  const handleClearAllRecent = () => {
    setRecentSearches([]);
  };

  const handleResetFilters = () => {
    setFilterCategory('All');
    setFilterDate('any');
    setFilterSort('relevance');
    setFilterDistance(1.5);
    setShowFiltersDrawer(false);
  };

  const getSearchResults = () => {
    if (previewScreen === 'results') return posts;
    if (previewScreen === 'no-results') return [];
    if (previewScreen === 'home') return [];

    if (!searchQuery.trim()) return [];

    let filtered = posts.filter((post) => {
      const query = searchQuery.toLowerCase();
      const matchText =
        post.content.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.username.toLowerCase().includes(query);

      if (filterCategory !== 'All') {
        const catClean = filterCategory.replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDFFF]/g, '').trim();
        return matchText && post.category.toLowerCase().includes(catClean.toLowerCase());
      }
      return matchText;
    });

    if (filterSort === 'likes') {
      filtered = [...filtered].sort((a, b) => b.likes - a.likes);
    } else if (filterSort === 'comments') {
      filtered = [...filtered].sort((a, b) => b.comments - a.comments);
    }

    return filtered;
  };

  const searchResults = getSearchResults();

  return (
    <View style={styles.container}>
      {/* Dev Control Switcher Bar */}
      <View style={styles.devControls}>
        <View style={styles.devHeader}>
          <Text style={styles.devTitle}>Search States Explorer</Text>
          <Text style={styles.devBadge}>MODULE 3 DEMO</Text>
        </View>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.devButtonsScroll}>
          <TouchableOpacity onPress={() => { setPreviewScreen('live'); setIsFocused(false); }} style={[styles.devBtn, previewScreen === 'live' ? styles.devBtnActive : null]}>
            <Text style={styles.devBtnText}>Live Feed</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setPreviewScreen('home'); setIsFocused(false); }} style={[styles.devBtn, previewScreen === 'home' ? styles.devBtnActive : null]}>
            <Text style={styles.devBtnText}>1. Home</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setPreviewScreen('results'); setIsFocused(false); }} style={[styles.devBtn, previewScreen === 'results' ? styles.devBtnActive : null]}>
            <Text style={styles.devBtnText}>2. Results</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setPreviewScreen('filters'); setShowFiltersDrawer(true); }} style={[styles.devBtn, showFiltersDrawer ? styles.devBtnActive : null]}>
            <Text style={styles.devBtnText}>3. Filters</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setPreviewScreen('recent'); setIsFocused(true); }} style={[styles.devBtn, previewScreen === 'recent' ? styles.devBtnActive : null]}>
            <Text style={styles.devBtnText}>4. Recent</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setPreviewScreen('popular'); setIsFocused(true); }} style={[styles.devBtn, previewScreen === 'popular' ? styles.devBtnActive : null]}>
            <Text style={styles.devBtnText}>5. Popular</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setPreviewScreen('no-results'); setIsFocused(false); }} style={[styles.devBtn, previewScreen === 'no-results' ? styles.devBtnActive : null]}>
            <Text style={styles.devBtnText}>6. No Results</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Input Header bar */}
      <View style={styles.inputHeader}>
        <View style={styles.searchBarWrapper}>
          {searchQuery || isFocused || previewScreen !== 'live' ? (
            <TouchableOpacity
              onPress={() => {
                setSearchQuery('');
                setIsFocused(false);
                setPreviewScreen('live');
              }}
              style={styles.backButton}
            >
              <ArrowLeft size={16} color="#12121280" />
            </TouchableOpacity>
          ) : (
            <SearchIcon size={16} color="#12121240" style={styles.searchIcon} />
          )}

          <TextInput
            value={searchQuery}
            onFocus={() => {
              setIsFocused(true);
            }}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => handleSearchSubmit(searchQuery)}
            placeholder="Search matching neighbors, events, updates..."
            placeholderTextColor="#12121235"
            style={[styles.searchInput, (searchQuery || isFocused || previewScreen !== 'live') ? { paddingLeft: 40 } : null]}
          />

          <View style={styles.innerActions}>
            {searchQuery ? (
              <TouchableOpacity onPress={() => { setSearchQuery(''); setIsFocused(true); }} style={styles.clearBtn}>
                <X size={12} color="#12121280" />
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              onPress={() => setShowFiltersDrawer(true)}
              style={[
                styles.filterBtn,
                activeFiltersCount > 0 ? styles.filterBtnActive : null,
              ]}
            >
              <Filter size={12} color={activeFiltersCount > 0 ? '#FDFCFB' : '#12121280'} />
              {activeFiltersCount > 0 ? (
                <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
              ) : null}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Scrollable Container */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* State 1: Search Home */}
        {(previewScreen === 'home' || (!searchQuery && !isFocused)) && previewScreen !== 'recent' && previewScreen !== 'popular' && (
          <View style={styles.homeScreen}>
            <View style={styles.banner}>
              <Text style={styles.bannerMeta}>UNIVERSAL DIRECTORY</Text>
              <Text style={styles.bannerTitle}>Search anything inside {user.location || 'Crescent Creek'}</Text>
              <Text style={styles.bannerDesc}>Locate friendly neighbors, lost and found pet alerts, block events, plumber recommendations, and general news immediately.</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Browse Channel Categories</Text>
              <View style={styles.categoriesGrid}>
                <TouchableOpacity onPress={() => handleSearchSubmit('🐾 Pets')} style={styles.categoryCard}>
                  <Text style={styles.cardEmoji}>🐾</Text>
                  <Text style={styles.cardLabel}>Pets</Text>
                  <Text style={styles.cardDesc}>Lost & found cat updates or pup tags</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleSearchSubmit('🍔 Events')} style={styles.categoryCard}>
                  <Text style={styles.cardEmoji}>🍔</Text>
                  <Text style={styles.cardLabel}>Events</Text>
                  <Text style={styles.cardDesc}>Block party social RSVPs & park meets</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleSearchSubmit('🛠️ Recommendations')} style={[styles.categoryCard, styles.wideCard]}>
                  <View style={styles.wideCardContent}>
                    <Text style={styles.cardEmoji}>🛠️</Text>
                    <View style={styles.wideCardText}>
                      <Text style={styles.cardLabel}>Recommendations</Text>
                      <Text style={styles.cardDesc}>Verified plumbers, local mechanics, reliable builders</Text>
                    </View>
                  </View>
                  <ChevronRight size={14} color="#12121240" />
                </TouchableOpacity>
              </View>
            </View>

            {/* highlights */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Discover Highlights</Text>
                <Text style={styles.sectionSubtitle}>Creek News</Text>
              </View>
              <View style={styles.highlightCard}>
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=600&h=300' }}
                  style={styles.highlightImg}
                />
                <View style={styles.highlightContent}>
                  <Text style={styles.highlightTitle}>Blueprint of the Community Garden</Text>
                  <Text style={styles.highlightDesc}>Over 45 residents gathered at the central pavilion to organize vertical organic planters.</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* State 4: Recent searches */}
        {(previewScreen === 'recent' || (isFocused && recentSearches.length > 0)) && previewScreen !== 'popular' && (
          <View style={styles.recentScreen}>
            <View style={styles.recentHeader}>
              <View>
                <Text style={styles.recentTitle}>Recent Search History</Text>
                <Text style={styles.recentMeta}>SCREEN 4 OF 6</Text>
              </View>
              {recentSearches.length > 0 ? (
                <TouchableOpacity onPress={handleClearAllRecent}>
                  <Text style={styles.clearAllText}>Clear History</Text>
                </TouchableOpacity>
              ) : null}
            </View>

            {recentSearches.length === 0 ? (
              <View style={styles.emptyRecent}>
                <Text style={styles.emptyRecentText}>No recent searches in local cache</Text>
              </View>
            ) : (
              <View style={styles.recentList}>
                {recentSearches.map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => handleSearchSubmit(item.term)}
                    style={styles.recentItem}
                  >
                    <View style={styles.recentItemLeft}>
                      <Clock size={12} color="#4A5D4E" />
                      <Text style={styles.recentTerm}>{item.term}</Text>
                    </View>
                    <View style={styles.recentItemRight}>
                      <Text style={styles.recentTime}>{item.time}</Text>
                      <TouchableOpacity onPress={() => handleRemoveRecent(item.term)} style={styles.removeBtn}>
                        <X size={12} color="#12121240" />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}

        {/* State 5: Popular/Trending searches */}
        {(previewScreen === 'popular' || (isFocused && POPULAR_SEARCHES.length > 0)) && previewScreen !== 'recent' && (
          <View style={styles.recentScreen}>
            <View style={styles.recentHeader}>
              <View>
                <Text style={styles.recentTitle}>Neighborhood Trending & Popular</Text>
                <Text style={styles.recentMeta}>SCREEN 5 OF 6 • ACTIVE QUERIES THIS WEEK</Text>
              </View>
            </View>

            <View style={styles.popularList}>
              {POPULAR_SEARCHES.map((pop, idx) => (
                <TouchableOpacity
                  key={idx}
                  onPress={() => handleSearchSubmit(pop.term)}
                  style={styles.popularItem}
                >
                  <View style={styles.popularLeft}>
                    <Text style={styles.popularIndex}>#{idx + 1}</Text>
                    <View>
                      <View style={styles.popularTermRow}>
                        <TrendingUp size={11} color="#E2A980" />
                        <Text style={styles.popularTerm}>{pop.term}</Text>
                      </View>
                      <Text style={styles.popularCategory}>{pop.category.toUpperCase()}</Text>
                    </View>
                  </View>
                  <View style={styles.popularRight}>
                    <View style={styles.countBadge}>
                      <Text style={styles.countBadgeText}>{pop.count} searches</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* State 2: Results List */}
        {(previewScreen === 'results' || (searchQuery && searchResults.length > 0)) && previewScreen !== 'home' && previewScreen !== 'no-results' && previewScreen !== 'recent' && previewScreen !== 'popular' && (
          <View style={styles.resultsScreen}>
            <View style={styles.resultsHeader}>
              <View>
                <Text style={styles.resultsTitle}>Showing matches for "{searchQuery || 'Simulated Results'}"</Text>
                <Text style={styles.resultsMeta}>
                  SCREEN 2 OF 6 • {searchResults.length} RESULTS FOUND
                </Text>
              </View>
            </View>

            <View style={styles.resultsList}>
              {searchResults.map((post) => (
                <TouchableOpacity
                  key={post.id}
                  onPress={() => onSelectPost?.(post)}
                  style={styles.postCard}
                >
                  <View style={styles.postHeader}>
                    <View style={styles.authorRow}>
                      <Image source={{ uri: post.avatar }} style={styles.avatar} />
                      <View>
                        <Text style={styles.authorName}>{post.author}</Text>
                        <Text style={styles.authorMeta}>@{post.username} • {post.time}</Text>
                      </View>
                    </View>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryText}>{post.category.toUpperCase()}</Text>
                    </View>
                  </View>
                  <Text style={styles.postContent}>{post.content}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* State 6: No results */}
        {(previewScreen === 'no-results' || (searchQuery && searchResults.length === 0)) && previewScreen !== 'home' && previewScreen !== 'recent' && previewScreen !== 'popular' && (
          <View style={styles.noResultsScreen}>
            <View style={styles.alertIconBg}>
              <X size={24} color="#DC2626" />
            </View>
            <Text style={styles.noResultsTitle}>No results found</Text>
            <Text style={styles.noResultsDesc}>
              We couldn't find any matches matching "{searchQuery}". Try searching general keywords like "cat", "plumber", or "meeting".
            </Text>
          </View>
        )}
      </ScrollView>

      {/* State 3: Filter Panel modal */}
      <Modal
        visible={showFiltersDrawer}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowFiltersDrawer(false)}
      >
        <View style={styles.drawerOverlay}>
          <View style={styles.drawerCard}>
            <View style={styles.drawerHeader}>
              <View>
                <Text style={styles.drawerTitle}>Search Filters</Text>
                <Text style={styles.drawerMeta}>MODULE 3: SCREEN 3 OF 6</Text>
              </View>
              <TouchableOpacity onPress={() => setShowFiltersDrawer(false)} style={styles.closeDrawerBtn}>
                <X size={16} color="#121212" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.drawerBody}>
              {/* Category */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Community Channels</Text>
                <View style={styles.pillsGrid}>
                  {['All', '🏡 General', '🐾 Pets', '🛠️ Recommendations', '🍔 Events'].map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setFilterCategory(cat)}
                      style={[
                        styles.pill,
                        filterCategory === cat ? styles.pillActive : null,
                      ]}
                    >
                      <Text style={[styles.pillText, filterCategory === cat ? styles.pillTextActive : null]}>
                        {cat.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Sort Order */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Sort Results By</Text>
                <View style={styles.pillsGrid}>
                  {[
                    { id: 'relevance', label: '🎯 Relevance' },
                    { id: 'newest', label: '🕒 Date Posted' },
                    { id: 'likes', label: '❤️ Most Liked' },
                    { id: 'comments', label: '💬 Active Chat' },
                  ].map((sort) => (
                    <TouchableOpacity
                      key={sort.id}
                      onPress={() => setFilterSort(sort.id)}
                      style={[
                        styles.pill,
                        filterSort === sort.id ? styles.pillActive : null,
                      ]}
                    >
                      <Text style={[styles.pillText, filterSort === sort.id ? styles.pillTextActive : null]}>
                        {sort.label.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Distance Slider */}
              <View style={styles.filterSection}>
                <View style={styles.sliderLabelRow}>
                  <Text style={styles.filterLabel}>Neighborhood Radius Range</Text>
                  <Text style={styles.sliderValue}>{filterDistance.toFixed(1)} km</Text>
                </View>
                {/* Standard native slider placeholder */}
                <View style={styles.sliderPlaceholder}>
                  <Text style={styles.sliderHint}>Slide to adjust range radius (0.5km - 5.0km)</Text>
                  <View style={styles.sliderLimitsRow}>
                    <Text style={styles.limitText}>Near me (0.5km)</Text>
                    <Text style={styles.limitText}>All (5.0km)</Text>
                  </View>
                </View>
              </View>

              {/* Time Range */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Filter by Time Range</Text>
                <View style={styles.pillsGrid}>
                  {[
                    { id: 'any', label: 'Any time' },
                    { id: 'today', label: 'Today' },
                    { id: 'week', label: 'This Week' },
                    { id: 'month', label: 'This Month' },
                  ].map((d) => (
                    <TouchableOpacity
                      key={d.id}
                      onPress={() => setFilterDate(d.id)}
                      style={[
                        styles.pill,
                        filterDate === d.id ? styles.pillActive : null,
                      ]}
                    >
                      <Text style={[styles.pillText, filterDate === d.id ? styles.pillTextActive : null]}>
                        {d.label.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </ScrollView>

            <View style={styles.drawerFooter}>
              <TouchableOpacity onPress={handleResetFilters} style={styles.resetDrawerBtn}>
                <Text style={styles.resetDrawerBtnText}>Clear All</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowFiltersDrawer(false)} style={styles.applyDrawerBtn}>
                <Text style={styles.applyDrawerBtnText}>Apply Filters ({activeFiltersCount})</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  devControls: {
    backgroundColor: '#121212',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#121212',
  },
  devHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  devTitle: {
    color: '#E2A980',
    fontSize: 9,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  devBadge: {
    color: '#FDFCFB80',
    fontSize: 8,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  devButtonsScroll: {
    flexDirection: 'row',
  },
  devBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#FDFCFB25',
    marginRight: 6,
  },
  devBtnActive: {
    backgroundColor: '#E2A980',
    borderColor: '#E2A980',
  },
  devBtnText: {
    color: '#FDFCFB',
    fontSize: 8.5,
    fontWeight: 'bold',
  },
  inputHeader: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  searchBarWrapper: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },
  backButton: {
    position: 'absolute',
    left: 8,
    zIndex: 2,
    padding: 4,
  },
  searchInput: {
    flex: 1,
    height: 40,
    backgroundColor: '#12121205',
    borderWidth: 1,
    borderColor: '#12121215',
    paddingLeft: 36,
    paddingRight: 80,
    fontSize: 12,
    color: '#121212',
  },
  innerActions: {
    position: 'absolute',
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  clearBtn: {
    padding: 4,
  },
  filterBtn: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  filterBtnActive: {
    backgroundColor: '#4A5D4E',
    borderColor: '#4A5D4E',
  },
  filterBadgeText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#FDFCFB',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  homeScreen: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  banner: {
    backgroundColor: '#4A5D4E08',
    borderWidth: 1,
    borderColor: '#4A5D4E12',
    padding: 16,
    marginBottom: 20,
  },
  bannerMeta: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 2,
  },
  bannerTitle: {
    fontSize: 13,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 4,
  },
  bannerDesc: {
    fontSize: 10,
    color: '#121212CC',
    lineHeight: 15,
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 9,
    color: '#12121250',
    fontWeight: 'bold',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryCard: {
    width: (width - 48) / 2,
    backgroundColor: '#12121203',
    borderWidth: 1,
    borderColor: '#12121210',
    padding: 12,
  },
  wideCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wideCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  wideCardText: {
    flex: 1,
  },
  cardEmoji: {
    fontSize: 18,
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#121212',
  },
  cardDesc: {
    fontSize: 8.5,
    color: '#12121250',
    marginTop: 2,
    lineHeight: 12,
  },
  highlightCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    backgroundColor: '#FDFCFB',
  },
  highlightImg: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  highlightContent: {
    padding: 14,
  },
  highlightTitle: {
    fontSize: 13,
    fontFamily: 'Georgia',
    color: '#121212',
  },
  highlightDesc: {
    fontSize: 10,
    color: '#12121260',
    marginTop: 4,
    lineHeight: 14,
  },
  recentScreen: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  recentTitle: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#12121280',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  recentMeta: {
    fontSize: 8,
    color: '#4A5D4E',
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 2,
  },
  clearAllText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#DC2626',
    letterSpacing: 1,
  },
  emptyRecent: {
    borderWidth: 1,
    borderColor: '#12121210',
    padding: 20,
    alignItems: 'center',
  },
  emptyRecentText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#12121240',
    letterSpacing: 1,
  },
  recentList: {
    borderWidth: 1,
    borderColor: '#12121208',
    backgroundColor: '#FDFCFB',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#12121205',
  },
  recentItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  recentTerm: {
    fontSize: 11,
    fontWeight: '600',
    color: '#121212',
  },
  recentItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  recentTime: {
    fontSize: 8,
    color: '#12121240',
    fontWeight: 'bold',
  },
  removeBtn: {
    padding: 2,
  },
  popularList: {
    gap: 8,
  },
  popularItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderWidth: 1,
    borderColor: '#12121210',
    backgroundColor: '#12121202',
  },
  popularLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  popularIndex: {
    fontSize: 12,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    color: '#4A5D4E80',
  },
  popularTermRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  popularTerm: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#121212',
  },
  popularCategory: {
    fontSize: 8,
    color: '#12121240',
    fontWeight: 'bold',
    marginTop: 2,
  },
  countBadge: {
    backgroundColor: '#4A5D4E12',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  countBadgeText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
  },
  resultsScreen: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  resultsHeader: {
    borderBottomWidth: 1,
    borderBottomColor: '#12121210',
    paddingBottom: 8,
    marginBottom: 12,
  },
  resultsTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#121212B0',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  resultsMeta: {
    fontSize: 8,
    color: '#4A5D4E',
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 2,
  },
  resultsList: {
    gap: 12,
  },
  postCard: {
    backgroundColor: '#FDFCFB',
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 30,
    height: 30,
  },
  authorName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#121212',
  },
  authorMeta: {
    fontSize: 8,
    color: '#12121240',
    marginTop: 2.5,
  },
  categoryBadge: {
    backgroundColor: '#12121208',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  categoryText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 0.5,
  },
  postContent: {
    fontSize: 11.5,
    color: '#121212CC',
    lineHeight: 16,
    marginTop: 10,
    fontWeight: '500',
  },
  noResultsScreen: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 24,
  },
  alertIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  noResultsTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#121212',
    marginBottom: 4,
  },
  noResultsDesc: {
    fontSize: 10,
    color: '#12121260',
    textAlign: 'center',
    lineHeight: 15,
    maxWidth: 240,
  },
  drawerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 18, 18, 0.65)',
    justifyContent: 'flex-end',
  },
  drawerCard: {
    backgroundColor: '#FDFCFB',
    borderTopWidth: 1,
    borderTopColor: '#121212',
    padding: 24,
    maxHeight: '85%',
  },
  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#12121210',
    paddingBottom: 12,
    marginBottom: 16,
  },
  drawerTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#121212',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  drawerMeta: {
    fontSize: 8,
    color: '#12121240',
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 2,
  },
  closeDrawerBtn: {
    padding: 4,
    borderWidth: 1,
    borderColor: '#12121215',
  },
  drawerBody: {
    marginBottom: 16,
  },
  filterSection: {
    marginBottom: 18,
  },
  filterLabel: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  pillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#12121203',
    borderWidth: 1,
    borderColor: '#12121210',
  },
  pillActive: {
    backgroundColor: '#121212',
    borderColor: '#121212',
  },
  pillText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#12121280',
  },
  pillTextActive: {
    color: '#FDFCFB',
  },
  sliderLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  sliderValue: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#121212',
  },
  sliderPlaceholder: {
    backgroundColor: '#12121203',
    borderWidth: 1,
    borderColor: '#12121208',
    padding: 12,
  },
  sliderHint: {
    fontSize: 9,
    color: '#12121260',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  sliderLimitsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  limitText: {
    fontSize: 8,
    color: '#12121240',
    fontWeight: 'bold',
  },
  drawerFooter: {
    flexDirection: 'row',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#12121210',
    paddingTop: 16,
  },
  resetDrawerBtn: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#12121220',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetDrawerBtnText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#12121260',
    letterSpacing: 1,
  },
  applyDrawerBtn: {
    flex: 2,
    height: 48,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyDrawerBtnText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#FDFCFB',
    letterSpacing: 1,
  },
});
