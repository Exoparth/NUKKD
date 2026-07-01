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
  Linking,
  Dimensions
} from 'react-native';
import { 
  ChevronLeft, 
  Heart, 
  MessageSquare, 
  Share2, 
  Star, 
  MapPin, 
  Phone, 
  Navigation, 
  Plus, 
  Check, 
  Sparkles, 
  Camera,
  Image as ImageIcon
} from 'lucide-react-native';
import { COMMUNITY_POSTS, LOCAL_BUSINESSES } from '../data';

const { width } = Dimensions.get('window');

export const CommunityFlow = ({
  currentScreen,
  selectedBusiness,
  onScreenChange,
  onBack,
  onSelectBusiness,
  userData,
  setUserData
}) => {
  const [activeForumTab, setActiveForumTab] = useState('All');
  const [postText, setPostText] = useState('');
  const [postCategory, setPostCategory] = useState('Safety & Security');
  const [postsList, setPostsList] = useState(COMMUNITY_POSTS);
  const [bizCategory, setBizCategory] = useState('All');

  const handleLikePost = (postId) => {
    setPostsList(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  const handleCreatePost = () => {
    if (postText.trim() === '') return;
    
    const newPost = {
      id: `post-${Date.now()}`,
      author: {
        name: userData.fullName || 'Chandra',
        handle: 'chandra_singh',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
      },
      content: postText,
      likes: 1,
      commentsCount: 0,
      timeAgo: 'Just Now',
      category: postCategory
    };

    setPostsList([newPost, ...postsList]);
    setPostText('');
    Alert.alert('Post Shared', 'Post shared in the NUKKD Community feed!');
    onScreenChange('community');
  };

  const forumCategories = ['All', 'Safety & Security', 'Deals & Offers', 'Local Buzz', 'Buy/Sell', 'Events'];
  const businessCategories = ['All', 'Sweet Shop', 'Grocery', 'Salon & Spa', 'Hardware', 'Gym'];

  const biz = selectedBusiness || LOCAL_BUSINESSES[0];

  return (
    <View style={styles.mainContainer}>
      
      {/* 1. COMMUNITY FORUM FEED */}
      {currentScreen === 'community' && (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={onBack} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Neighborhood Forum</Text>
            </View>
            
            <TouchableOpacity
              id="btn-nav-create-post"
              onPress={() => onScreenChange('create_post')}
              style={styles.postNavBtn}
            >
              <Plus size={14} color="#2563EB" />
              <Text style={styles.postNavBtnText}>Post</Text>
            </TouchableOpacity>
          </View>

          {/* Forum category filter */}
          <View style={styles.catScrollBox}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {forumCategories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setActiveForumTab(cat)}
                  style={[
                    styles.catScrollBtn,
                    activeForumTab === cat ? styles.catScrollBtnActive : null
                  ]}
                >
                  <Text style={[styles.catScrollText, activeForumTab === cat ? styles.catScrollTextActive : null]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Posts List */}
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.welcomeBanner}>
              <Text style={styles.welcomeBannerEmoji}>📢</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.welcomeBannerTitle}>Welcome to Noida West Forum</Text>
                <Text style={styles.welcomeBannerDesc}>Keep it friendly, verified neighbors only. Report safety hazards or lost/found items instantly.</Text>
              </View>
            </View>

            <View style={{ gap: 12 }}>
              {postsList
                .filter(p => activeForumTab === 'All' || p.category === activeForumTab)
                .map((post) => (
                  <View key={post.id} style={styles.postCard}>
                    {/* Author row */}
                    <View style={styles.postAuthorRow}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Image source={{ uri: post.author.avatar }} style={styles.postAvatar} />
                        <View>
                          <Text style={styles.postAuthorName}>{post.author.name}</Text>
                          <Text style={styles.postAuthorHandle}>@{post.author.handle} • {post.timeAgo}</Text>
                        </View>
                      </View>
                      <View style={styles.postCatBadge}>
                        <Text style={styles.postCatBadgeText}>{post.category}</Text>
                      </View>
                    </View>

                    {/* Content text */}
                    <Text style={styles.postContentText}>{post.content}</Text>

                    {/* Image attachment */}
                    {post.image && (
                      <View style={styles.postImgBox}>
                        <Image source={{ uri: post.image }} style={styles.postImg} />
                      </View>
                    )}

                    {/* Footer */}
                    <View style={styles.postFooterRow}>
                      <TouchableOpacity onPress={() => handleLikePost(post.id)} style={styles.postFooterBtn}>
                        <Heart size={14} color="#EF4444" fill="#EF4444" style={{ marginRight: 4 }} />
                        <Text style={styles.postFooterBtnText}>{post.likes}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.postFooterBtn}>
                        <MessageSquare size={14} color="#2563EB" style={{ marginRight: 4 }} />
                        <Text style={styles.postFooterBtnText}>{post.commentsCount} Comments</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => Alert.alert('Share', 'Link copied to share with your group')} style={[styles.postFooterBtn, { marginLeft: 'auto' }]}>
                        <Share2 size={14} color="#4B5563" />
                        <Text style={styles.postFooterBtnText}>Share</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
            </View>
          </ScrollView>
        </View>
      )}

      {/* 2. CREATE COMMUNITY POST */}
      {currentScreen === 'create_post' && (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => onScreenChange('community')} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Compose Update</Text>
            <TouchableOpacity
              id="btn-publish-post"
              onPress={handleCreatePost}
              disabled={postText.trim() === ''}
              style={[
                styles.publishBtn,
                postText.trim() !== '' ? styles.publishBtnActive : null
              ]}
            >
              <Text style={styles.publishBtnText}>Publish</Text>
            </TouchableOpacity>
          </View>

          {/* Body Form */}
          <View style={{ flex: 1, padding: 16 }}>
            <Text style={styles.sectionHeading}>Select Forum Board</Text>
            <View style={{ marginVertical: 8 }}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {['Safety & Security', 'Deals & Offers', 'Local Buzz', 'Events'].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setPostCategory(cat)}
                    style={[
                      styles.boardBtn,
                      postCategory === cat ? styles.boardBtnActive : null
                    ]}
                  >
                    <Text style={[styles.boardBtnText, postCategory === cat ? styles.boardBtnTextActive : null]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.composerBox}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80' }} style={styles.composerAvatar} />
              <TextInput
                id="textarea-post"
                multiline
                value={postText}
                onChangeText={setPostText}
                placeholder="What is happening in your neighborhood, Chandra? Share photos, alerts, or queries..."
                placeholderTextColor="#9CA3AF"
                style={styles.composerInput}
              />
            </View>

            {/* Attachments bar */}
            <View style={styles.attachmentsRow}>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <TouchableOpacity onPress={() => Alert.alert('Camera', 'Simulating Camera capture!')} style={styles.attachBtn}>
                  <Camera size={20} color="#6B7280" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => Alert.alert('Gallery', 'Select photos from gallery!')} style={styles.attachBtn}>
                  <ImageIcon size={20} color="#6B7280" />
                </TouchableOpacity>
              </View>
              <View style={styles.locationTag}>
                <MapPin size={12} color="#2563EB" />
                <Text style={styles.locationTagText}>Noida West</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* 3. LOCAL BUSINESSES DIRECTORY */}
      {currentScreen === 'businesses' && (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={onBack} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Local Shops Spotlight</Text>
            </View>
            <View style={[styles.badgeLabel, { backgroundColor: '#FFEDD5' }]}>
              <Text style={[styles.badgeLabelText, { color: '#EA580C' }]}>Businesses</Text>
            </View>
          </View>

          {/* Categories filter */}
          <View style={styles.catScrollBox}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {businessCategories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setBizCategory(cat)}
                  style={[
                    styles.catScrollBtn,
                    bizCategory === cat ? [styles.catScrollBtnActive, { backgroundColor: '#F97316', borderColor: '#F97316' }] : null
                  ]}
                >
                  <Text style={[styles.catScrollText, bizCategory === cat ? styles.catScrollTextActive : null]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Businesses List */}
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={{ gap: 16 }}>
              {LOCAL_BUSINESSES
                .filter(b => bizCategory === 'All' || b.category === bizCategory)
                .map((business) => (
                  <TouchableOpacity
                    key={business.id}
                    onPress={() => {
                      onSelectBusiness(business);
                      onScreenChange('business_details');
                    }}
                    style={styles.bizCard}
                  >
                    <View style={styles.bizCardTop}>
                      <Image source={{ uri: business.banner }} style={styles.bizCardBanner} />
                      <View style={styles.bizCardStatus}><Text style={styles.bizCardStatusText}>{business.openStatus}</Text></View>
                    </View>

                    <View style={styles.bizCardBody}>
                      <View style={styles.bizCardHeaderRow}>
                        <Text style={styles.bizCardName}>{business.name}</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                          <Star size={12} color="#FBBF24" fill="#FBBF24" />
                          <Text style={styles.bizCardRatingText}>{business.rating}</Text>
                        </View>
                      </View>
                      <Text style={styles.bizCardAddress}>{business.address}</Text>
                      <Text style={styles.bizCardMeta}>{business.distance} • {business.timing}</Text>

                      <View style={styles.bizCardActionsRow}>
                        <TouchableOpacity onPress={() => Linking.openURL(`tel:${business.phone}`)} style={styles.bizCardCallBtn}>
                          <Phone size={14} color="#EA580C" />
                          <Text style={styles.bizCardCallBtnText}>Call</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => Alert.alert('Directions', 'Routing store directions via GPS...')} style={styles.bizCardDirectionsBtn}>
                          <Navigation size={14} color="#4B5563" />
                          <Text style={styles.bizCardDirectionsBtnText}>Directions</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
            </View>
          </ScrollView>
        </View>
      )}

      {/* 4. BUSINESS DETAILS VIEW */}
      {currentScreen === 'business_details' && (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => onScreenChange('businesses')} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Store Profile</Text>
            <View style={styles.openStatusTag}><Text style={styles.openStatusTagText}>{biz.openStatus}</Text></View>
          </View>

          {/* Details body */}
          <ScrollView contentContainerStyle={styles.detailsScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.bigImgContainer}>
              <Image source={{ uri: biz.banner }} style={styles.bigImg} />
              <View style={styles.headlineCoverBox}>
                <Text style={styles.storeHeadlineTitle}>{biz.name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 4 }}>
                  <MapPin size={12} color="#E5E7EB" />
                  <Text style={styles.storeHeadlineAddress}>{biz.address}</Text>
                </View>
              </View>
            </View>

            {/* Stats row */}
            <View style={styles.statsPanel}>
              <View style={styles.statCol}>
                <Text style={styles.statColLabel}>Rating</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 }}>
                  <Star size={12} color="#D97706" fill="#D97706" />
                  <Text style={styles.statColValOrange}>{biz.rating}</Text>
                </View>
              </View>
              <View style={[styles.statCol, { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#F3F4F6' }]}>
                <Text style={styles.statColLabel}>Open Timings</Text>
                <Text style={styles.statColValText}>{biz.timing}</Text>
              </View>
              <View style={styles.statCol}>
                <Text style={styles.statColLabel}>Distance</Text>
                <Text style={styles.statColValText}>{biz.distance}</Text>
              </View>
            </View>

            {/* Special Promo */}
            <View style={styles.promoOfferBox}>
              <View style={styles.promoOfferLeft}>
                <View style={styles.dealBadge}><Text style={styles.dealBadgeText}>Weekly Deal</Text></View>
                <Text style={styles.dealTitle}>Get flat 15% discount on all offline invoices today!</Text>
              </View>
              <Text style={styles.dealEmoji}>🍩</Text>
            </View>

            {/* Catalogue photos grid */}
            <View style={styles.sectionMargin}>
              <Text style={styles.sectionHeading}>Store Catalogue / Photos</Text>
              <View style={styles.galleryGrid}>
                {biz.photos.map((photo, i) => (
                  <View key={i} style={styles.galleryImgBox}>
                    <Image source={{ uri: photo }} style={styles.galleryImg} />
                  </View>
                ))}
              </View>
            </View>

            {/* About text */}
            <View style={styles.sectionMargin}>
              <Text style={styles.sectionHeading}>About Store</Text>
              <View style={styles.cardDetailsBox}>
                <Text style={styles.bodyDetailsText}>
                  Traditional local business trusted by Noida West sectors for high-quality items, fresh catering services, and neighborhood hospitality.
                </Text>
              </View>
            </View>
          </ScrollView>

          {/* Sticky footer buttons */}
          <View style={styles.stickyProfileFooter}>
            <TouchableOpacity onPress={() => Linking.openURL(`tel:${biz.phone}`)} style={[styles.footerChatBtn, { backgroundColor: '#FFF7ED', borderColor: '#FED7AA' }]}>
              <Phone size={16} color="#EA580C" />
              <Text style={[styles.footerChatBtnText, { color: '#EA580C' }]}>Call Store</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => Alert.alert('Directions', `Directions map routing to ${biz.name}`)}
              style={styles.footerBookBtn}
            >
              <Navigation size={16} color="#FFFFFF" />
              <Text style={styles.footerBookBtnText}>Get Directions</Text>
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
    paddingBottom: 110,
  },
  header: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  postNavBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 3,
  },
  postNavBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  catScrollBox: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  catScrollBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    marginRight: 8,
  },
  catScrollBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  catScrollText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  catScrollTextActive: {
    color: '#FFFFFF',
  },
  welcomeBanner: {
    backgroundColor: '#1E3A8A',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  welcomeBannerEmoji: {
    fontSize: 32,
    marginRight: 10,
  },
  welcomeBannerTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'left',
  },
  welcomeBannerDesc: {
    fontSize: 9,
    color: '#DBEAFE',
    marginTop: 2,
    lineHeight: 13,
    textAlign: 'left',
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    alignItems: 'flex-start',
  },
  postAuthorRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  postAuthorName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'left',
  },
  postAuthorHandle: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    marginTop: 1,
  },
  postCatBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  postCatBadgeText: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  postContentText: {
    fontSize: 12,
    color: '#374151',
    lineHeight: 18,
    marginVertical: 10,
    textAlign: 'left',
  },
  postImgBox: {
    width: '100%',
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 10,
  },
  postImg: {
    width: '100%',
    height: '100%',
  },
  postFooterRow: {
    flexDirection: 'row',
    width: '100%',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    alignItems: 'center',
  },
  postFooterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  postFooterBtnText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  publishBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
  },
  publishBtnActive: {
    backgroundColor: '#2563EB',
  },
  publishBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '950',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginTop: 16,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  boardBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    marginRight: 6,
  },
  boardBtnActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#2563EB',
  },
  boardBtnText: {
    fontSize: 11,
    color: '#4B5563',
    fontWeight: 'bold',
  },
  boardBtnTextActive: {
    color: '#2563EB',
  },
  composerBox: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  composerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  composerInput: {
    flex: 1,
    fontSize: 13,
    color: '#111827',
    minHeight: 120,
    textAlignVertical: 'top',
  },
  attachmentsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    marginTop: 12,
  },
  attachBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 3,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  locationTagText: {
    fontSize: 10,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  badgeLabel: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeLabelText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  bizCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    overflow: 'hidden',
  },
  bizCardTop: {
    height: 120,
    position: 'relative',
  },
  bizCardBanner: {
    width: '100%',
    height: '100%',
  },
  bizCardStatus: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  bizCardStatusText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  bizCardBody: {
    padding: 14,
    alignItems: 'flex-start',
  },
  bizCardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  bizCardName: {
    fontSize: 13,
    fontWeight: '950',
    color: '#111827',
  },
  bizCardRatingText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#D97706',
  },
  bizCardAddress: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 3,
    textAlign: 'left',
  },
  bizCardMeta: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    marginTop: 2,
    textTransform: 'uppercase',
  },
  bizCardActionsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    marginTop: 12,
  },
  bizCardCallBtn: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  bizCardCallBtnText: {
    fontSize: 11,
    color: '#EA580C',
    fontWeight: 'bold',
  },
  bizCardDirectionsBtn: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  bizCardDirectionsBtnText: {
    fontSize: 11,
    color: '#4B5563',
    fontWeight: 'bold',
  },
  openStatusTag: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  openStatusTagText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#10B981',
    textTransform: 'uppercase',
  },
  detailsScroll: {
    paddingBottom: 110,
  },
  bigImgContainer: {
    height: 200,
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },
  bigImg: {
    width: '100%',
    height: '100%',
  },
  headlineCoverBox: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 16,
    alignItems: 'flex-start',
  },
  storeHeadlineTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  storeHeadlineAddress: {
    fontSize: 10,
    color: '#E5E7EB',
  },
  statsPanel: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 14,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statColLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statColValOrange: {
    fontSize: 12,
    fontWeight: '900',
    color: '#D97706',
  },
  statColValText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 2,
  },
  promoOfferBox: {
    backgroundColor: '#EA580C',
    borderRadius: 24,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  promoOfferLeft: {
    flex: 1,
    alignItems: 'flex-start',
  },
  dealBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  dealBadgeText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  dealTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 6,
    textAlign: 'left',
    marginRight: 6,
  },
  dealEmoji: {
    fontSize: 28,
  },
  sectionMargin: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  galleryImgBox: {
    width: '48%',
    height: 100,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  galleryImg: {
    width: '100%',
    height: '100%',
  },
  cardDetailsBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 14,
    width: '100%',
  },
  bodyDetailsText: {
    fontSize: 12,
    color: '#4B5563',
    lineHeight: 18,
    textAlign: 'left',
  },
  stickyProfileFooter: {
    position: 'absolute',
    bottom: 0,
    insetX: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
    flexDirection: 'row',
    gap: 8,
  },
  footerChatBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  footerChatBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  footerBookBtn: {
    flex: 1.2,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  footerBookBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  }
});
