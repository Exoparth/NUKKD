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
  Switch,
  Dimensions
} from 'react-native';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  Users, 
  MessageSquare, 
  X, 
  Check, 
  Zap, 
  Award, 
  ShieldCheck, 
  Navigation, 
  Share2, 
  ShieldAlert, 
  Calendar, 
  Mic, 
  Image as ImageIcon,
  MoreVertical,
  Compass
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const LOCAL_NEIGHBORS = [
  {
    id: 'n1',
    name: 'Rahul Sharma',
    age: 29,
    profession: 'Software Engineer',
    distance: '2.3 km Away',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80',
    coverPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=300&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80'
    ],
    bio: 'Looking for weekend cricket partners, early morning runs, and tech/startup networking over hot coffee!',
    interests: ['🏏 Cricket', '☕ Coffee', '🚴 Cycling', '📚 Books', '💼 Startups'],
    languages: ['English', 'Hindi', 'Punjabi'],
    isVerified: true,
    activityScore: 94,
    onlineStatus: 'online',
    apartment: 'Gaur City 14th Avenue',
    mutualInterests: 3,
    communities: ['Noida West Cricket Club', 'Noida Tech Founders'],
    achievements: ['Sports Champion', 'Neighborhood Hero'],
    college: 'BITS Pilani',
    company: 'TechCorp'
  },
  {
    id: 'n2',
    name: 'Priya Patel',
    age: 27,
    profession: 'UX Designer',
    distance: '0.8 km Away',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    coverPhoto: 'https://images.unsplash.com/photo-1513829096999-4978602297f7?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&auto=format&fit=crop&q=80'
    ],
    bio: 'Avid reader, intermediate badminton player, and organic gardening enthusiast. Let\'s catch up for coffee or books!',
    interests: ['🏸 Badminton', '☕ Coffee', '📚 Book Club', '🐶 Dog Walking', '🌱 Balcony Gardening'],
    languages: ['English', 'Hindi', 'Gujarati'],
    isVerified: true,
    activityScore: 98,
    onlineStatus: 'online',
    apartment: 'ATS One Hamlet',
    mutualInterests: 4,
    communities: ['Noida West Book Club', 'Green Balcony Enthusiasts'],
    achievements: ['Early Adopter', 'Trusted Neighbour'],
    college: 'NID Ahmedabad',
    company: 'Studio9'
  },
  {
    id: 'n3',
    name: 'Amit Verma',
    age: 31,
    profession: 'Fitness Coach & Entrepreneur',
    distance: '1.5 km Away',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    coverPhoto: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=300&auto=format&fit=crop&q=80'
    ],
    bio: 'Gym partner looking to crush workout goals together! Always up for football on Sundays or cycling rides.',
    interests: ['🏋️ Gym Buddy', '⚽ Football', '🚴 Cycling', '🥗 Healthy Living'],
    languages: ['Hindi', 'English'],
    isVerified: true,
    activityScore: 89,
    onlineStatus: 'active_recently',
    apartment: 'Supertech Eco Village',
    mutualInterests: 2,
    communities: ['Noida West Cycling Club', 'Sunday Football Association'],
    achievements: ['Sports Champion'],
    college: 'LNIPE Gwalior',
    company: 'Verma Fitness Hub'
  },
  {
    id: 'n4',
    name: 'Sneha Reddy',
    age: 26,
    profession: 'Architect',
    distance: '3.1 km Away',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    coverPhoto: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80'
    ],
    bio: 'Photography enthusiast, dog lover, and weekend traveler. Looking for friends to explore nearby cafes and shoot aesthetic photos.',
    interests: ['📷 Photography', '☕ Coffee', '🐶 Dog Walking', '🎬 Movies', '✈️ Travel'],
    languages: ['Telugu', 'English', 'Hindi'],
    isVerified: false,
    activityScore: 78,
    onlineStatus: 'offline',
    apartment: 'Gaur City 11th Avenue',
    mutualInterests: 2,
    communities: ['Noida West Photography Walkers', 'Paws of Noida'],
    achievements: ['Creative Neighbor'],
    college: 'SPA Delhi',
    company: 'DesignArc'
  },
  {
    id: 'n5',
    name: 'Col. Rajvir Singh (Retd)',
    age: 62,
    profession: 'Retired Army Officer',
    distance: '0.4 km Away',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80',
    coverPhoto: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80',
    gallery: [],
    bio: 'Looking for morning walk companions and friendly chess partners over evening tea. Keen to share experiences and keep our neighborhood safe and green.',
    interests: ['🚶 Morning Walk', '♟️ Chess', '☕ Coffee', '🌱 Balcony Gardening', '🤝 Volunteering'],
    languages: ['Hindi', 'English', 'Punjabi'],
    isVerified: true,
    activityScore: 97,
    onlineStatus: 'online',
    apartment: 'Gaur City 14th Avenue',
    mutualInterests: 3,
    communities: ['Senior Citizens Association', 'Noida Swachh Abhiyan'],
    achievements: ['Neighborhood Hero', 'Volunteer Badge'],
    college: 'National Defence Academy',
    company: 'Indian Army (Retired)'
  }
];

export const MeetLocalsFlow = ({ 
  onBack, 
  onScreenChange, 
  initialInterest = 'All' 
}) => {
  const [activeSubTab, setActiveSubTab] = useState('discover'); // 'discover' | 'map' | 'chats' | 'community' | 'privacy'
  const [neighborIndex, setNeighborIndex] = useState(0);
  const [neighbors, setNeighbors] = useState(LOCAL_NEIGHBORS);
  const [showFilters, setShowFilters] = useState(false);
  const [activeProfile, setActiveProfile] = useState(null);
  
  // Matching States
  const [matchUser, setMatchUser] = useState(null);
  
  // Custom Filters state
  const [distanceRange, setDistanceRange] = useState(5);
  const [minAge, setMinAge] = useState(20);
  const [maxAge, setMaxAge] = useState(45);
  const [selectedInterestFilter, setSelectedInterestFilter] = useState(initialInterest);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Sync initialInterest when prop changes
  useEffect(() => {
    if (initialInterest) {
      setSelectedInterestFilter(initialInterest);
    }
  }, [initialInterest]);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Chats data
  const [conversations, setConversations] = useState([
    {
      id: 'c1',
      neighbor: LOCAL_NEIGHBORS[1], // Priya Patel
      messages: [
        { id: 'm1', sender: 'other', text: 'Hey there! I saw you are also looking for a Badminton partner in Gaur City!', time: '10:30 AM' },
        { id: 'm2', sender: 'user', text: 'Hi Priya! Yes, absolutely. I play at the central court on weekends.', time: '10:32 AM' },
        { id: 'm3', sender: 'other', text: 'Awesome, let\'s set up a match sometime soon!', time: '10:33 AM' }
      ],
      unread: true,
      lastMessage: 'Awesome, let\'s set up a match sometime soon!',
      time: '10:33 AM'
    }
  ]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [chatMessage, setChatMessage] = useState('');

  // Custom Toggle Switch simulation state
  const [showDistanceToggle, setShowDistanceToggle] = useState(true);
  const [showProfessionToggle, setShowProfessionToggle] = useState(true);
  const [ghostModeToggle, setGhostModeToggle] = useState(false);

  // Dynamic Invitation state
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteActivity, setInviteActivity] = useState('🏸 Badminton');
  const [inviteDate, setInviteDate] = useState('2026-07-04');
  const [inviteTime, setInviteTime] = useState('07:30 AM');
  const [inviteLoc, setInviteLoc] = useState('Gaur City Sports Complex Court 3');

  const handleSwipeLeft = () => {
    nextCard();
  };

  const handleSwipeRight = (superConnect = false) => {
    const currentNeighbor = neighbors[neighborIndex];
    if (currentNeighbor && (superConnect || Math.random() > 0.3)) {
      setMatchUser(currentNeighbor);
      const exists = conversations.some(c => c.neighbor.id === currentNeighbor.id);
      if (!exists) {
        setConversations(prev => [
          ...prev,
          {
            id: `c_${currentNeighbor.id}`,
            neighbor: currentNeighbor,
            messages: [
              { id: 'm_init', sender: 'other', text: `Hey Neighbor! 🎉 I would love to connect for ${currentNeighbor.interests[0]}.`, time: 'Just Now' }
            ],
            unread: false,
            lastMessage: `Hey Neighbor! 🎉 I would love to connect for ${currentNeighbor.interests[0]}.`,
            time: 'Just Now'
          }
        ]);
      }
    } else {
      nextCard();
    }
  };

  const nextCard = () => {
    setNeighborIndex(prev => (prev + 1) % neighbors.length);
  };

  const sendDirectMessage = () => {
    if (!chatMessage.trim()) return;
    const newMsg = {
      id: `m_${Date.now()}`,
      sender: 'user',
      text: chatMessage,
      time: '12:01 PM'
    };
    
    const updatedMessages = [...selectedChat.messages, newMsg];
    const updatedChat = { ...selectedChat, messages: updatedMessages, lastMessage: chatMessage, time: '12:01 PM' };
    
    setConversations(prev => prev.map(c => c.id === selectedChat.id ? updatedChat : c));
    setSelectedChat(updatedChat);
    setChatMessage('');

    setTimeout(() => {
      const replies = [
        "That sounds perfect! Let's meet up.",
        "Sure, count me in for this!",
        "Awesome! Let's check with some more neighbors too.",
        "I'm usually free on weekends around that time."
      ];
      const automatedMsg = {
        id: `m_reply_${Date.now()}`,
        sender: 'other',
        text: replies[Math.floor(Math.random() * replies.length)],
        time: '12:02 PM'
      };
      const finalMessages = [...updatedMessages, automatedMsg];
      const finalChat = { ...updatedChat, messages: finalMessages, lastMessage: automatedMsg.text, time: '12:02 PM' };
      setConversations(prev => prev.map(c => c.id === selectedChat.id ? finalChat : c));
      setSelectedChat(finalChat);
    }, 1500);
  };

  const sendActivityInvite = () => {
    const inviteText = `📅 ACTIVITY INVITATION\nActivity: ${inviteActivity}\nDate: ${inviteDate}\nTime: ${inviteTime}\nVenue: ${inviteLoc}`;
    
    const newMsg = {
      id: `m_${Date.now()}`,
      sender: 'user',
      text: inviteText,
      time: '12:01 PM',
      isInvite: true,
      inviteDetails: {
        activity: inviteActivity,
        date: inviteDate,
        time: inviteTime,
        venue: inviteLoc,
        status: 'pending'
      }
    };

    const updatedMessages = [...selectedChat.messages, newMsg];
    const updatedChat = { ...selectedChat, messages: updatedMessages, lastMessage: `Sent you an invite for ${inviteActivity}`, time: '12:01 PM' };
    
    setConversations(prev => prev.map(c => c.id === selectedChat.id ? updatedChat : c));
    setSelectedChat(updatedChat);
    setShowInviteModal(false);

    setTimeout(() => {
      const acceptedMessages = updatedMessages.map(m => {
        if (m.id === newMsg.id && m.inviteDetails) {
          return {
            ...m,
            inviteDetails: { ...m.inviteDetails, status: 'accepted' }
          };
        }
        return m;
      });
      acceptedMessages.push({
        id: `m_acc_${Date.now()}`,
        sender: 'other',
        text: `Accepted your invite for ${inviteActivity}! Looking forward to it! 🚀 See you there.`,
        time: '12:02 PM'
      });
      const finalChat = { ...updatedChat, messages: acceptedMessages, lastMessage: `Accepted invite for ${inviteActivity}!`, time: '12:02 PM' };
      setConversations(prev => prev.map(c => c.id === selectedChat.id ? finalChat : c));
      setSelectedChat(finalChat);
    }, 2000);
  };

  useEffect(() => {
    let filtered = LOCAL_NEIGHBORS;

    if (selectedInterestFilter !== 'All') {
      filtered = filtered.filter(n => n.interests.some(i => i.toLowerCase().includes(selectedInterestFilter.toLowerCase())));
    }

    if (verifiedOnly) {
      filtered = filtered.filter(n => n.isVerified);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(n => 
        n.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        n.profession.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.bio.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setNeighbors(filtered);
    setNeighborIndex(0);
  }, [selectedInterestFilter, verifiedOnly, searchQuery]);

  const currentNeighbor = neighbors[neighborIndex];

  return (
    <View style={styles.mainContainer}>
      
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <ChevronRight size={20} color="#374151" style={{ transform: [{ rotate: '180deg' }] }} />
          </TouchableOpacity>
          <View style={{ alignItems: 'flex-start' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
              <Sparkles size={10} color="#D97706" fill="#D97706" />
              <Text style={styles.headerLabel}>NUKKD Super Connect</Text>
            </View>
            <Text style={styles.headerTitle}>Meet Locals</Text>
          </View>
        </View>

        <View style={styles.safeBadge}>
          <ShieldCheck size={12} color="#059669" />
          <Text style={styles.safeBadgeText}>100% Safe</Text>
        </View>
      </View>

      {/* Main Body */}
      <View style={{ flex: 1 }}>
        
        {/* DISCOVER SWIPER STACK */}
        {activeSubTab === 'discover' && !activeProfile && (
          <View style={styles.discoverContainer}>
            {/* Quick tag categories scroll */}
            <View style={{ height: 40, marginBottom: 12 }}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {['All', 'Cricket', 'Coffee', 'Gym', 'Cycling', 'Books', 'Walk'].map((tag) => (
                  <TouchableOpacity
                    key={tag}
                    onPress={() => setSelectedInterestFilter(tag)}
                    style={[
                      styles.tagChip,
                      selectedInterestFilter === tag ? styles.tagChipActive : null
                    ]}
                  >
                    <Text style={[styles.tagChipText, selectedInterestFilter === tag ? styles.tagChipTextActive : null]}>
                      {tag === 'All' ? '🌐 All' : tag}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Deck Card View */}
            <View style={styles.deckContainer}>
              {currentNeighbor ? (
                <TouchableOpacity
                  onPress={() => setActiveProfile(currentNeighbor)}
                  style={styles.neighborCard}
                >
                  <Image source={{ uri: currentNeighbor.avatar }} style={styles.cardImage} />
                  
                  {/* Overlay components */}
                  <View style={styles.cardCoverGradient} />

                  <View style={styles.cardTopRow}>
                    <View style={styles.distLabel}>
                      <MapPin size={10} color="#2563EB" />
                      <Text style={styles.distText}>{currentNeighbor.distance}</Text>
                    </View>

                    <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                      {currentNeighbor.isVerified && (
                        <View style={styles.miniVerifiedCircle}>
                          <ShieldCheck size={12} color="#FFFFFF" />
                        </View>
                      )}
                      <View style={[styles.onlineDotIndicator, currentNeighbor.onlineStatus === 'online' ? styles.dotGreen : styles.dotGray]} />
                    </View>
                  </View>

                  <View style={styles.compatibilityBanner}>
                    <Sparkles size={14} color="#F59E0B" fill="#F59E0B" style={{ marginRight: 6 }} />
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                      <Text style={styles.scoreText}>AI COMPATIBILITY: {currentNeighbor.activityScore}%</Text>
                      <Text style={styles.scoreDescText}>Matched on {currentNeighbor.mutualInterests} overlapping local hobbies</Text>
                    </View>
                  </View>

                  {/* Profile info block overlay */}
                  <View style={styles.cardInfoBlock}>
                    <Text style={styles.neighborNameAge}>{currentNeighbor.name}, {currentNeighbor.age}</Text>
                    <Text style={styles.neighborSubDetails}>💼 {currentNeighbor.profession}  •  🏢 {currentNeighbor.apartment}</Text>
                    <Text style={styles.neighborBioText} numberOfLines={2}>"{currentNeighbor.bio}"</Text>
                    
                    <View style={styles.interestRow}>
                      {currentNeighbor.interests.slice(0, 3).map((item, idx) => (
                        <View key={idx} style={styles.miniInterestPill}>
                          <Text style={styles.miniInterestText}>{item}</Text>
                        </View>
                      ))}
                      {currentNeighbor.interests.length > 3 && (
                        <View style={[styles.miniInterestPill, { backgroundColor: '#EFF6FF' }]}>
                          <Text style={[styles.miniInterestText, { color: '#2563EB' }]}>+{currentNeighbor.interests.length - 3} more</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ) : (
                <View style={styles.emptySwiperBox}>
                  <View style={styles.emptySwiperIcon}><Users size={28} color="#2563EB" /></View>
                  <Text style={styles.emptySwiperTitle}>All caught up!</Text>
                  <Text style={styles.emptySwiperDesc}>There are no more nearby neighbors matching your current preference filters.</Text>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedInterestFilter('All');
                      setVerifiedOnly(false);
                    }}
                    style={styles.resetFiltersBtn}
                  >
                    <Text style={styles.resetFiltersBtnText}>Reset Filter Criteria</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* Swiper deck control buttons */}
            {currentNeighbor && (
              <View style={styles.swiperControlsRow}>
                <TouchableOpacity onPress={handleSwipeLeft} style={styles.controlCircleBtn}>
                  <X size={24} color="#EF4444" strokeWidth={3} />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => handleSwipeRight(true)} style={[styles.controlCircleBtn, { width: 44, height: 44 }]}>
                  <Zap size={20} color="#D97706" fill="#D97706" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => handleSwipeRight(false)} style={[styles.controlCircleBtn, { backgroundColor: '#2563EB' }]}>
                  <Check size={24} color="#FFFFFF" strokeWidth={3} />
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

        {/* MAP RADAR VIEW */}
        {activeSubTab === 'map' && (
          <View style={styles.mapRadarView}>
            {/* Visual Radar street map simulation */}
            <View style={styles.mapRadarCanvas}>
              {/* Radar rings */}
              <View style={styles.radarRingOuter} />
              <View style={styles.radarRingMid} />
              <View style={styles.radarRingInner} />

              {/* Grid Roads */}
              <View style={styles.mapRoadHorizontal} />
              <View style={styles.mapRoadVertical} />

              {/* Center User Pin */}
              <View style={styles.mapUserCenterPin}>
                <View style={styles.mapUserIconBadge}>
                  <Navigation size={14} color="#FFFFFF" fill="#FFFFFF" />
                  <View style={styles.userActiveDot} />
                </View>
                <Text style={styles.mapUserLabelText}>YOU (Noida West)</Text>
              </View>

              {/* Neighbors Pins */}
              {neighbors.map((n, idx) => {
                const positions = [
                  { top: '22%', left: '20%' },
                  { top: '28%', left: '68%' },
                  { top: '65%', left: '72%' },
                  { top: '70%', left: '25%' },
                  { top: '15%', left: '50%' }
                ];
                const pos = positions[idx % positions.length];
                return (
                  <TouchableOpacity
                    key={n.id}
                    onPress={() => setActiveProfile(n)}
                    style={[styles.mapNeighborPin, { top: pos.top, left: pos.left }]}
                  >
                    <View style={{ position: 'relative' }}>
                      <Image source={{ uri: n.avatar }} style={styles.mapPinAvatar} />
                      <View style={styles.mapPinScoreBadge}>
                        <Text style={styles.mapPinScoreText}>⭐{n.activityScore}%</Text>
                      </View>
                    </View>
                    <View style={styles.mapPinLabel}>
                      <Text style={styles.mapPinLabelName} numberOfLines={1}>{n.name}</Text>
                      <Text style={styles.mapPinLabelDist}>{n.distance.split(' ')[0]} km</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Float HUD stats tags */}
            <View style={styles.mapRadarHud}>
              <View style={styles.hudCountTag}>
                <Users size={12} color="#2563EB" />
                <Text style={styles.hudCountTagText}>{neighbors.length} Active Neighbors Nearby</Text>
              </View>
              <TouchableOpacity onPress={() => Alert.alert('Radar Recalibrated', 'Searching 10km radius around Gaur City...')} style={styles.recalBtn}>
                <Text style={styles.recalBtnText}>🔄 Refresh Radar</Text>
              </TouchableOpacity>
            </View>

            {/* Bottom Safe Meet points suggestion card */}
            <View style={styles.mapRadarFooterCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                <ShieldCheck size={14} color="#059669" />
                <Text style={styles.hudFooterTitleText}>Safe Neighborhood Meetup Hubs</Text>
              </View>
              <Text style={styles.hudFooterDescText}>We recommend meeting partners in public secure arenas. Verified Safe hubs in Noida West:</Text>
              <View style={styles.hudSafeHubsGrid}>
                <View style={styles.safeHubPill}><Text style={styles.safeHubPillText}>🏟️ Gaur City Ground (Free Admission)</Text></View>
                <View style={styles.safeHubPill}><Text style={styles.safeHubPillText}>☕ Starbucks Gaur City (Secure Lobby)</Text></View>
              </View>
            </View>
          </View>
        )}

        {/* CHATS DIRECTORY & ACTIVE ROOM */}
        {activeSubTab === 'chats' && (
          <View style={styles.chatsContainer}>
            {!selectedChat ? (
              // Chat conversation directory list
              <View style={{ flex: 1 }}>
                <View style={styles.searchBarBox}>
                  <View style={styles.composerSearch}>
                    <Search size={14} color="#9CA3AF" style={{ marginRight: 6 }} />
                    <TextInput 
                      placeholder="Search matched neighbors or chats..."
                      placeholderTextColor="#9CA3AF"
                      style={styles.composerSearchInput}
                    />
                  </View>
                  
                  {/* Connection bubbles row */}
                  <View style={{ gap: 4, marginTop: 10 }}>
                    <Text style={styles.chatSectionLabel}>Your Connection Matches</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row' }}>
                      {neighbors.slice(0, 3).map((n) => (
                        <TouchableOpacity
                          key={n.id}
                          onPress={() => {
                            const existingChat = conversations.find(c => c.neighbor.id === n.id);
                            if (existingChat) {
                              setSelectedChat(existingChat);
                            } else {
                              const newC = {
                                id: `c_${n.id}`,
                                neighbor: n,
                                messages: [{ id: 'm_init', sender: 'other', text: `Hi there! Let\'s plan something!`, time: '12:00 PM' }],
                                unread: false,
                                lastMessage: 'Hi there! Let\'s plan something!',
                                time: '12:00 PM'
                              };
                              setConversations(p => [...p, newC]);
                              setSelectedChat(newC);
                            }
                          }}
                          style={styles.matchProfileBubble}
                        >
                          <View style={{ position: 'relative' }}>
                            <Image source={{ uri: n.avatar }} style={styles.matchBubbleImg} />
                            <View style={styles.matchActiveDot} />
                          </View>
                          <Text style={styles.matchBubbleNameText} numberOfLines={1}>{n.name.split(' ')[0]}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </View>

                {/* Chats list */}
                <ScrollView contentContainerStyle={{ padding: 10 }} showsVerticalScrollIndicator={false}>
                  <Text style={styles.chatSectionLabel}>Recent Conversations</Text>
                  {conversations.map((chat) => (
                    <TouchableOpacity
                      key={chat.id}
                      onPress={() => {
                        setSelectedChat(chat);
                        setConversations(prev => prev.map(c => c.id === chat.id ? { ...c, unread: false } : c));
                      }}
                      style={[
                        styles.conversationRow,
                        chat.unread ? styles.conversationRowUnread : null
                      ]}
                    >
                      <View style={{ position: 'relative' }}>
                        <Image source={{ uri: chat.neighbor.avatar }} style={styles.conversationAvatar} />
                        <View style={styles.matchActiveDot} />
                      </View>
                      
                      <View style={styles.conversationBody}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Text style={styles.conversationNameText}>{chat.neighbor.name}</Text>
                          <Text style={styles.conversationTimeText}>{chat.time}</Text>
                        </View>
                        <Text style={styles.conversationLastMsgText} numberOfLines={1}>{chat.lastMessage}</Text>
                      </View>

                      {chat.unread && <View style={styles.unreadDot} />}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            ) : (
              // Chat Room Screen
              <View style={styles.chatRoomScreen}>
                <View style={styles.chatRoomHeader}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <TouchableOpacity onPress={() => setSelectedChat(null)} style={styles.backButton}>
                      <ChevronRight size={18} color="#374151" style={{ transform: [{ rotate: '180deg' }] }} />
                    </TouchableOpacity>
                    <View style={{ position: 'relative' }}>
                      <Image source={{ uri: selectedChat.neighbor.avatar }} style={styles.chatRoomAvatar} />
                      <View style={styles.chatRoomOnlineDot} />
                    </View>
                    <View style={{ alignItems: 'flex-start' }}>
                      <Text style={styles.chatRoomName} numberOfLines={1}>{selectedChat.neighbor.name}</Text>
                      <Text style={styles.chatRoomSubtitle}>Online • {selectedChat.neighbor.apartment}</Text>
                    </View>
                  </View>

                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <TouchableOpacity onPress={() => setShowInviteModal(true)} style={styles.inviteActivityButton}>
                      <Calendar size={12} color="#FFFFFF" style={{ marginRight: 4 }} />
                      <Text style={styles.inviteActivityButtonText}>Invite</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.backButton}><MoreVertical size={16} color="#6B7280" /></TouchableOpacity>
                  </View>
                </View>

                {/* Messages stream */}
                <ScrollView contentContainerStyle={styles.chatRoomMessagesList} showsVerticalScrollIndicator={false}>
                  <Text style={styles.msgDateLabel}>Mutual Connection Confirmed</Text>

                  {selectedChat.messages.map((m) => {
                    const isUser = m.sender === 'user';
                    return (
                      <View key={m.id} style={[styles.msgRow, isUser ? styles.msgRowMe : styles.msgRowOther]}>
                        <View style={[styles.msgBubbleCard, isUser ? styles.msgBubbleMe : styles.msgBubbleOther]}>
                          {m.isInvite ? (
                            <View style={{ gap: 6, minWidth: 160 }}>
                              <View style={styles.inviteCardHeader}>
                                <Calendar size={12} color="#FBBF24" />
                                <Text style={styles.inviteCardHeaderTitle}>Activity Invitation</Text>
                              </View>
                              <View style={styles.inviteCardBody}>
                                <Text style={styles.inviteCardDetailText}>Hobby: {m.inviteDetails.activity}</Text>
                                <Text style={styles.inviteCardDetailText}>Date: {m.inviteDetails.date} ({m.inviteDetails.time})</Text>
                                <Text style={styles.inviteCardDetailText}>Venue: {m.inviteDetails.venue}</Text>
                              </View>
                              <View style={[
                                styles.inviteStatusTag, 
                                m.inviteDetails.status === 'accepted' ? styles.inviteStatusTagAccepted : styles.inviteStatusTagPending
                              ]}>
                                <Text style={styles.inviteStatusTagText}>
                                  {m.inviteDetails.status === 'accepted' ? '✓ Accepted' : '⏳ Pending'}
                                </Text>
                              </View>
                            </View>
                          ) : (
                            <Text style={[styles.msgBubbleText, isUser ? styles.msgBubbleTextMe : styles.msgBubbleTextOther]}>
                              {m.text}
                            </Text>
                          )}
                          <Text style={[styles.msgTime, isUser ? styles.msgTimeMe : styles.msgTimeOther]}>{m.time}</Text>
                        </View>
                      </View>
                    );
                  })}
                </ScrollView>

                {/* Input composers */}
                <View style={styles.chatComposer}>
                  <TouchableOpacity onPress={handleVoiceRecord} style={styles.composerCircleBtn}><Mic size={16} color="#9CA3AF" /></TouchableOpacity>
                  <TouchableOpacity style={styles.composerCircleBtn}><ImageIcon size={16} color="#9CA3AF" /></TouchableOpacity>

                  <TextInput
                    value={chatMessage}
                    onChangeText={setChatMessage}
                    placeholder={`Reply to ${selectedChat.neighbor.name.split(' ')[0]}...`}
                    placeholderTextColor="#9CA3AF"
                    style={styles.composerField}
                    onSubmitEditing={sendDirectMessage}
                  />

                  <TouchableOpacity onPress={sendDirectMessage} style={styles.composerSendBtn}>
                    <Send size={14} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}

        {/* COMMUNITY CONNECTIONS GRID */}
        {activeSubTab === 'community' && (
          <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
            <View style={styles.societyDirectoryHeaderCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                <Sparkles size={14} color="#F59E0B" fill="#F59E0B" />
                <Text style={styles.dirTitleText}>Gaur City Society Directory</Text>
              </View>
              <Text style={styles.dirDescText}>Discover and join specific interest groups within Noida West with single-tap onboarding.</Text>
            </View>

            <Text style={styles.sectionHeading}>Society Sub-Communities</Text>
            <View style={styles.subGroupsGrid}>
              <View style={styles.subGroupMiniCard}>
                <Text style={{ fontSize: 20 }}>🏏</Text>
                <Text style={styles.subGroupCardTitle} numberOfLines={1}>Gaur City Cricket League</Text>
                <Text style={styles.subGroupCardDesc}>48 Members • 3 active games</Text>
                <TouchableOpacity onPress={() => Alert.alert('Joined', 'Successfully joined the Noida West Cricket League!')} style={styles.subGroupJoinBtn}>
                  <Text style={styles.subGroupJoinBtnText}>Join Group</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.subGroupMiniCard}>
                <Text style={{ fontSize: 20 }}>🚴</Text>
                <Text style={styles.subGroupCardTitle} numberOfLines={1}>Noida Weekend Riders</Text>
                <Text style={styles.subGroupCardDesc}>120 Members • Ride on Sunday</Text>
                <TouchableOpacity onPress={() => Alert.alert('Joined', 'Successfully joined Noida Weekend Riders!')} style={styles.subGroupJoinBtn}>
                  <Text style={styles.subGroupJoinBtnText}>Join Group</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.sectionHeading}>Sports Enthusiasts Nearby</Text>
            <View style={{ gap: 8 }}>
              {neighbors.map(n => (
                <View key={n.id} style={styles.sportNeighborListItem}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <Image source={{ uri: n.avatar }} style={styles.miniListAvatar} />
                    <View style={{ alignItems: 'flex-start' }}>
                      <Text style={styles.miniListNameText}>{n.name}</Text>
                      <Text style={styles.miniListDescText}>{n.profession} • {n.distance}</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => setActiveProfile(n)} style={styles.miniListConnectBtn}>
                    <Text style={styles.miniListConnectBtnText}>View Connect</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </ScrollView>
        )}

        {/* PRIVACY & SAFETY */}
        {activeSubTab === 'privacy' && (
          <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
            {/* Verification card */}
            <View style={styles.verificationStatusCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <ShieldCheck size={22} color="#A7F3D0" />
                <Text style={styles.verificationTitle}>Your Safety Verification Status</Text>
              </View>

              <View style={styles.idStatusRow}>
                <View style={{ alignItems: 'flex-start' }}>
                  <Text style={styles.idStatusLabel}>Government ID Status</Text>
                  <Text style={styles.idStatusVal}>✓ Aadhaar Card Verified</Text>
                </View>
                <View style={styles.approvedPill}><Text style={styles.approvedPillText}>Approved</Text></View>
              </View>

              <View style={{ flexDirection: 'row', gap: 6, marginTop: 12 }}>
                <Info size={12} color="#93C5FD" style={{ marginTop: 2 }} />
                <Text style={styles.idDisclaimerText}>Verification badges are visible only on neighborhood matching cards. No actual government ID data is shared with others.</Text>
              </View>
            </View>

            {/* Toggle options */}
            <View style={styles.privacySwitchesCard}>
              <Text style={styles.privacySwitchesHeading}>Privacy Preferences</Text>
              
              <View style={styles.switchRow}>
                <View style={{ alignItems: 'flex-start' }}>
                  <Text style={styles.switchLabelTitle}>Show Distance</Text>
                  <Text style={styles.switchLabelDesc}>Let neighbors see relative distance in km</Text>
                </View>
                <Switch
                  value={showDistanceToggle}
                  onValueChange={setShowDistanceToggle}
                  trackColor={{ false: '#767577', true: '#BFDBFE' }}
                  thumbColor={showDistanceToggle ? '#2563EB' : '#f4f3f4'}
                />
              </View>

              <View style={styles.switchRow}>
                <View style={{ alignItems: 'flex-start' }}>
                  <Text style={styles.switchLabelTitle}>Show Profession</Text>
                  <Text style={styles.switchLabelDesc}>Display current job title on matching cards</Text>
                </View>
                <Switch
                  value={showProfessionToggle}
                  onValueChange={setShowProfessionToggle}
                  trackColor={{ false: '#767577', true: '#BFDBFE' }}
                  thumbColor={showProfessionToggle ? '#2563EB' : '#f4f3f4'}
                />
              </View>

              <View style={styles.switchRow}>
                <View style={{ alignItems: 'flex-start' }}>
                  <Text style={[styles.switchLabelTitle, { color: '#EF4444' }]}>Invisible Ghost Mode</Text>
                  <Text style={styles.switchLabelDesc}>Hide your profile from swipe stacks temporarily</Text>
                </View>
                <Switch
                  value={ghostModeToggle}
                  onValueChange={setGhostModeToggle}
                  trackColor={{ false: '#767577', true: '#BFDBFE' }}
                  thumbColor={ghostModeToggle ? '#2563EB' : '#f4f3f4'}
                />
              </View>
            </View>

            {/* Safety Toolkit SOS */}
            <View style={styles.safetySosCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <ShieldCheck size={16} color="#991B1B" />
                <Text style={styles.safetySosHeading}>Women & Community Safety Toolkit</Text>
              </View>
              <Text style={styles.safetySosDesc}>NUKKD provides built-in safety blocks. If you ever feel uncomfortable, use the quick actions below to lock down your communications or trigger SOS alerts.</Text>
              
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                <TouchableOpacity onPress={() => Alert.alert('SOS Active', 'SOS Triggered successfully! Gaur City Security team and Greater Noida West policing desk notified.')} style={styles.sosAlertBtn}>
                  <Text style={styles.sosAlertBtnText}>🚨 Emergency SOS</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => Alert.alert('Blocked', 'User blocklist updated.')} style={styles.sosBlockBtn}>
                  <Text style={styles.sosBlockBtnText}>🚫 Report / Block</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        )}

      </View>

      {/* EXPANDED PROFILE VIEWER OVERLAY */}
      {activeProfile && (
        <View style={styles.profileDetailScreen}>
          <View style={styles.chatRoomHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={() => setActiveProfile(null)} style={styles.backButton}>
                <ChevronRight size={18} color="#374151" style={{ transform: [{ rotate: '180deg' }] }} />
              </TouchableOpacity>
              <Text style={styles.chatRoomName}>Neighbor Profile Detail</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={{ paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
            <View style={styles.profileDetailHeroBox}>
              <Image source={{ uri: activeProfile.avatar }} style={styles.profileDetailHeroImg} />
              <View style={styles.bannerOverlayShading} />
              
              <View style={styles.profileHeroInfo}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.profileHeroTitle}>{activeProfile.name}, {activeProfile.age}</Text>
                  {activeProfile.isVerified && <View style={styles.profileHeroCheck}><ShieldCheck size={12} color="#FFFFFF" /></View>}
                </View>
                <Text style={styles.profileHeroSubtitle}>{activeProfile.profession} • {activeProfile.apartment}</Text>
              </View>
            </View>

            <View style={styles.profileDetailBody}>
              {/* Score bar */}
              <View style={styles.profileScoreCard}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 4 }}>
                  <Text style={styles.scoreLabel}>Trust Score</Text>
                  <Text style={styles.scoreValActive}>{activeProfile.activityScore}% Compatibility</Text>
                </View>
                <View style={styles.scoreProgressTrack}>
                  <View style={[styles.scoreProgressBar, { width: `${activeProfile.activityScore}%` }]} />
                </View>
                <Text style={styles.scoreBadgeFoot}>🎯 Same Society member • Active in {activeProfile.communities.length} groups</Text>
              </View>

              {/* Bio */}
              <Text style={styles.sectionHeadingMini}>Neighborhood Bio</Text>
              <View style={styles.profileCardDesc}><Text style={styles.profileBioPara}>"{activeProfile.bio}"</Text></View>

              {/* Hobbies */}
              <Text style={styles.sectionHeadingMini}>Hobby Interests</Text>
              <View style={styles.pillGrid}>
                {activeProfile.interests.map((int, i) => (
                  <View key={i} style={styles.specPill}><Text style={styles.specPillText}>{int}</Text></View>
                ))}
              </View>

              {/* Groups */}
              <Text style={styles.sectionHeadingMini}>Active Communities Joined</Text>
              <View style={{ gap: 6 }}>
                {activeProfile.communities.map((c, i) => (
                  <View key={i} style={styles.groupTileRow}>
                    <Users size={14} color="#2563EB" style={{ marginRight: 6 }} />
                    <Text style={styles.groupTileText}>{c}</Text>
                  </View>
                ))}
              </View>

              {/* Achievements Badges */}
              <Text style={styles.sectionHeadingMini}>Neighborhood Badges</Text>
              <View style={styles.pillGrid}>
                {activeProfile.achievements.map((ach, i) => (
                  <View key={i} style={styles.badgeLabelMini}>
                    <Award size={12} color="#D97706" style={{ marginRight: 3 }} />
                    <Text style={styles.badgeLabelMiniText}>{ach}</Text>
                  </View>
                ))}
              </View>

              {/* Meta details list */}
              <View style={styles.profileMetaList}>
                {activeProfile.college && <Text style={styles.metaRowText}>🎓 College: <Text style={{ color: '#111827' }}>{activeProfile.college}</Text></Text>}
                {activeProfile.company && <Text style={styles.metaRowText}>🏢 Company: <Text style={{ color: '#111827' }}>{activeProfile.company}</Text></Text>}
                <Text style={styles.metaRowText}>🗣️ Languages: <Text style={{ color: '#111827' }}>{activeProfile.languages.join(', ')}</Text></Text>
              </View>
            </View>
          </ScrollView>

          {/* Sticky view Connect button */}
          <View style={styles.stickyFooterRow}>
            <TouchableOpacity 
              onPress={() => {
                const existingChat = conversations.find(c => c.neighbor.id === activeProfile.id);
                if (existingChat) {
                  setSelectedChat(existingChat);
                } else {
                  const newC = {
                    id: `c_${activeProfile.id}`,
                    neighbor: activeProfile,
                    messages: [{ id: 'm_init', sender: 'other', text: `Hi there! I saw your profile and wanted to connect!`, time: '12:00 PM' }],
                    unread: false,
                    lastMessage: 'Hi there! I saw your profile and wanted to connect!',
                    time: '12:00 PM'
                  };
                  setConversations(p => [...p, newC]);
                  setSelectedChat(newC);
                }
                setActiveSubTab('chats');
                setActiveProfile(null);
              }} 
              style={styles.connectMainBtn}
            >
              <Text style={styles.connectMainBtnText}>💬 Say Hello & Connect</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => Alert.alert('Shared', `Alerted ${activeProfile.name}. We shared your connection profile.`)} style={styles.shareProfileSquareBtn}>
              <Share2 size={18} color="#4B5563" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* MATCH DELIGHT SHIELD OVERLAY */}
      {matchUser && (
        <View style={styles.delightScreen}>
          <ScrollView contentContainerStyle={styles.delightScroll} showsVerticalScrollIndicator={false}>
            
            <View style={styles.delightSparkleIcon}>
              <Sparkles size={32} color="#FFFFFF" fill="#FFFFFF" />
              <View style={styles.delightBadgeNew}><Text style={styles.delightBadgeNewText}>New</Text></View>
            </View>

            <Text style={styles.delightTitle}>🎉 It's a Connection!</Text>
            <Text style={styles.delightDesc}>Both of you accepted to connect as Noida West neighbors.</Text>

            {/* Overlapping Avatars */}
            <View style={styles.avatarsRowOverlay}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80' }} style={styles.delightAvatarItem} />
              <Image source={{ uri: matchUser.avatar }} style={[styles.delightAvatarItem, { marginLeft: -24 }]} />
            </View>

            {/* Info ticket */}
            <View style={styles.delightTicketCard}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 6 }}>
                <Text style={styles.ticketLabel}>GAUR CITY COOPERATIVE</Text>
                <Text style={styles.ticketLabelRight}>100% CONSENT</Text>
              </View>
              <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: 8 }} />
              <Text style={styles.ticketQuestion}>{matchUser.name} is looking to plan:</Text>
              <View style={styles.pillGrid}>
                {matchUser.interests.slice(0, 3).map((item, idx) => (
                  <View key={idx} style={styles.ticketHobbyPill}><Text style={styles.ticketHobbyText}>{item}</Text></View>
                ))}
              </View>
            </View>

          </ScrollView>

          <View style={styles.delightFooterRow}>
            <TouchableOpacity
              onPress={() => {
                const existingChat = conversations.find(c => c.neighbor.id === matchUser.id);
                if (existingChat) {
                  setSelectedChat(existingChat);
                }
                setActiveSubTab('chats');
                setMatchUser(null);
              }}
              style={styles.delightPrimaryBtn}
            >
              <Text style={styles.delightPrimaryBtnText}>💬 Start Chat Conversation</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                const existingChat = conversations.find(c => c.neighbor.id === matchUser.id);
                if (existingChat) {
                  setSelectedChat(existingChat);
                }
                setShowInviteModal(true);
                setMatchUser(null);
              }}
              style={styles.delightSecondaryBtn}
            >
              <Text style={styles.delightSecondaryBtnText}>📅 Invite for Activity Directly</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => {
                setMatchUser(null);
                nextCard();
              }}
              style={{ paddingVertical: 10, alignItems: 'center' }}
            >
              <Text style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 'bold' }}>Continue Discovering Locals</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* INVITE ACTIVITY BOTTOM SHEET */}
      {showInviteModal && selectedChat && (
        <View style={styles.sheetOverlay}>
          <TouchableOpacity onPress={() => setShowInviteModal(false)} style={styles.sheetBackdrop} />
          <View style={styles.sheetContent}>
            <View style={styles.grabHandle} />
            <View style={styles.sheetHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Calendar size={18} color="#2563EB" />
                <Text style={styles.sheetTitle}>Plan Nearby Activity</Text>
              </View>
              <TouchableOpacity onPress={() => setShowInviteModal(false)} style={styles.backButton}>
                <X size={16} color="#6B7280" />
              </TouchableOpacity>
            </View>

            {/* Custom activity pick */}
            <Text style={styles.inputTitleLabel}>Choose Activity Sport or Hobby</Text>
            <View style={styles.inviteHobbySelectorGrid}>
              {['🏏 Cricket', '⚽ Football', '☕ Coffee Meet', '🎬 Movie Goer', '🏸 Badminton', '🏋️ Gym Workout', '🚴 Cycling Ride', '📚 Book Club', '🐶 Dog Walk'].map((act) => (
                <TouchableOpacity
                  key={act}
                  onPress={() => setInviteActivity(act)}
                  style={[
                    styles.inviteHobbyBtn,
                    inviteActivity === act ? styles.inviteHobbyBtnActive : null
                  ]}
                >
                  <Text style={[styles.inviteHobbyText, inviteActivity === act ? styles.inviteHobbyTextActive : null]}>{act}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Date time fields */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputTitleLabel}>Date</Text>
                <TextInput
                  value={inviteDate}
                  onChangeText={setInviteDate}
                  placeholder="2026-07-04"
                  placeholderTextColor="#9CA3AF"
                  style={styles.sheetTextInput}
                />
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputTitleLabel}>Time Slot</Text>
                <TextInput
                  value={inviteTime}
                  onChangeText={setInviteTime}
                  placeholder="07:30 AM"
                  placeholderTextColor="#9CA3AF"
                  style={styles.sheetTextInput}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputTitleLabel}>Venue spot location</Text>
              <TextInput
                value={inviteLoc}
                onChangeText={setInviteLoc}
                placeholder="e.g. Gaur City Sports Court"
                placeholderTextColor="#9CA3AF"
                style={styles.sheetTextInput}
              />
            </View>

            <TouchableOpacity onPress={sendActivityInvite} style={styles.sendInviteSubmitBtn}>
              <Text style={styles.sendInviteSubmitBtnText}>Send Invitation Card</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* --- BOTTOM SUB-NAVIGATION BAR --- */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity onPress={() => { setActiveSubTab('discover'); setActiveProfile(null); }} style={styles.tabBarItem}>
          <Compass size={20} color={activeSubTab === 'discover' ? '#2563EB' : '#9CA3AF'} />
          <Text style={[styles.tabBarItemText, activeSubTab === 'discover' ? styles.tabBarItemTextActive : null]}>Swipe Stack</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { setActiveSubTab('map'); setActiveProfile(null); }} style={styles.tabBarItem}>
          <Compass size={20} color={activeSubTab === 'map' ? '#2563EB' : '#9CA3AF'} style={{ transform: [{ rotate: '45deg' }] }} />
          <Text style={[styles.tabBarItemText, activeSubTab === 'map' ? styles.tabBarItemTextActive : null]}>Map Radar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { setActiveSubTab('chats'); setActiveProfile(null); }} style={styles.tabBarItem}>
          <View style={{ position: 'relative' }}>
            <MessageSquare size={20} color={activeSubTab === 'chats' ? '#2563EB' : '#9CA3AF'} />
            {conversations.some(c => c.unread) && <View style={styles.badgeRedDot} />}
          </View>
          <Text style={[styles.tabBarItemText, activeSubTab === 'chats' ? styles.tabBarItemTextActive : null]}>Chats</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { setActiveSubTab('community'); setActiveProfile(null); }} style={styles.tabBarItem}>
          <Users size={20} color={activeSubTab === 'community' ? '#2563EB' : '#9CA3AF'} />
          <Text style={[styles.tabBarItemText, activeSubTab === 'community' ? styles.tabBarItemTextActive : null]}>Groups</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { setActiveSubTab('privacy'); setActiveProfile(null); }} style={styles.tabBarItem}>
          <ShieldCheck size={20} color={activeSubTab === 'privacy' ? '#2563EB' : '#9CA3AF'} />
          <Text style={[styles.tabBarItemText, activeSubTab === 'privacy' ? styles.tabBarItemTextActive : null]}>Privacy</Text>
        </TouchableOpacity>
      </View>

      {/* FILTER DRAWER BOTTOM OVERLAY */}
      {showFilters && (
        <View style={styles.sheetOverlay}>
          <TouchableOpacity onPress={() => setShowFilters(false)} style={styles.sheetBackdrop} />
          <View style={styles.sheetContent}>
            <View style={styles.grabHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Matching Filters</Text>
              <TouchableOpacity onPress={() => { setDistanceRange(5); setVerifiedOnly(false); setSelectedInterestFilter('All'); setShowFilters(false); }}>
                <Text style={styles.resetTextLink}>Reset All</Text>
              </TouchableOpacity>
            </View>

            {/* Radius selection simulation with buttons */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputTitleLabel}>Distance range radius: {distanceRange} km</Text>
              <View style={{ flexDirection: 'row', gap: 6, marginTop: 4 }}>
                {[3, 5, 10, 15].map((val) => (
                  <TouchableOpacity 
                    key={val}
                    onPress={() => setDistanceRange(val)}
                    style={[styles.miniValueBtn, distanceRange === val ? styles.miniValueBtnActive : null]}
                  >
                    <Text style={[styles.miniValueBtnText, distanceRange === val ? styles.miniValueBtnTextActive : null]}>{val}km</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.filterMetaDescText}>Restricts matches to Gaur City and surrounding Greater Noida West area.</Text>
            </View>

            {/* Verified users preference */}
            <View style={styles.filterBlockToggleRow}>
              <View style={{ flex: 1, alignItems: 'flex-start' }}>
                <Text style={styles.filterToggleTitleText}>Only Verified Neighbors</Text>
                <Text style={styles.filterToggleDescText}>Match only with Aadhaar Card verified accounts.</Text>
              </View>
              <Switch
                value={verifiedOnly}
                onValueChange={setVerifiedOnly}
                trackColor={{ false: '#767577', true: '#BFDBFE' }}
                thumbColor={verifiedOnly ? '#2563EB' : '#f4f3f4'}
              />
            </View>

            {/* Age filters */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputTitleLabel}>Age Range Preferences</Text>
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 4 }}>
                <View style={styles.ageSelectorCard}>
                  <Text style={styles.ageSelectorCardLabel}>Min Age</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <TouchableOpacity onPress={() => setMinAge(p => Math.max(18, p - 1))} style={styles.mathMiniBtn}><Text style={styles.mathMiniBtnText}>-</Text></TouchableOpacity>
                    <Text style={styles.ageValueNumText}>{minAge}</Text>
                    <TouchableOpacity onPress={() => setMinAge(p => Math.min(maxAge - 1, p + 1))} style={styles.mathMiniBtn}><Text style={styles.mathMiniBtnText}>+</Text></TouchableOpacity>
                  </View>
                </View>

                <View style={styles.ageSelectorCard}>
                  <Text style={styles.ageSelectorCardLabel}>Max Age</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <TouchableOpacity onPress={() => setMaxAge(p => Math.max(minAge + 1, p - 1))} style={styles.mathMiniBtn}><Text style={styles.mathMiniBtnText}>-</Text></TouchableOpacity>
                    <Text style={styles.ageValueNumText}>{maxAge}</Text>
                    <TouchableOpacity onPress={() => setMaxAge(p => Math.min(80, p + 1))} style={styles.mathMiniBtn}><Text style={styles.mathMiniBtnText}>+</Text></TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>

            <TouchableOpacity onPress={() => setShowFilters(false)} style={styles.applyFilterSubmitBtn}>
              <Text style={styles.applyFilterSubmitBtnText}>Apply Matching Filters</Text>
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
    backgroundColor: '#FAFBFD',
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
  headerLabel: {
    fontSize: 8.5,
    fontWeight: '900',
    color: '#D97706',
    textTransform: 'uppercase',
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '950',
    color: '#111827',
  },
  safeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 3,
  },
  safeBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#059669',
  },
  discoverContainer: {
    flex: 1,
    padding: 16,
  },
  tagChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    marginLeft: 6,
    height: 28,
    justifyContent: 'center',
  },
  tagChipActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  tagChipText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  tagChipTextActive: {
    color: '#FFFFFF',
  },
  deckContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  neighborCard: {
    width: width - 32,
    height: '92%',
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardCoverGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  cardTopRow: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  distLabel: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  distText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#2563EB',
  },
  miniVerifiedCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineDotIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  dotGreen: {
    backgroundColor: '#10B981',
  },
  dotGray: {
    backgroundColor: '#9CA3AF',
  },
  compatibilityBanner: {
    position: 'absolute',
    bottom: 126,
    left: 12,
    right: 12,
    backgroundColor: 'rgba(30,58,138,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 8.5,
    fontWeight: '900',
    color: '#93C5FD',
  },
  scoreDescText: {
    fontSize: 9,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  cardInfoBlock: {
    position: 'absolute',
    bottom: 0,
    insetX: 0,
    backgroundColor: '#FFFFFF',
    padding: 14,
    alignItems: 'flex-start',
  },
  neighborNameAge: {
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
  },
  neighborSubDetails: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 2,
  },
  neighborBioText: {
    fontSize: 11,
    color: '#4B5563',
    lineHeight: 15,
    marginTop: 6,
    textAlign: 'left',
  },
  interestRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 8,
  },
  miniInterestPill: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  miniInterestText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  emptySwiperBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    width: width - 32,
  },
  emptySwiperIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptySwiperTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#111827',
  },
  emptySwiperDesc: {
    fontSize: 10,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 14,
  },
  resetFiltersBtn: {
    marginTop: 18,
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
  },
  resetFiltersBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  swiperControlsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginTop: 10,
  },
  controlCircleBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  mapRadarView: {
    flex: 1,
    position: 'relative',
  },
  mapRadarCanvas: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FAFBFD',
  },
  radarRingOuter: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 320,
    height: 320,
    borderRadius: 160,
    borderWidth: 1.5,
    borderColor: '#DBEAFE',
    marginLeft: -160,
    marginTop: -160,
  },
  radarRingMid: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1.5,
    borderColor: '#EFF6FF',
    marginLeft: -110,
    marginTop: -110,
  },
  radarRingInner: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: '#EFF6FF',
    marginLeft: -60,
    marginTop: -60,
  },
  mapRoadHorizontal: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: '#E5E7EB',
    marginTop: -2,
  },
  mapRoadVertical: {
    position: 'absolute',
    left: '50%',
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#E5E7EB',
    marginLeft: -2,
  },
  mapUserCenterPin: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    alignItems: 'center',
    marginLeft: -48,
    marginTop: -28,
    width: 96,
  },
  mapUserIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    position: 'relative',
  },
  userActiveDot: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  mapUserLabelText: {
    fontSize: 7.5,
    fontWeight: '900',
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 1,
    marginTop: 2,
  },
  mapNeighborPin: {
    position: 'absolute',
    alignItems: 'center',
  },
  mapPinAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: '#2563EB',
    backgroundColor: '#F3F4F6',
  },
  mapPinScoreBadge: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    backgroundColor: '#2563EB',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 6,
  },
  mapPinScoreText: {
    fontSize: 7.5,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  mapPinLabel: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 2,
    maxWidth: 68,
    alignItems: 'center',
  },
  mapPinLabelName: {
    fontSize: 8.5,
    fontWeight: '900',
    color: '#111827',
  },
  mapPinLabelDist: {
    fontSize: 7.5,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  mapRadarHud: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 20,
  },
  hudCountTag: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  hudCountTagText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  recalBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  recalBtnText: {
    fontSize: 9,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  mapRadarFooterCard: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
    zIndex: 20,
    alignItems: 'flex-start',
  },
  hudFooterTitleText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#065F46',
  },
  hudFooterDescText: {
    fontSize: 9,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'left',
  },
  hudSafeHubsGrid: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 6,
  },
  safeHubPill: {
    flex: 1,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: 6,
    borderRadius: 10,
  },
  safeHubPillText: {
    fontSize: 7.5,
    color: '#1E3A8A',
    fontWeight: 'bold',
  },
  chatsContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  searchBarBox: {
    backgroundColor: '#FAFBFD',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    padding: 12,
  },
  composerSearch: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  composerSearchInput: {
    flex: 1,
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  chatSectionLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  matchProfileBubble: {
    alignItems: 'center',
    marginRight: 14,
  },
  matchBubbleImg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  matchActiveDot: {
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
  matchBubbleNameText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 2,
  },
  conversationRow: {
    flexDirection: 'row',
    padding: 10,
    borderRadius: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  conversationRowUnread: {
    backgroundColor: '#EFF6FF',
  },
  conversationAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  conversationBody: {
    flex: 1,
    marginLeft: 10,
  },
  conversationNameText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'left',
  },
  conversationTimeText: {
    fontSize: 8.5,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  conversationLastMsgText: {
    fontSize: 10.5,
    color: '#6B7280',
    fontWeight: 'bold',
    marginTop: 2,
    textAlign: 'left',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
    marginLeft: 6,
  },
  chatRoomScreen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  chatRoomHeader: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  chatRoomAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  chatRoomOnlineDot: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  chatRoomName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  chatRoomSubtitle: {
    fontSize: 8.5,
    color: '#10B981',
    fontWeight: 'bold',
  },
  inviteActivityButton: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inviteActivityButtonText: {
    fontSize: 9.5,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  chatRoomMessagesList: {
    padding: 12,
  },
  msgDateLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'black',
    textTransform: 'uppercase',
    alignSelf: 'center',
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginBottom: 12,
  },
  msgRow: {
    flexDirection: 'row',
    marginVertical: 4,
    width: '100%',
  },
  msgRowMe: {
    justifyContent: 'flex-end',
  },
  msgRowOther: {
    justifyContent: 'flex-start',
  },
  msgBubbleCard: {
    padding: 10,
    borderRadius: 14,
    maxWidth: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  msgBubbleMe: {
    backgroundColor: '#2563EB',
    borderBottomRightRadius: 0,
  },
  msgBubbleOther: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 0,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  inviteCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.15)',
    paddingBottom: 4,
  },
  inviteCardHeaderTitle: {
    fontSize: 9,
    fontWeight: '900',
    color: '#FDE68A',
    textTransform: 'uppercase',
  },
  inviteCardBody: {
    alignItems: 'flex-start',
    gap: 2,
  },
  inviteCardDetailText: {
    fontSize: 9.5,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  inviteStatusTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  inviteStatusTagAccepted: {
    backgroundColor: '#10B981',
  },
  inviteStatusTagPending: {
    backgroundColor: '#F59E0B',
  },
  inviteStatusTagText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  msgBubbleText: {
    fontSize: 11.5,
    lineHeight: 15,
    textAlign: 'left',
  },
  msgBubbleTextMe: {
    color: '#FFFFFF',
  },
  msgBubbleTextOther: {
    color: '#374151',
  },
  msgTime: {
    fontSize: 7.5,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  msgTimeMe: {
    color: '#93C5FD',
  },
  msgTimeOther: {
    color: '#9CA3AF',
  },
  chatComposer: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 6,
  },
  composerCircleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  composerField: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 36,
    fontSize: 11,
    color: '#374151',
  },
  composerSendBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  societyDirectoryHeaderCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    alignItems: 'flex-start',
  },
  dirTitleText: {
    fontSize: 11.5,
    fontWeight: '900',
    color: '#2563EB',
  },
  dirDescText: {
    fontSize: 9,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'left',
  },
  subGroupsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  subGroupMiniCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 12,
    alignItems: 'flex-start',
  },
  subGroupCardTitle: {
    fontSize: 10.5,
    fontWeight: '900',
    color: '#111827',
    marginTop: 4,
  },
  subGroupCardDesc: {
    fontSize: 8,
    color: '#9CA3AF',
    marginTop: 1,
  },
  subGroupJoinBtn: {
    marginTop: 8,
    backgroundColor: '#EFF6FF',
    paddingVertical: 4,
    width: '100%',
    borderRadius: 6,
    alignItems: 'center',
  },
  subGroupJoinBtnText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  sportNeighborListItem: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  miniListAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  miniListNameText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
  },
  miniListDescText: {
    fontSize: 8.5,
    color: '#6B7280',
  },
  miniListConnectBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  miniListConnectBtnText: {
    fontSize: 8.5,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  verificationStatusCard: {
    backgroundColor: '#1E3A8A',
    borderRadius: 24,
    padding: 14,
  },
  verificationTitle: {
    fontSize: 12.5,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  idStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 10,
  },
  idStatusLabel: {
    fontSize: 8,
    color: '#93C5FD',
    fontWeight: 'bold',
  },
  idStatusVal: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 2,
  },
  approvedPill: {
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  approvedPillText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  idDisclaimerText: {
    fontSize: 8.5,
    color: '#93C5FD',
    lineHeight: 12,
    flex: 1,
    textAlign: 'left',
  },
  privacySwitchesCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    marginTop: 16,
  },
  privacySwitchesHeading: {
    fontSize: 11,
    fontWeight: '950',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  switchLabelTitle: {
    fontSize: 11.5,
    fontWeight: '900',
    color: '#1F2937',
  },
  switchLabelDesc: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 1,
  },
  safetySosCard: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    borderRadius: 24,
    padding: 14,
    marginTop: 16,
    alignItems: 'flex-start',
  },
  safetySosHeading: {
    fontSize: 11.5,
    fontWeight: '900',
    color: '#991B1B',
  },
  safetySosDesc: {
    fontSize: 9.5,
    color: '#991B1B',
    lineHeight: 13,
    textAlign: 'left',
    marginTop: 4,
  },
  sosAlertBtn: {
    flex: 1,
    backgroundColor: '#DC2626',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  sosAlertBtnText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  sosBlockBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  sosBlockBtnText: {
    fontSize: 10,
    color: '#B91C1C',
    fontWeight: 'bold',
  },
  bottomTabBar: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 4,
  },
  tabBarItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBarItemText: {
    fontSize: 8.5,
    color: '#9CA3AF',
    fontWeight: 'black',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  tabBarItemTextActive: {
    color: '#2563EB',
  },
  badgeRedDot: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF4444',
  },
  profileDetailScreen: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F8FAFC',
    zIndex: 999,
  },
  profileDetailHeroBox: {
    height: 240,
    position: 'relative',
    backgroundColor: '#0F172A',
  },
  profileDetailHeroImg: {
    width: '100%',
    height: '100%',
  },
  bannerOverlayShading: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  profileHeroInfo: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    right: 14,
    alignItems: 'flex-start',
  },
  profileHeroTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  profileHeroCheck: {
    padding: 2,
    backgroundColor: '#2563EB',
    borderRadius: 10,
  },
  profileHeroSubtitle: {
    fontSize: 11,
    color: '#93C5FD',
    fontWeight: 'bold',
  },
  profileDetailBody: {
    padding: 14,
  },
  profileScoreCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 12,
    alignItems: 'flex-start',
  },
  scoreLabel: {
    fontSize: 8.5,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  scoreValActive: {
    fontSize: 10,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  scoreProgressTrack: {
    height: 6,
    width: '100%',
    backgroundColor: '#F3F4F6',
    borderRadius: 3,
    marginVertical: 6,
  },
  scoreProgressBar: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 3,
  },
  scoreBadgeFoot: {
    fontSize: 8.5,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  sectionHeadingMini: {
    fontSize: 9.5,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginTop: 14,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  profileCardDesc: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 12,
    width: '100%',
  },
  profileBioPara: {
    fontSize: 11,
    color: '#374151',
    lineHeight: 15,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  pillGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  specPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  specPillText: {
    fontSize: 10.5,
    color: '#4B5563',
    fontWeight: 'bold',
  },
  groupTileRow: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupTileText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  badgeLabelMini: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeLabelMiniText: {
    fontSize: 8.5,
    fontWeight: '900',
    color: '#D97706',
    textTransform: 'uppercase',
  },
  profileMetaList: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 10,
    marginTop: 14,
    gap: 4,
    alignItems: 'flex-start',
  },
  metaRowText: {
    fontSize: 10.5,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  stickyFooterRow: {
    position: 'absolute',
    bottom: 0,
    insetX: 0,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  connectMainBtn: {
    flex: 1,
    height: 40,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectMainBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  shareProfileSquareBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  delightScreen: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0F172AD0',
    zIndex: 9999,
    padding: 16,
  },
  delightScroll: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  delightSparkleIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#3B82F6',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 16,
  },
  delightBadgeNew: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 6,
  },
  delightBadgeNewText: {
    fontSize: 7.5,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  delightTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  delightDesc: {
    fontSize: 11,
    color: '#93C5FD',
    marginTop: 4,
    paddingHorizontal: 20,
    textAlign: 'center',
  },
  avatarsRowOverlay: {
    flexDirection: 'row',
    marginVertical: 20,
  },
  delightAvatarItem: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
  },
  delightTicketCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 24,
    padding: 14,
    width: '100%',
    alignItems: 'flex-start',
  },
  ticketLabel: {
    fontSize: 8.5,
    color: '#93C5FD',
    fontWeight: 'bold',
  },
  ticketLabelRight: {
    fontSize: 8.5,
    color: '#A7F3D0',
    fontWeight: 'bold',
  },
  ticketQuestion: {
    fontSize: 11.5,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  ticketHobbyPill: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  ticketHobbyText: {
    fontSize: 9.5,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  delightFooterRow: {
    gap: 8,
    paddingBottom: 16,
  },
  delightPrimaryBtn: {
    height: 48,
    backgroundColor: '#2563EB',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  delightPrimaryBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  delightSecondaryBtn: {
    height: 44,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  delightSecondaryBtnText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  sheetOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 99999,
    justifyContent: 'flex-end',
  },
  sheetBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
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
  resetTextLink: {
    fontSize: 11,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  miniValueBtn: {
    flex: 1,
    height: 32,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniValueBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  miniValueBtnText: {
    fontSize: 10.5,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  miniValueBtnTextActive: {
    color: '#FFFFFF',
  },
  filterMetaDescText: {
    fontSize: 8.5,
    color: '#9CA3AF',
    marginTop: 4.5,
  },
  filterBlockToggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterToggleTitleText: {
    fontSize: 11.5,
    fontWeight: '900',
    color: '#1F2937',
  },
  filterToggleDescText: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 1,
  },
  ageSelectorCard: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    padding: 10,
    alignItems: 'flex-start',
  },
  ageSelectorCardLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  mathMiniBtn: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mathMiniBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  ageValueNumText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  applyFilterSubmitBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  applyFilterSubmitBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  inviteHobbySelectorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  inviteHobbyBtn: {
    width: (width - 40 - 10) / 3,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteHobbyBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  inviteHobbyText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  inviteHobbyTextActive: {
    color: '#FFFFFF',
  },
  sendInviteSubmitBtn: {
    height: 46,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  sendInviteSubmitBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  }
});
