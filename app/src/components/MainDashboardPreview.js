import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
  SafeAreaView,
  Dimensions,
  Modal,
} from 'react-native';
import {
  MapPin,
  Heart,
  MessageCircle,
  Send,
  Sparkles,
  Check,
  Share2,
  Bookmark,
  Store,
  Wrench,
  Building2,
  Users,
  Calendar,
  CreditCard,
  Star,
  Megaphone,
  BarChart3,
  Settings,
  Search,
} from 'lucide-react-native';

// Import sub-modules
import VelocitySearch from './VelocitySearch';
import Marketplace from './Marketplace';
import LocalServices from './LocalServices';
import BusinessDirectory from './BusinessDirectory';
import Communities from './Communities';
import LocalEvents from './LocalEvents';
import LocalChat from './LocalChat';
import LocalWallet from './LocalWallet';
import LocalReviews from './LocalReviews';
import LocalMarketing from './LocalMarketing';
import LocalAnalytics from './LocalAnalytics';
import LocalTeam from './LocalTeam';
import LocalSettings from './LocalSettings';

const INITIAL_MOCK_POSTS = [
  {
    id: 'post-1',
    author: 'Sarah Jenkins',
    username: 'sarah_j',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    content: "Found a friendly tabby cat near Crescent Park! It has a red collar but no tag. Let me know if it's yours! 🐱 Let's get this little one home.",
    time: '2 hours ago',
    category: '🐾 Pets',
    likes: 8,
    comments: 3,
  },
  {
    id: 'post-2',
    author: 'Marcus Davis',
    username: 'marcus_d',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
    content: "Can anyone recommend a trustworthy local plumber? Have a minor leak in the kitchen sink. Thanks in advance! 🛠️",
    time: '4 hours ago',
    category: '🛠️ Recommendations',
    likes: 5,
    comments: 6,
  },
  {
    id: 'post-3',
    author: 'Claire Miller',
    username: 'claire_m',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
    content: "Reminder! Crescent Creek block meeting tonight at 7 PM in the local park pavilion. Bringing fresh homemade cookies, hope to see you there! 🍪",
    time: '1 day ago',
    category: '🍔 Events',
    likes: 18,
    comments: 12,
  },
];

export default function MainDashboardPreview({ user, onReset }) {
  const [posts, setPosts] = useState(INITIAL_MOCK_POSTS);
  const [newPostText, setNewPostText] = useState('');
  const [likedPosts, setLikedPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCelebration, setShowCelebration] = useState(true);

  // Tab controller state: routes dynamically
  const [activeTab, setActiveTab] = useState('discover');

  const handleCreatePost = () => {
    if (!newPostText.trim()) return;

    const userNewPost = {
      id: `user-post-${Date.now()}`,
      author: user.fullName || 'Alex Rivera',
      username: user.username || 'alex_rivera',
      avatar: user.profilePicUrl,
      content: newPostText,
      time: 'Just now',
      category: '🏡 General',
      likes: 0,
      comments: 0,
    };

    setPosts([userNewPost, ...posts]);
    setNewPostText('');
  };

  const toggleLike = (postId) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter((id) => id !== postId));
      setPosts(
        posts.map((post) =>
          post.id === postId ? { ...post, likes: post.likes - 1 } : post
        )
      );
    } else {
      setLikedPosts([...likedPosts, postId]);
      setPosts(
        posts.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + 1 } : post
        )
      );
    }
  };

  const categories = ['All', '🏡 General', '🐾 Pets', '🛠️ Recommendations', '🍔 Events'];
  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === selectedCategory || post.category.includes(selectedCategory.slice(3)));

  const savedPosts = posts.filter(post => likedPosts.includes(post.id));

  return (
    <SafeAreaView style={styles.container}>
      {/* Dynamic modules router */}
      <View style={styles.workspace}>
        {activeTab === 'discover' && (
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            {/* Header info */}
            <View style={styles.dashboardHeader}>
              <View style={styles.userRow}>
                <Image source={{ uri: user.profilePicUrl }} style={styles.userAvatar} />
                <View style={styles.userInfo}>
                  <Text style={styles.userFullName}>{user.fullName}</Text>
                  <View style={styles.locationPinRow}>
                    <MapPin size={10} color="#4A5D4E" fill="#4A5D4E" />
                    <Text style={styles.locationPinText}>
                      {(user.location || 'Local Area').toUpperCase()}
                    </Text>
                  </View>
                </View>
              </View>
              <Text style={styles.brandTitle}>nukkd</Text>
            </View>

            {/* Post compose box */}
            <View style={styles.composerCard}>
              <View style={styles.composerRow}>
                <Image source={{ uri: user.profilePicUrl }} style={styles.composerAvatar} />
                <TextInput
                  value={newPostText}
                  onChangeText={setNewPostText}
                  placeholder="Ask your neighbors or share an update..."
                  placeholderTextColor="#12121240"
                  multiline={true}
                  style={styles.composerInput}
                />
              </View>
              <View style={styles.composerFooter}>
                <View style={styles.composerPostingTo}>
                  <MapPin size={10} color="#12121280" />
                  <Text style={styles.composerPostingToText}>
                    Posting to {(user.location || 'Area').split(' ')[0]}
                  </Text>
                </View>
                <TouchableOpacity onPress={handleCreatePost} style={styles.composerButton}>
                  <Text style={styles.composerButtonText}>POST</Text>
                  <Send size={10} color="#FDFCFB" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Banners for sub-modules */}
            <View style={styles.bannersContainer}>
              {/* Module 7: Directory */}
              <TouchableOpacity
                onPress={() => setActiveTab('directory')}
                style={[styles.bannerCard, { backgroundColor: '#4A5D4E10', borderColor: '#4A5D4E30' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#4A5D4E' }]}>MODULE 7: VERIFIED PARTNERS</Text>
                  <Text style={styles.bannerTitle}>Crescent Creek Business Directory</Text>
                  <Text style={styles.bannerDesc}>View opening hours, call partners, get route directions, or post a review.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#4A5D4E20' }]}>
                  <Building2 size={16} color="#4A5D4E" />
                </View>
              </TouchableOpacity>

              {/* Module 8: Communities */}
              <TouchableOpacity
                onPress={() => setActiveTab('communities')}
                style={[styles.bannerCard, { backgroundColor: '#E2A98010', borderColor: '#E2A98030' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#E2A980' }]}>MODULE 8: SHARED INTERESTS</Text>
                  <Text style={styles.bannerTitle}>Neighbor Communities & Circles</Text>
                  <Text style={styles.bannerDesc}>Answer active regional polls, exchange seeds, track ecological reports or start discussions.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#E2A98020' }]}>
                  <Users size={16} color="#E2A980" />
                </View>
              </TouchableOpacity>

              {/* Module 9: Events */}
              <TouchableOpacity
                onPress={() => setActiveTab('events')}
                style={[styles.bannerCard, { backgroundColor: '#2C4C3810', borderColor: '#2C4C3820' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#2C4C38' }]}>MODULE 9: EVENTS & GATHERING</Text>
                  <Text style={styles.bannerTitle}>Local Events & Digital Passes</Text>
                  <Text style={styles.bannerDesc}>RSVP to urban organic farming circles, book tickets to live food carnivals, and manage offline wallet passes.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#2C4C3820' }]}>
                  <Calendar size={16} color="#2C4C38" />
                </View>
              </TouchableOpacity>

              {/* Module 10: Chat */}
              <TouchableOpacity
                onPress={() => setActiveTab('chat')}
                style={[styles.bannerCard, { backgroundColor: '#4A5D4E10', borderColor: '#4A5D4E20' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#4A5D4E' }]}>MODULE 10: NEIGHBORHOOD CHAT</Text>
                  <Text style={styles.bannerTitle}>Local Chat & Shared Files</Text>
                  <Text style={styles.bannerDesc}>Message neighboring farmers directly, share soil charts, record voice guides, or discuss in collaborative circle groups.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#4A5D4E25' }]}>
                  <MessageCircle size={16} color="#4A5D4E" />
                </View>
              </TouchableOpacity>

              {/* Module 11: Wallet */}
              <TouchableOpacity
                onPress={() => setActiveTab('wallet')}
                style={[styles.bannerCard, { backgroundColor: '#E2A98008', borderColor: '#E2A98020' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#E2A980' }]}>MODULE 11: WALLET & PAYMENTS</Text>
                  <Text style={styles.bannerTitle}>Secured Earnings & Settlements</Text>
                  <Text style={styles.bannerDesc}>Manage marketplace cashflow, withdraw earnings instantly via UPI, download compliant invoices, or verify tax statements.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#E2A98015' }]}>
                  <CreditCard size={16} color="#E2A980" />
                </View>
              </TouchableOpacity>

              {/* Module 11/12: Reviews */}
              <TouchableOpacity
                onPress={() => setActiveTab('reviews')}
                style={[styles.bannerCard, { backgroundColor: '#2C4C3808', borderColor: '#2C4C3815' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#2C4C38' }]}>MODULE 11: REVIEWS & RATINGS</Text>
                  <Text style={styles.bannerTitle}>Trust, Ratings & Feedback</Text>
                  <Text style={styles.bannerDesc}>Track average ratings, view customer feedback, reply officially to reviews, flag suspicious scores, or explore keyword analytics.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#2C4C3815' }]}>
                  <Star size={16} color="#2C4C38" />
                </View>
              </TouchableOpacity>

              {/* Module 12: Marketing */}
              <TouchableOpacity
                onPress={() => setActiveTab('marketing')}
                style={[styles.bannerCard, { backgroundColor: '#E2A98008', borderColor: '#E2A98025' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#E2A980' }]}>MODULE 12: PROMOTIONS & MARKETING</Text>
                  <Text style={styles.bannerTitle}>Promotions, Coupons & Boosts</Text>
                  <Text style={styles.bannerDesc}>Design seasonal promo vouchers, activate organic search listing boosts, broadcast geo-fenced mobile push alerts, or view detailed performance analytics.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#E2A98015' }]}>
                  <Megaphone size={16} color="#E2A980" />
                </View>
              </TouchableOpacity>

              {/* Module 13: Analytics */}
              <TouchableOpacity
                onPress={() => setActiveTab('analytics')}
                style={[styles.bannerCard, { backgroundColor: '#2C4C3808', borderColor: '#2C4C3825' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#2C4C38' }]}>MODULE 13: BUSINESS ANALYTICS</Text>
                  <Text style={styles.bannerTitle}>Turnover, Trends & Active Peaks</Text>
                  <Text style={styles.bannerDesc}>Examine sales performance ledger, map service completion rate, optimize product inventory thresholds, or download certified monthly financial summaries.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#2C4C3815' }]}>
                  <BarChart3 size={16} color="#2C4C38" />
                </View>
              </TouchableOpacity>

              {/* Module 14: Team */}
              <TouchableOpacity
                onPress={() => setActiveTab('team')}
                style={[styles.bannerCard, { backgroundColor: '#E2A98008', borderColor: '#E2A98025' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#E2A980' }]}>MODULE 14: TEAM MANAGEMENT</Text>
                  <Text style={styles.bannerTitle}>Staff Roster, Attendance & Roles</Text>
                  <Text style={styles.bannerDesc}>Onboard verified local workers, allocate role-based permission settings, monitor clock-ins, review customer-rated performance stars, and inspect activity logs.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#E2A98015' }]}>
                  <Users size={16} color="#E2A980" />
                </View>
              </TouchableOpacity>

              {/* Module 15: Settings */}
              <TouchableOpacity
                onPress={() => setActiveTab('settings')}
                style={[styles.bannerCard, { backgroundColor: '#2C4C3808', borderColor: '#2C4C3830' }]}
              >
                <View style={styles.bannerInfo}>
                  <Text style={[styles.bannerSubtitle, { color: '#2C4C38' }]}>MODULE 15: BUSINESS & SYSTEM SETTINGS</Text>
                  <Text style={styles.bannerTitle}>Logistics, KYC Credentials & Security</Text>
                  <Text style={styles.bannerDesc}>Manage delivery slots and flat rates, upload legal KYC/FSSAI certificates, adjust alert notifications, or verify account security layers.</Text>
                </View>
                <View style={[styles.bannerIconWrapper, { backgroundColor: '#2C4C3815' }]}>
                  <Settings size={16} color="#2C4C38" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Channels quick tags selector */}
            <View style={styles.categoryFiltersContainer}>
              <Text style={styles.categoryFiltersTitle}>Browse Neighborhood Channels</Text>
              <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.categoryFiltersScroll}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setSelectedCategory(cat)}
                    style={[
                      styles.categoryFilterItem,
                      selectedCategory === cat ? styles.categoryFilterItemActive : null,
                    ]}
                  >
                    <Text style={[
                      styles.categoryFilterText,
                      selectedCategory === cat ? styles.categoryFilterTextActive : null,
                    ]}>
                      {cat.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Scrollable posts feed list */}
            <View style={styles.postsList}>
              {filteredPosts.map((post) => {
                const isLiked = likedPosts.includes(post.id);
                return (
                  <View key={post.id} style={styles.postCard}>
                    <View style={styles.postHeader}>
                      <View style={styles.postAuthorInfo}>
                        <Image source={{ uri: post.avatar }} style={styles.postAvatar} />
                        <View style={styles.postAuthorText}>
                          <Text style={styles.postAuthorName}>{post.author}</Text>
                          <Text style={styles.postAuthorMeta}>
                            @{post.username} • {post.time.toUpperCase()}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.postCategoryBadge}>
                        <Text style={styles.postCategoryText}>{post.category.toUpperCase()}</Text>
                      </View>
                    </View>
                    <Text style={styles.postContent}>{post.content}</Text>
                    <View style={styles.postActions}>
                      <TouchableOpacity onPress={() => toggleLike(post.id)} style={styles.postActionBtn}>
                        <Heart size={14} color={isLiked ? '#DC2626' : '#12121280'} fill={isLiked ? '#DC2626' : 'none'} />
                        <Text style={[styles.postActionText, isLiked ? { color: '#DC2626' } : null]}>
                          {post.likes}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => alert('Demo Feature: Comments simulated')} style={styles.postActionBtn}>
                        <MessageCircle size={14} color="#12121280" />
                        <Text style={styles.postActionText}>{post.comments}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => alert('Demo Feature: Copied link')} style={styles.postActionBtn}>
                        <Share2 size={14} color="#12121280" />
                        <Text style={styles.postActionText}>SHARE</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </View>

            {/* Reset Onboarding option */}
            <TouchableOpacity onPress={onReset} style={styles.resetButton}>
              <Text style={styles.resetButtonText}>RESET ONBOARDING PROTOTYPE</Text>
            </TouchableOpacity>
          </ScrollView>
        )}

        {activeTab === 'search' && (
          <VelocitySearch
            posts={posts}
            user={user}
            onSelectPost={(post) => {
              setActiveTab('discover');
              setSelectedCategory('All');
            }}
          />
        )}

        {activeTab === 'market' && (
          <Marketplace user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'services' && (
          <LocalServices user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'saved' && (
          <ScrollView contentContainerStyle={styles.savedContainer}>
            <View style={styles.savedHeader}>
              <Text style={styles.savedTitle}>Saved Corner</Text>
              <Text style={styles.savedMeta}>BOOKMARKS</Text>
            </View>

            {savedPosts.length === 0 ? (
              <View style={styles.savedEmpty}>
                <View style={styles.bookmarkEmptyCircle}>
                  <Bookmark size={24} color="#12121240" />
                </View>
                <Text style={styles.savedEmptyTitle}>Your list is empty</Text>
                <Text style={styles.savedEmptyDesc}>
                  Tap the heart icon on any post in the community feed to save updates here.
                </Text>
                <TouchableOpacity onPress={() => setActiveTab('discover')} style={styles.browseFeedBtn}>
                  <Text style={styles.browseFeedBtnText}>BROWSE FEED</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.savedPostsList}>
                {savedPosts.map((post) => (
                  <View key={post.id} style={styles.postCard}>
                    <View style={styles.postHeader}>
                      <View style={styles.postAuthorInfo}>
                        <Image source={{ uri: post.avatar }} style={styles.postAvatar} />
                        <View style={styles.postAuthorText}>
                          <Text style={styles.postAuthorName}>{post.author}</Text>
                          <Text style={styles.postAuthorMeta}>@{post.username} • {post.time}</Text>
                        </View>
                      </View>
                    </View>
                    <Text style={styles.postContent}>{post.content}</Text>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>
        )}

        {/* Banners sub views details routing */}
        {activeTab === 'directory' && (
          <BusinessDirectory user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'communities' && (
          <Communities user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'events' && (
          <LocalEvents user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'chat' && (
          <LocalChat user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'wallet' && (
          <LocalWallet user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'reviews' && (
          <LocalReviews user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'marketing' && (
          <LocalMarketing user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'analytics' && (
          <LocalAnalytics user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'team' && (
          <LocalTeam user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}

        {activeTab === 'settings' && (
          <LocalSettings user={user} onBackToFeed={() => setActiveTab('discover')} />
        )}
      </View>

      {/* Tabs navigation bar */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          onPress={() => setActiveTab('discover')}
          style={[styles.tabItem, activeTab === 'discover' ? styles.tabItemActive : null]}
        >
          <Sparkles size={16} color={activeTab === 'discover' ? '#121212' : '#12121260'} />
          <Text style={[styles.tabLabel, activeTab === 'discover' ? styles.tabLabelActive : null]}>Discover</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('search')}
          style={[styles.tabItem, activeTab === 'search' ? styles.tabItemActive : null]}
        >
          <Search size={16} color={activeTab === 'search' ? '#121212' : '#12121260'} />
          <Text style={[styles.tabLabel, activeTab === 'search' ? styles.tabLabelActive : null]}>Search</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('market')}
          style={[styles.tabItem, activeTab === 'market' ? styles.tabItemActive : null]}
        >
          <Store size={16} color={activeTab === 'market' ? '#121212' : '#12121260'} />
          <Text style={[styles.tabLabel, activeTab === 'market' ? styles.tabLabelActive : null]}>Market</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('services')}
          style={[styles.tabItem, activeTab === 'services' ? styles.tabItemActive : null]}
        >
          <Wrench size={16} color={activeTab === 'services' ? '#121212' : '#12121260'} />
          <Text style={[styles.tabLabel, activeTab === 'services' ? styles.tabLabelActive : null]}>Services</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('saved')}
          style={[styles.tabItem, activeTab === 'saved' ? styles.tabItemActive : null]}
        >
          <Bookmark size={16} color={activeTab === 'saved' ? '#121212' : '#12121260'} />
          <Text style={[styles.tabLabel, activeTab === 'saved' ? styles.tabLabelActive : null]}>Saved</Text>
        </TouchableOpacity>
      </View>

      {/* Onboarding success welcome overlays */}
      <Modal
        visible={showCelebration}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowCelebration(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.celebrationCard}>
            <View style={styles.celebrationAvatarWrapper}>
              <View style={styles.celebrationAvatarCircle}>
                <Image source={{ uri: user.profilePicUrl }} style={styles.celebrationAvatar} />
              </View>
              <View style={styles.checkIconBadge}>
                <Check size={10} color="#FDFCFB" strokeWidth={3} />
              </View>
            </View>

            <View style={styles.celebrationTextWrapper}>
              <View style={styles.celebrationHeader}>
                <Sparkles size={12} color="#4A5D4E" fill="#4A5D4E" />
                <Text style={styles.celebrationLabel}>ONBOARDING COMPLETE</Text>
              </View>
              <Text style={styles.celebrationTitle}>
                Welcome, <Text style={styles.celebrationTitleItalic}>{(user.fullName || 'Alex').split(' ')[0]}</Text>!
              </Text>
              <Text style={styles.celebrationDesc}>
                You are now registered in the <Text style={styles.celebrationBoldText}>{user.location || 'Crescent Creek'}</Text> community directory.
              </Text>
            </View>

            <TouchableOpacity onPress={() => setShowCelebration(false)} style={styles.exploreBtn}>
              <Text style={styles.exploreBtnText}>START EXPLORING</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  workspace: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: 24,
  },
  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: '#12121220',
  },
  userInfo: {
    justifyContent: 'center',
  },
  userFullName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#121212',
  },
  locationPinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 2,
  },
  locationPinText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 0.5,
  },
  brandTitle: {
    fontSize: 15,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#121212',
  },
  composerCard: {
    marginHorizontal: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#12121210',
    padding: 14,
    backgroundColor: '#FDFCFB',
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  composerAvatar: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: '#12121215',
    marginTop: 2,
  },
  composerInput: {
    flex: 1,
    fontSize: 12,
    color: '#121212',
    height: 48,
    textAlignVertical: 'top',
  },
  composerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#12121208',
    paddingTop: 12,
    marginTop: 10,
  },
  composerPostingTo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  composerPostingToText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#12121260',
    textTransform: 'uppercase',
  },
  composerButton: {
    backgroundColor: '#121212',
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  composerButtonText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FDFCFB',
    letterSpacing: 1,
  },
  bannersContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
  bannerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderWidth: 1,
  },
  bannerInfo: {
    flex: 1,
    paddingRight: 12,
  },
  bannerSubtitle: {
    fontSize: 7.5,
    fontWeight: 'bold',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  bannerTitle: {
    fontSize: 12,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 2,
  },
  bannerDesc: {
    fontSize: 9.5,
    color: '#12121290',
    marginTop: 2,
    lineHeight: 14,
  },
  bannerIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryFiltersContainer: {
    marginTop: 20,
    paddingLeft: 20,
  },
  categoryFiltersTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  categoryFiltersScroll: {
    flexDirection: 'row',
  },
  categoryFilterItem: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#12121215',
    marginRight: 8,
  },
  categoryFilterItemActive: {
    backgroundColor: '#121212',
    borderColor: '#121212',
  },
  categoryFilterText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#12121260',
    letterSpacing: 1,
  },
  categoryFilterTextActive: {
    color: '#FDFCFB',
  },
  postsList: {
    paddingHorizontal: 20,
    marginTop: 16,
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
  postAuthorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  postAvatar: {
    width: 30,
    height: 30,
    borderWidth: 1,
    borderColor: '#12121215',
  },
  postAuthorText: {
    justifyContent: 'center',
  },
  postAuthorName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#121212',
  },
  postAuthorMeta: {
    fontSize: 8.5,
    color: '#12121250',
    marginTop: 2,
    fontWeight: '600',
  },
  postCategoryBadge: {
    backgroundColor: '#12121208',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#12121205',
  },
  postCategoryText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 0.5,
  },
  postContent: {
    fontSize: 12,
    color: '#121212CC',
    lineHeight: 18,
    marginVertical: 12,
    fontWeight: '500',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#1212120C',
    paddingTop: 10,
  },
  postActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  postActionText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#12121280',
    letterSpacing: 0.5,
  },
  resetButton: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 16,
    height: 52,
    borderWidth: 1,
    borderColor: '#DC262660',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEE2E220',
  },
  resetButtonText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#DC2626',
    letterSpacing: 1.5,
  },
  tabsContainer: {
    flexDirection: 'row',
    height: 58,
    borderTopWidth: 1,
    borderTopColor: '#1212120C',
    backgroundColor: '#FDFCFB',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
    opacity: 0.65,
  },
  tabItemActive: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#12121260',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: '#121212',
  },
  savedContainer: {
    paddingBottom: 24,
  },
  savedHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  savedTitle: {
    fontSize: 13,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#121212',
  },
  savedMeta: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
  },
  savedEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 24,
  },
  bookmarkEmptyCircle: {
    width: 48,
    height: 48,
    backgroundColor: '#12121204',
    borderWidth: 1,
    borderColor: '#12121210',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  savedEmptyTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#121212',
    marginBottom: 4,
  },
  savedEmptyDesc: {
    fontSize: 10,
    color: '#12121260',
    textAlign: 'center',
    lineHeight: 16,
    maxWidth: 240,
    marginBottom: 20,
  },
  browseFeedBtn: {
    paddingHorizontal: 16,
    height: 44,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  browseFeedBtnText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FDFCFB',
    letterSpacing: 1.5,
  },
  savedPostsList: {
    paddingHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 18, 18, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  celebrationCard: {
    backgroundColor: '#FDFCFB',
    borderWidth: 1,
    borderColor: '#121212',
    padding: 24,
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  celebrationAvatarWrapper: {
    position: 'relative',
    width: 80,
    height: 80,
    marginBottom: 20,
  },
  celebrationAvatarCircle: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: '#121212',
    overflow: 'hidden',
  },
  celebrationAvatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  checkIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#4A5D4E',
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#FDFCFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  celebrationTextWrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },
  celebrationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  celebrationLabel: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 2,
  },
  celebrationTitle: {
    fontSize: 22,
    fontFamily: 'Georgia',
    color: '#121212',
    marginTop: 8,
    textAlign: 'center',
  },
  celebrationTitleItalic: {
    fontStyle: 'italic',
  },
  celebrationDesc: {
    fontSize: 11,
    color: '#121212B0',
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 8,
    paddingHorizontal: 8,
  },
  celebrationBoldText: {
    fontWeight: 'bold',
    color: '#121212',
  },
  exploreBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#121212',
  },
  exploreBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FDFCFB',
    letterSpacing: 2,
  },
});
