import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Image, 
  Dimensions, 
  Alert 
} from 'react-native';
import { 
  Search, 
  Mic, 
  Scan, 
  MapPin, 
  Bell, 
  MessageSquare, 
  ChevronRight, 
  ChevronLeft,
  Star, 
  Heart, 
  Sparkles, 
  Plus, 
  Briefcase, 
  ShoppingBag, 
  Users, 
  User,
  Coins, 
  Ticket, 
  Phone,
  Navigation,
  Gift,
  Volume2,
  Zap,
  Droplet,
  Hammer,
  Wind,
  Scissors,
  Grid,
  Wrench,
  Clock,
  Calendar
} from 'lucide-react-native';
import { 
  SERVICE_EXPERTS, 
  MARKETPLACE_PRODUCTS, 
  LOCAL_BUSINESSES, 
  COMMUNITY_POSTS, 
  LOCAL_EVENTS,
  HOME_SERVICES_CATALOG 
} from '../data';
import { ServiceIcon3D } from './ServiceIcon3D';

const { width } = Dimensions.get('window');

export const HomeSearch = ({
  onScreenChange,
  onSelectExpert,
  onSelectProduct,
  onSelectBusiness,
  userData,
  onSelectCategory,
  onSelectLocalInterest
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFabOpen, setIsFabOpen] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [favorites, setFavorites] = useState(['prod2']);

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleVoiceSearch = () => {
    setIsVoiceActive(true);
    setTimeout(() => {
      setIsVoiceActive(false);
      setSearchQuery('Plumber in Noida Sector 62');
      onScreenChange('search');
    }, 2500);
  };

  const categories = [
    { name: 'Electrical Services', icon: <Zap size={16} color="#D97706" />, bg: '#FEF3C7' },
    { name: 'Plumbing Services', icon: <Droplet size={16} color="#2563EB" />, bg: '#DBEAFE' },
    { name: 'Carpentry', icon: <Hammer size={16} color="#EA580C" />, bg: '#FFEDD5' },
    { name: 'Appliance Repair & Installation', icon: <Wind size={16} color="#0284C7" />, bg: '#E0F2FE' },
    { name: 'Home Cleaning', icon: <Sparkles size={16} color="#059669" />, bg: '#ECFDF5' },
    { name: 'Beauty at Home', icon: <Scissors size={16} color="#DB2777" />, bg: '#FCE7F3' },
    { name: 'Meet Locals', icon: <Users size={16} color="#E11D48" />, bg: '#FFE4E6' },
    { name: 'View All', icon: <Grid size={16} color="#475569" />, bg: '#F1F5F9' }
  ];

  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* --- HEADER --- */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greetingText}>Good Morning</Text>
            <Text style={styles.usernameText}>Hello, {userData.fullName || 'Chandra'}</Text>
            <TouchableOpacity style={styles.locationSelector}>
              <MapPin size={12} color="#2563EB" />
              <Text style={styles.locationSelectorText}>Greater Noida West</Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity 
              id="btn-header-notif"
              onPress={() => onScreenChange('notifications')} 
              style={styles.actionIconBtn}
            >
              <Bell size={20} color="#374151" />
              <View style={styles.badge}><Text style={styles.badgeText}>1</Text></View>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => onScreenChange('chat')} 
              style={styles.actionIconBtn}
            >
              <MessageSquare size={20} color="#374151" />
              <View style={styles.badge}><Text style={styles.badgeText}>1</Text></View>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => onScreenChange('profile')} 
              style={styles.avatarBtn}
            >
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80' }} 
                style={styles.avatarImg} 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* --- UNIVERSAL SEARCH BAR --- */}
        <View style={styles.searchBarContainer}>
          <Search size={18} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            id="input-universal-search"
            placeholder="Search services, businesses, products..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            showSoftInputOnFocus={false} // Prevent keyboard since clicking goes to Search Screen
            onPressIn={() => onScreenChange('search')}
            style={styles.searchInput}
          />
          <View style={styles.searchRightIcons}>
            <TouchableOpacity onPress={handleVoiceSearch} style={styles.micBtn}>
              <Mic size={18} color="#9CA3AF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert('QR Scanner', 'Opening QR scanner to pay or scan shop!')} style={styles.scanBtn}>
              <Scan size={18} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* --- QUICK ACTIONS MATRIX (6 CHIPS) --- */}
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity 
            id="btn-quick-services"
            onPress={() => onScreenChange('categories')} 
            style={[styles.quickActionBox, { backgroundColor: '#EFF6FF' }]}
          >
            <View style={[styles.quickActionIconCircle, { backgroundColor: '#2563EB' }]}>
              <Wrench size={16} color="#FFFFFF" />
            </View>
            <Text style={[styles.quickActionLabel, { color: '#1E3A8A' }]}>Services</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            id="btn-quick-marketplace"
            onPress={() => onScreenChange('marketplace')} 
            style={[styles.quickActionBox, { backgroundColor: '#F3E8FF' }]}
          >
            <View style={[styles.quickActionIconCircle, { backgroundColor: '#9333EA' }]}>
              <ShoppingBag size={16} color="#FFFFFF" />
            </View>
            <Text style={[styles.quickActionLabel, { color: '#581C87' }]}>Buy/Sell</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            id="btn-quick-businesses"
            onPress={() => onScreenChange('businesses')} 
            style={[styles.quickActionBox, { backgroundColor: '#FFEDD5' }]}
          >
            <View style={[styles.quickActionIconCircle, { backgroundColor: '#F97316' }]}>
              <Sparkles size={16} color="#FFFFFF" />
            </View>
            <Text style={[styles.quickActionLabel, { color: '#7C2D12' }]}>Shops</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            id="btn-quick-community"
            onPress={() => onScreenChange('community')} 
            style={[styles.quickActionBox, { backgroundColor: '#ECFDF5' }]}
          >
            <View style={[styles.quickActionIconCircle, { backgroundColor: '#059669' }]}>
              <Users size={16} color="#FFFFFF" />
            </View>
            <Text style={[styles.quickActionLabel, { color: '#064E3B' }]}>Community</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            id="btn-quick-activities"
            onPress={() => onScreenChange('activities')} 
            style={[styles.quickActionBox, { backgroundColor: '#FEF3C7' }]}
          >
            <View style={[styles.quickActionIconCircle, { backgroundColor: '#D97706' }]}>
              <Calendar size={16} color="#FFFFFF" />
            </View>
            <Text style={[styles.quickActionLabel, { color: '#78350F' }]}>Activities</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            id="btn-quick-meetlocals"
            onPress={() => onScreenChange('meet_locals')} 
            style={[styles.quickActionBox, { backgroundColor: '#FFE4E6' }]}
          >
            <View style={[styles.quickActionIconCircle, { backgroundColor: '#E11D48' }]}>
              <Navigation size={16} color="#FFFFFF" />
            </View>
            <Text style={[styles.quickActionLabel, { color: '#9F1239' }]}>Meet Locals</Text>
          </TouchableOpacity>
        </View>

        {/* --- REFERRAL REWARDS BANNER --- */}
        <View style={styles.rewardsBanner}>
          <View style={styles.rewardsLeft}>
            <View style={styles.rewardsBadge}><Text style={styles.rewardsBadgeText}>Referral Rewards</Text></View>
            <Text style={styles.rewardsHeadline}>Invite neighbors, earn ₹100 cash back instantly!</Text>
            <Text style={styles.rewardsDesc}>Reward credited straight to your Glass Wallet.</Text>
            <TouchableOpacity onPress={() => onScreenChange('referral')} style={styles.rewardsBtn}>
              <Text style={styles.rewardsBtnText}>Get Reward</Text>
              <ChevronRight size={14} color="#047857" />
            </TouchableOpacity>
          </View>
          <Gift size={44} color="rgba(255,255,255,0.2)" style={styles.rewardsGiftIcon} />
        </View>

        {/* --- MEET LOCALS BANNER --- */}
        <TouchableOpacity 
          onPress={() => onScreenChange('meet_locals')}
          style={styles.meetLocalsBanner}
        >
          <View style={{ flex: 1 }}>
            <View style={[styles.rewardsBadge, { backgroundColor: 'rgba(255,255,255,0.25)' }]}><Text style={styles.rewardsBadgeText}>Explore Nearby</Text></View>
            <Text style={styles.meetHeadline}>Meet Locals: Cricket, Gym, Books & Startup Buddies</Text>
            <Text style={styles.meetDesc}>Swiper deck inspired by Google Design. Connect with verified neighbors.</Text>
            <View style={styles.meetBtn}>
              <Text style={styles.meetBtnText}>Meet Locals Now</Text>
              <ChevronRight size={14} color="#1D4ED8" />
            </View>
          </View>
          <Sparkles size={40} color="rgba(255,255,255,0.2)" />
        </TouchableOpacity>

        {/* --- CATEGORIES ROW --- */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Services Categories</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
          {categories.map((cat, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => {
                if (cat.name === 'View All') {
                  onScreenChange('categories');
                } else if (cat.name === 'Meet Locals') {
                  if (onSelectLocalInterest) onSelectLocalInterest('All');
                  onScreenChange('meet_locals');
                } else {
                  if (onSelectCategory) onSelectCategory(cat.name);
                  onScreenChange('services');
                }
              }}
              style={styles.categoryItem}
            >
              <ServiceIcon3D name={cat.name} size="md" showLabel={true} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* --- NEARBY PROFESSIONALS SECTION --- */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Top Rated Experts Nearby</Text>
          <TouchableOpacity onPress={() => onScreenChange('services')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {SERVICE_EXPERTS.map((expert) => (
            <TouchableOpacity
              key={expert.id}
              onPress={() => {
                onSelectExpert(expert);
                onScreenChange('expert_profile');
              }}
              style={styles.expertCard}
            >
              <View style={styles.expertCardTop}>
                <Image source={{ uri: expert.avatar }} style={styles.expertAvatar} />
                <View style={styles.ratingBadge}>
                  <Star size={10} color="#FBBF24" fill="#FBBF24" />
                  <Text style={styles.ratingText}>{expert.rating}</Text>
                </View>
              </View>
              <Text style={styles.expertName} numberOfLines={1}>{expert.name}</Text>
              <Text style={styles.expertCat}>{expert.category} • {expert.experience} yrs</Text>
              <View style={styles.expertFooter}>
                <Text style={styles.expertPrice}>₹{expert.pricePerHour}<Text style={{ fontSize: 9, color: '#9CA3AF', fontWeight: 'normal' }}>/hr</Text></Text>
                <TouchableOpacity 
                  onPress={() => {
                    onSelectExpert(expert);
                    onScreenChange('booking_flow');
                  }}
                  style={styles.bookBtn}
                >
                  <Text style={styles.bookBtnText}>Book</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* --- BUY/SELL FOR USERS --- */}
        <View style={styles.buySellUsersContainer}>
          <View style={styles.buySellHeaderRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.buySellTitle}>Buy/Sell for Users</Text>
              <Text style={styles.buySellDesc}>Post your own items or find second-hand deals from neighbors</Text>
            </View>
            <TouchableOpacity 
              onPress={() => onScreenChange('marketplace')} 
              style={styles.sellItemBtn}
            >
              <Plus size={10} color="#FFFFFF" style={{ marginRight: 2 }} />
              <Text style={styles.sellItemBtnText}>Sell Item</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.buySellProductsScroll}>
            {MARKETPLACE_PRODUCTS.slice(0, 3).map((product) => (
              <TouchableOpacity
                key={product.id}
                onPress={() => {
                  onSelectProduct(product);
                  onScreenChange('product_details');
                }}
                style={styles.buySellProductCard}
              >
                <View style={styles.productImgContainer}>
                  <Image source={{ uri: product.image }} style={styles.productImg} />
                  <View style={styles.residentAdBadge}>
                    <Text style={styles.residentAdBadgeText}>RESIDENT AD</Text>
                  </View>
                  <TouchableOpacity 
                    onPress={() => toggleFavorite(product.id)}
                    style={styles.favHeartBtn}
                  >
                    <Heart size={12} color="#EF4444" fill={favorites.includes(product.id) ? '#EF4444' : 'transparent'} />
                  </TouchableOpacity>
                </View>
                <View style={styles.buySellProductMetaRow}>
                  <Text style={styles.buySellProductPrice}>₹{product.price.toLocaleString('en-IN')}</Text>
                  <Text style={styles.buySellProductCategory} numberOfLines={1}>{product.category}</Text>
                </View>
                <Text style={styles.buySellProductTitle} numberOfLines={1}>{product.title}</Text>
                <View style={styles.sellerInfoRow}>
                  <View style={styles.sellerNameBox}>
                    <User size={10} color="#2563EB" />
                    <Text style={styles.sellerNameText} numberOfLines={1}>{product.sellerName || 'Raghav Aggarwal'}</Text>
                  </View>
                  <View style={styles.distanceBox}>
                    <MapPin size={10} color="#EF4444" />
                    <Text style={styles.distanceText}>{product.distance}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* --- MARKETPLACE PRODUCTS --- */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Neighborhood Marketplace</Text>
          <TouchableOpacity onPress={() => onScreenChange('marketplace')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {MARKETPLACE_PRODUCTS.map((product) => (
            <TouchableOpacity
              key={product.id}
              onPress={() => {
                onSelectProduct(product);
                onScreenChange('product_details');
              }}
              style={styles.productCard}
            >
              <View style={styles.productImgContainer}>
                <Image source={{ uri: product.image }} style={styles.productImg} />
                <TouchableOpacity 
                  onPress={() => toggleFavorite(product.id)}
                  style={styles.favHeartBtn}
                >
                  <Heart size={14} color="#EF4444" fill={favorites.includes(product.id) ? '#EF4444' : 'transparent'} />
                </TouchableOpacity>
              </View>
              <Text style={styles.productPrice}>₹{product.price.toLocaleString('en-IN')}</Text>
              <Text style={styles.productTitle} numberOfLines={1}>{product.title}</Text>
              <Text style={styles.productDist}>{product.distance}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* --- FEATURED BUSINESSES --- */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Featured Local Businesses</Text>
          <TouchableOpacity onPress={() => onScreenChange('businesses')}>
            <Text style={styles.seeAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.businessContainer}>
          {LOCAL_BUSINESSES.slice(0, 2).map((biz) => (
            <TouchableOpacity
              key={biz.id}
              onPress={() => {
                onSelectBusiness(biz);
                onScreenChange('business_details');
              }}
              style={styles.businessCard}
            >
              <Image source={{ uri: biz.banner }} style={styles.businessBanner} />
              <View style={styles.businessOpenBadge}><Text style={styles.businessOpenText}>{biz.openStatus}</Text></View>
              
              <View style={styles.businessCardContent}>
                <View style={styles.bizHeaderRow}>
                  <Text style={styles.businessName}>{biz.name}</Text>
                  <View style={styles.ratingBadgeInline}>
                    <Star size={12} color="#FBBF24" fill="#FBBF24" />
                    <Text style={styles.ratingTextInline}>{biz.rating}</Text>
                  </View>
                </View>
                <Text style={styles.businessAddress} numberOfLines={1}>{biz.address}</Text>
                <Text style={styles.businessInfo}>{biz.distance} • {biz.timing}</Text>

                <View style={styles.businessActionsRow}>
                  <TouchableOpacity onPress={() => Alert.alert('Calling', `Calling ${biz.name} at ${biz.phone}`)} style={styles.bizCallBtn}>
                    <Phone size={14} color="#2563EB" />
                    <Text style={styles.bizCallBtnText}>Call</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => Alert.alert('GPS Directions', `Navigating to ${biz.name}`)} style={styles.bizRouteBtn}>
                    <Navigation size={14} color="#4B5563" />
                    <Text style={styles.bizRouteBtnText}>Directions</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- COMMUNITY Snippet --- */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Community Feed</Text>
          <TouchableOpacity onPress={() => onScreenChange('community')}>
            <Text style={styles.seeAllText}>Join Forum</Text>
          </TouchableOpacity>
        </View>
        {COMMUNITY_POSTS.slice(0, 1).map((post) => (
          <TouchableOpacity
            key={post.id}
            onPress={() => onScreenChange('community')}
            style={styles.postCard}
          >
            <View style={styles.postHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image source={{ uri: post.author.avatar }} style={styles.postAvatar} />
                <View>
                  <Text style={styles.postAuthorName}>{post.author.name}</Text>
                  <Text style={styles.postTime}>@{post.author.handle} • {post.timeAgo}</Text>
                </View>
              </View>
              <View style={styles.postCategoryBadge}><Text style={styles.postCategoryText}>Post</Text></View>
            </View>
            <Text style={styles.postText}>{post.content}</Text>
            {post.image && (
              <Image source={{ uri: post.image }} style={styles.postImg} />
            )}
            <View style={styles.postFooter}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}>
                <Heart size={14} color="#EF4444" fill="#EF4444" style={{ marginRight: 4 }} />
                <Text style={styles.footerActionText}>{post.likes}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <MessageSquare size={14} color="#2563EB" style={{ marginRight: 4 }} />
                <Text style={styles.footerActionText}>{post.commentsCount} comments</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* --- UPCOMING EVENTS --- */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Upcoming Local Events</Text>
          <TouchableOpacity onPress={() => onScreenChange('community')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {LOCAL_EVENTS.map((evt) => (
            <TouchableOpacity
              key={evt.id}
              onPress={() => onScreenChange('community')}
              style={styles.eventCard}
            >
              <Image source={{ uri: evt.banner }} style={styles.eventBanner} />
              <View style={styles.eventInfoContainer}>
                <Text style={styles.eventTitle} numberOfLines={1}>{evt.title}</Text>
                <Text style={styles.eventDate}>{evt.date}</Text>
                <Text style={styles.eventLocation} numberOfLines={1}>{evt.location}</Text>
                <View style={styles.eventFooterRow}>
                  <Text style={styles.eventAttendees}>{evt.attendeesCount}+ interested</Text>
                  <TouchableOpacity style={styles.registerBtn}>
                    <Text style={styles.registerBtnText}>Register</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* --- MEET LOCALS NEARBY --- */}
        <View style={styles.sectionTitleContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Users size={16} color="#E11D48" />
            <Text style={[styles.sectionTitle, { color: '#111827' }]}>Meet Locals Nearby</Text>
          </View>
          <TouchableOpacity onPress={() => onScreenChange('meet_locals')}>
            <Text style={[styles.seeAllText, { color: '#E11D48' }]}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {[
            {
              id: 'n1',
              name: 'Rahul Sharma',
              age: 29,
              profession: 'Software Engineer',
              distance: '2.3 km Away',
              avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
              apartment: 'Gaur City 14th Ave',
              interests: ['🏏 Cricket', '☕ Coffee', '🚴 Cycling']
            },
            {
              id: 'n2',
              name: 'Priya Patel',
              age: 27,
              profession: 'UX Designer',
              distance: '0.8 km Away',
              avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
              apartment: 'ATS One Hamlet',
              interests: ['🏸 Badminton', '📚 Books', '🌱 Gardening']
            },
            {
              id: 'n3',
              name: 'Amit Verma',
              age: 31,
              profession: 'Fitness Coach',
              distance: '1.5 km Away',
              avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
              apartment: 'Supertech Eco Vill',
              interests: ['🏋️ Gym Buddy', '⚽ Football', '🚴 Cycling']
            }
          ].map((neighbor) => (
            <TouchableOpacity
              key={neighbor.id}
              onPress={() => onScreenChange('meet_locals')}
              style={styles.localNeighborCard}
            >
              <View style={styles.localNeighborTop}>
                <View style={styles.localAvatarContainer}>
                  <Image source={{ uri: neighbor.avatar }} style={styles.localAvatar} />
                  <View style={styles.localOnlineIndicator} />
                </View>
                <View style={styles.localMetaInfo}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                    <Text style={styles.localNameText}>{neighbor.name}, {neighbor.age}</Text>
                    <Text style={{ fontSize: 10, color: '#2563EB', fontWeight: 'bold' }}>✓</Text>
                  </View>
                  <Text style={styles.localProfessionText} numberOfLines={1}>{neighbor.profession}</Text>
                  <View style={styles.localDistanceBadge}>
                    <Text style={styles.localDistanceText}>{neighbor.distance}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.localInterestsRow}>
                {neighbor.interests.map((interest, idx) => (
                  <View key={idx} style={styles.localInterestTag}>
                    <Text style={styles.localInterestText}>{interest}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.localCardFooter}>
                <Text style={styles.localApartmentText} numberOfLines={1}>{neighbor.apartment}</Text>
                <TouchableOpacity 
                  onPress={() => Alert.alert('Connection Request', `Sending connection request to ${neighbor.name}!`)}
                  style={styles.localConnectBtn}
                >
                  <Text style={styles.localConnectBtnText}>Connect</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* --- GLASS WALLET --- */}
        <View style={styles.walletCard}>
          <View style={styles.walletHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Coins size={16} color="#FBBF24" />
              <Text style={styles.walletTitle}>Glass Wallet</Text>
            </View>
            <TouchableOpacity onPress={() => onScreenChange('wallet')} style={styles.walletManageBtn}>
              <Text style={styles.walletManageBtnText}>Manage Wallet</Text>
            </TouchableOpacity>
          </View>
          <View style={{ marginVertical: 12 }}>
            <Text style={styles.walletBalanceLabel}>Total Balance</Text>
            <Text style={styles.walletBalance}>₹1,500</Text>
          </View>
          <View style={styles.walletFooter}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Coins size={16} color="#FBBF24" />
              <View>
                <Text style={styles.walletFooterLabel}>Reward Coins</Text>
                <Text style={styles.walletFooterValue}>200 Coins</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ticket size={16} color="#F97316" />
              <View>
                <Text style={styles.walletFooterLabel}>Coupons</Text>
                <Text style={styles.walletFooterValue}>5 Available</Text>
              </View>
            </View>
          </View>
        </View>

        {/* --- NEIGHBORHOOD LOG --- */}
        <View style={styles.logCard}>
          <Text style={styles.logTitle}>⏳ Recent Neighborhood Log</Text>
          <View style={styles.logTimeline}>
            <View style={styles.logItem}>
              <View style={[styles.logIndicatorCircle, { borderColor: '#3B82F6' }]} />
              <View style={styles.logContent}>
                <Text style={styles.logItemTitle}>Booking Scheduled</Text>
                <Text style={styles.logItemDesc}>Rohan Sharma (Electrician) • Today, 10:00 AM</Text>
              </View>
            </View>

            <View style={styles.logItem}>
              <View style={[styles.logIndicatorCircle, { borderColor: '#10B981' }]} />
              <View style={styles.logContent}>
                <Text style={styles.logItemTitle}>Community Post Shared</Text>
                <Text style={styles.logItemDesc}>"Lost pet found near Alpha II" • 2 hrs ago</Text>
              </View>
            </View>

            <View style={styles.logItem}>
              <View style={[styles.logIndicatorCircle, { borderColor: '#F59E0B' }]} />
              <View style={styles.logContent}>
                <Text style={styles.logItemTitle}>Referral Code Activated</Text>
                <Text style={styles.logItemDesc}>Earned ₹100 cash back • Yesterday</Text>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>

      {/* --- STICKY EXPANDABLE FAB --- */}
      <View style={styles.fabContainer}>
        {isFabOpen && (
          <View style={styles.fabOptions}>
            <TouchableOpacity 
              onPress={() => { setIsFabOpen(false); onScreenChange('marketplace'); }} 
              style={styles.fabSubBtn}
            >
              <ShoppingBag size={14} color="#2563EB" />
              <Text style={styles.fabSubBtnText}>Sell Product</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => { setIsFabOpen(false); onScreenChange('create_post'); }} 
              style={styles.fabSubBtn}
            >
              <MessageSquare size={14} color="#059669" />
              <Text style={styles.fabSubBtnText}>Post Update</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => { setIsFabOpen(false); onScreenChange('services'); }} 
              style={styles.fabSubBtn}
            >
              <Wrench size={14} color="#D97706" />
              <Text style={styles.fabSubBtnText}>Book Service</Text>
            </TouchableOpacity>
          </View>
        )}
        <TouchableOpacity
          onPress={() => setIsFabOpen(!isFabOpen)}
          style={styles.mainFab}
        >
          <Plus size={24} color="#FFFFFF" style={{ transform: [{ rotate: isFabOpen ? '45deg' : '0deg' }] }} />
        </TouchableOpacity>
      </View>

      {/* --- VOICE SEARCH DIALOG OVERLAY --- */}
      {isVoiceActive && (
        <View style={styles.voiceOverlay}>
          <View style={styles.voiceCenter}>
            <View style={styles.voicePulseCircle}>
              <Volume2 size={40} color="#FFFFFF" />
            </View>
            <Text style={styles.voiceHeadline}>Listening to you...</Text>
            <Text style={styles.voiceQueryText}>"Plumber with good rating near me..."</Text>
          </View>
          <TouchableOpacity onPress={() => setIsVoiceActive(false)} style={styles.cancelVoiceBtn}>
            <Text style={styles.cancelVoiceText}>Cancel Voice Search</Text>
          </TouchableOpacity>
        </View>
      )}

    </View>
  );
};

// Search Screen component
export const SearchScreen = ({ onBack, onScreenChange, onSelectProduct }) => {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [maxPrice, setMaxPrice] = useState(100000);

  const filteredProducts = MARKETPLACE_PRODUCTS.filter(p => {
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase());
    const matchesCat = selectedCat === 'All' || p.category === selectedCat;
    const matchesPrice = p.price <= maxPrice;
    return matchesQuery && matchesCat && matchesPrice;
  });

  return (
    <View style={styles.searchPageContainer}>
      <View style={styles.searchPageHeader}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ChevronLeft size={20} color="#374151" />
        </TouchableOpacity>
        <View style={styles.searchBoxInner}>
          <Search size={16} color="#9CA3AF" style={{ marginRight: 8 }} />
          <TextInput
            id="input-search-query"
            value={query}
            onChangeText={setQuery}
            placeholder="Type 'MacBook' or 'Vase'..."
            placeholderTextColor="#9CA3AF"
            autoFocus
            style={styles.searchBoxInput}
          />
        </View>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        <Text style={styles.filterTitle}>Product Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row', marginVertical: 8 }}>
          {['All', 'Electronics', 'Mobiles', 'Home & Living', 'Sports & Outdoors'].map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCat(cat)}
              style={[styles.filterChip, selectedCat === cat ? styles.filterChipActive : null]}
            >
              <Text style={[styles.filterChipText, selectedCat === cat ? styles.filterChipTextActive : null]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Max Price quick selection buttons */}
        <Text style={styles.filterTitle}>Max Price</Text>
        <View style={styles.priceFilterRow}>
          {[5000, 15000, 30000, 50000, 100000].map((pr) => (
            <TouchableOpacity
              key={pr}
              onPress={() => setMaxPrice(pr)}
              style={[styles.priceFilterBtn, maxPrice === pr ? styles.priceFilterBtnActive : null]}
            >
              <Text style={[styles.priceFilterBtnText, maxPrice === pr ? styles.priceFilterBtnTextActive : null]}>₹{pr.toLocaleString('en-IN')}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.filterTitle, { marginTop: 20 }]}>Search Results ({filteredProducts.length})</Text>
        <View style={{ gap: 10, marginTop: 10, paddingBottom: 40 }}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <TouchableOpacity
                key={p.id}
                onPress={() => {
                  onSelectProduct(p);
                  onScreenChange('product_details');
                }}
                style={styles.resultItemCard}
              >
                <Image source={{ uri: p.image }} style={styles.resultItemImg} />
                <View style={{ flex: 1, justifyContent: 'space-between' }}>
                  <View>
                    <Text style={styles.resultItemTitle} numberOfLines={1}>{p.title}</Text>
                    <Text style={styles.resultItemLoc} numberOfLines={1}>{p.location}</Text>
                  </View>
                  <View style={styles.resultItemFooter}>
                    <Text style={styles.resultItemPrice}>₹{p.price.toLocaleString('en-IN')}</Text>
                    <View style={styles.resultDistanceBadge}><Text style={styles.resultDistanceText}>{p.distance}</Text></View>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.noResultsCard}>
              <Search size={36} color="#9CA3AF" />
              <Text style={styles.noResultsHeadline}>No products match your search</Text>
              <Text style={styles.noResultsDesc}>Try adjusting your category or price filters!</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

// Categories Screen component
export const CategoryScreen = ({ onBack, onScreenChange, onSelectCategory }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const categoryNames = Object.keys(HOME_SERVICES_CATALOG);

  return (
    <View style={styles.searchPageContainer}>
      <View style={styles.searchPageHeader}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ChevronLeft size={20} color="#374151" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.categoriesPageTitle}>All Categories</Text>
          <Text style={styles.categoriesPageSubTitle}>Click on any category to view its sub-services</Text>
        </View>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        <View style={{ gap: 12, paddingBottom: 60 }}>
          {categoryNames.map((catName) => {
            const categoryData = HOME_SERVICES_CATALOG[catName];
            const isExpanded = expandedCategory === catName;

            return (
              <View 
                key={catName} 
                style={[
                  styles.accordionCategoryCard, 
                  isExpanded ? styles.accordionCategoryCardExpanded : null
                ]}
              >
                {/* Category Header */}
                <TouchableOpacity
                  onPress={() => setExpandedCategory(isExpanded ? null : catName)}
                  style={styles.accordionHeaderBtn}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                    <View style={styles.accordionIconWrapper}>
                      <ServiceIcon3D name={catName} size="sm" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.accordionTitleText}>{catName}</Text>
                      <Text style={styles.accordionDescText} numberOfLines={1}>
                        {categoryData.description}
                      </Text>
                    </View>
                  </View>
                  <View style={[
                    styles.accordionChevronWrapper, 
                    isExpanded ? { transform: [{ rotate: '90deg' }] } : null
                  ]}>
                    <ChevronRight size={16} color={isExpanded ? '#2563EB' : '#6B7280'} />
                  </View>
                </TouchableOpacity>

                {/* Sub-services Collapsible Panel */}
                {isExpanded && (
                  <View style={styles.accordionContentWrapper}>
                    <View style={styles.subServicesHeaderRow}>
                      <Text style={styles.subServicesLabel}>Available Sub-Services</Text>
                      <View style={styles.subServicesCountBadge}>
                        <Text style={styles.subServicesCountText}>{categoryData.items.length} items</Text>
                      </View>
                    </View>

                    <View style={styles.subServicesGrid}>
                      {categoryData.items.map((item, idx) => (
                        <TouchableOpacity
                          key={idx}
                          onPress={() => {
                            if (onSelectCategory) onSelectCategory(catName);
                            onScreenChange('services');
                          }}
                          style={styles.subServiceItemBtn}
                        >
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
                            <View style={styles.subServiceIconBox}>
                              <ServiceIcon3D name={item.name} size="sm" />
                            </View>
                            <View style={{ flex: 1 }}>
                              <Text style={styles.subServiceNameText} numberOfLines={1}>{item.name}</Text>
                              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
                                <Text style={styles.subServicePriceText}>₹{item.price}</Text>
                                <Text style={styles.subServiceBullet}>•</Text>
                                <Text style={styles.subServiceTimeText}>{item.timeMinutes} mins</Text>
                              </View>
                            </View>
                          </View>
                          <TouchableOpacity 
                            onPress={() => {
                              if (onSelectCategory) onSelectCategory(catName);
                              onScreenChange('services');
                            }}
                            style={styles.subServiceBookBtn}
                          >
                            <Text style={styles.subServiceBookBtnText}>Book</Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    paddingBottom: 100,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greetingText: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  usernameText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
  },
  locationSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationSelectorText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2563EB',
    marginLeft: 3,
  },
  dropdownArrow: {
    fontSize: 8,
    color: '#2563EB',
    marginLeft: 3,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    backgroundColor: '#EF4444',
    width: 14,
    height: 14,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: '900',
  },
  avatarBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  searchBarContainer: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: '#111827',
  },
  searchRightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  micBtn: {
    padding: 4,
  },
  scanBtn: {
    padding: 4,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    width: '100%',
    gap: 4,
  },
  quickActionBox: {
    flex: 1,
    height: 72,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    paddingVertical: 4,
  },
  quickActionIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  quickActionLabel: {
    fontSize: 8,
    fontWeight: '900',
    textAlign: 'center',
  },
  rewardsBanner: {
    backgroundColor: '#10B981',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  rewardsLeft: {
    flex: 1,
    alignItems: 'flex-start',
  },
  rewardsBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginBottom: 6,
  },
  rewardsBadgeText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  rewardsHeadline: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  rewardsDesc: {
    fontSize: 9,
    color: '#D1FAE5',
    marginTop: 2,
  },
  rewardsBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  rewardsBtnText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#047857',
    marginRight: 2,
  },
  rewardsGiftIcon: {
    opacity: 0.3,
  },
  meetLocalsBanner: {
    backgroundColor: '#4F46E5',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  meetHeadline: {
    fontSize: 13,
    fontWeight: '900',
    color: '#FFFFFF',
    marginRight: 10,
  },
  meetDesc: {
    fontSize: 9,
    color: '#E0E7FF',
    marginTop: 2,
    marginRight: 10,
  },
  meetBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  meetBtnText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#1D4ED8',
    marginRight: 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#111827',
  },
  categoriesRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 16,
    width: 60,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  seeAllText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  horizontalScroll: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  expertCard: {
    width: 140,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 10,
    marginRight: 12,
  },
  expertCardTop: {
    position: 'relative',
    height: 96,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
  },
  expertAvatar: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(255,255,255,0.9)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 2,
  },
  ratingText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#1F2937',
  },
  expertName: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
    marginTop: 8,
  },
  expertCat: {
    fontSize: 9,
    color: '#6B7280',
    marginTop: 2,
    fontWeight: '600',
  },
  expertFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  expertPrice: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  bookBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  bookBtnText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  productCard: {
    width: 130,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 8,
    marginRight: 12,
  },
  productImgContainer: {
    height: 96,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
    position: 'relative',
  },
  productImg: {
    width: '100%',
    height: '100%',
  },
  favHeartBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productPrice: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
    marginTop: 6,
  },
  productTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4B5563',
    marginTop: 1,
  },
  productDist: {
    fontSize: 8,
    color: '#9CA3AF',
    marginTop: 1,
  },
  businessContainer: {
    gap: 12,
    marginBottom: 12,
  },
  businessCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    position: 'relative',
  },
  businessBanner: {
    width: '100%',
    height: 120,
  },
  businessOpenBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  businessOpenText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  businessCardContent: {
    padding: 14,
  },
  bizHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  businessName: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  ratingBadgeInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingTextInline: {
    fontSize: 11,
    fontWeight: '900',
    color: '#1F2937',
  },
  businessAddress: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 3,
  },
  businessInfo: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 2,
    fontWeight: 'bold',
  },
  businessActionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  bizCallBtn: {
    flex: 1,
    height: 36,
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  bizCallBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  bizRouteBtn: {
    flex: 1,
    height: 36,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  bizRouteBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    marginBottom: 12,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  postAuthorName: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  postTime: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  postCategoryBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  postCategoryText: {
    fontSize: 8,
    color: '#059669',
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  postText: {
    fontSize: 12,
    color: '#374151',
    lineHeight: 16,
    marginVertical: 10,
  },
  postImg: {
    width: '100%',
    height: 140,
    borderRadius: 16,
    marginBottom: 10,
  },
  postFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  footerActionText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  eventBanner: {
    width: '100%',
    height: 96,
    backgroundColor: '#F3F4F6',
  },
  eventInfoContainer: {
    padding: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  eventTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  eventDate: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 2,
  },
  eventLocation: {
    fontSize: 9,
    color: '#6B7280',
    marginTop: 1,
  },
  eventFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  eventAttendees: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  registerBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  registerBtnText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  walletCard: {
    backgroundColor: '#1E3A8A',
    borderRadius: 24,
    padding: 16,
    marginVertical: 16,
  },
  walletHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  walletTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#DBEAFE',
    textTransform: 'uppercase',
  },
  walletManageBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  walletManageBtnText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#93C5FD',
  },
  walletBalanceLabel: {
    fontSize: 10,
    color: '#93C5FD',
  },
  walletBalance: {
    fontSize: 28,
    fontWeight: '950',
    color: '#FFFFFF',
  },
  walletFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 12,
  },
  walletFooterLabel: {
    fontSize: 8,
    color: '#93C5FD',
  },
  walletFooterValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  logCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 16,
  },
  logTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 12,
  },
  logTimeline: {
    gap: 12,
  },
  logItem: {
    flexDirection: 'row',
    gap: 10,
  },
  logIndicatorCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
    backgroundColor: '#FFFFFF',
    marginTop: 2,
  },
  logContent: {
    flex: 1,
  },
  logItemTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  logItemDesc: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 1,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    alignItems: 'end',
    zIndex: 99,
  },
  mainFab: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  fabOptions: {
    gap: 8,
    marginBottom: 8,
    alignItems: 'flex-end',
  },
  fabSubBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  fabSubBtnText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#1F2937',
  },
  voiceOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(17, 24, 39, 0.95)',
    justifyContent: 'space-between',
    padding: 24,
    zIndex: 999,
  },
  voiceCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voicePulseCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  voiceHeadline: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  voiceQueryText: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 8,
  },
  cancelVoiceBtn: {
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cancelVoiceText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  searchPageContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  searchPageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 10,
  },
  searchBoxInner: {
    flex: 1,
    height: 44,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchBoxInput: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  filterTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginTop: 12,
    marginBottom: 4,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    marginRight: 6,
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
  priceFilterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginVertical: 6,
  },
  priceFilterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  priceFilterBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  priceFilterBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  priceFilterBtnTextActive: {
    color: '#FFFFFF',
  },
  resultItemCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    gap: 12,
  },
  resultItemImg: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  resultItemTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827',
  },
  resultItemLoc: {
    fontSize: 9,
    color: '#6B7280',
    marginTop: 2,
  },
  resultItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  resultItemPrice: {
    fontSize: 13,
    fontWeight: '900',
    color: '#2563EB',
  },
  resultDistanceBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  resultDistanceText: {
    fontSize: 8,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  noResultsCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  noResultsHeadline: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 10,
  },
  noResultsDesc: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
  categoriesPageTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
  },
  categoryCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  categoryCardIconBox: {
    padding: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  categoryCardTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  categoryItemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridItemBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    padding: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    gap: 6,
  },
  gridItemText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#374151',
    flex: 1,
  },
  buySellUsersContainer: {
    backgroundColor: '#FAF5FF',
    borderRadius: 24,
    padding: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#F3E8FF',
  },
  buySellHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  buySellTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#581C87',
  },
  buySellDesc: {
    fontSize: 10,
    color: '#701A75',
    marginTop: 2,
  },
  sellItemBtn: {
    backgroundColor: '#9333EA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sellItemBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  buySellProductsScroll: {
    flexDirection: 'row',
  },
  buySellProductCard: {
    width: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  residentAdBadge: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    backgroundColor: '#9333EA',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  residentAdBadgeText: {
    fontSize: 7,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  buySellProductMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  buySellProductPrice: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  buySellProductCategory: {
    fontSize: 8,
    color: '#9333EA',
    fontWeight: 'bold',
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  buySellProductTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 3,
  },
  sellerInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  sellerNameBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    flex: 1,
  },
  sellerNameText: {
    fontSize: 8,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  distanceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  distanceText: {
    fontSize: 8,
    color: '#6B7280',
  },
  localNeighborCard: {
    width: 220,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'space-between',
  },
  localNeighborTop: {
    flexDirection: 'row',
    gap: 10,
  },
  localAvatarContainer: {
    position: 'relative',
  },
  localAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#FFE4E6',
  },
  localOnlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  localMetaInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  localNameText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  localProfessionText: {
    fontSize: 9,
    color: '#6B7280',
    fontWeight: 'bold',
    marginTop: 1,
  },
  localDistanceBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFE4E6',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
    marginTop: 3,
  },
  localDistanceText: {
    fontSize: 7,
    fontWeight: 'bold',
    color: '#E11D48',
  },
  localInterestsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginVertical: 10,
  },
  localInterestTag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  localInterestText: {
    fontSize: 8,
    color: '#4B5563',
    fontWeight: 'bold',
  },
  localCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 8,
  },
  localApartmentText: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    flex: 1,
    marginRight: 6,
  },
  localConnectBtn: {
    backgroundColor: '#FFE4E6',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  localConnectBtnText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#E11D48',
  },
  categoriesPageSubTitle: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: 'bold',
    marginTop: 2,
  },
  accordionCategoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  accordionCategoryCardExpanded: {
    borderColor: '#93C5FD',
    elevation: 3,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  accordionHeaderBtn: {
    width: '100%',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  accordionIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  accordionTitleText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  accordionDescText: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    marginTop: 2,
  },
  accordionChevronWrapper: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  accordionContentWrapper: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FCFDFE',
    padding: 12,
  },
  subServicesHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    marginBottom: 10,
  },
  subServicesLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  subServicesCountBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  subServicesCountText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  subServicesGrid: {
    gap: 8,
  },
  subServiceItemBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 18,
    padding: 10,
  },
  subServiceIconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  subServiceNameText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subServicePriceText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#2563EB',
  },
  subServiceBullet: {
    fontSize: 9,
    color: '#9CA3AF',
  },
  subServiceTimeText: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  subServiceBookBtn: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  subServiceBookBtnText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#2563EB',
  },
});
