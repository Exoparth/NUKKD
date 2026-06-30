import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Animated,
} from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { Camera, MapPin, Search, ChevronRight, Check, X } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const PRESET_AVATARS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBrRFjVddBM-nlo8J-KcQ3dJLTWiNQi7EkZGO5Lyg4gpWhv-eRULQgYqpAZuz4xiOU_tlPcZTbCw-OC_iiisgTQyCCS9VCflESI3W4pXzBTmIE1dn7hAfdH42k2cuTdeZoGNV0s8dwFWUxrEluTxDdeT-0-gvpCxoX75OfyTEE0VNCWp9ZvJtNd_ozLPxPc5frcc9xsvPQ7UFT7xbmHzocy4RDfPq42sfLgdXbu9p8lJM75cjdy-ylf9HLPAGAx-PqMQymbzJjUaN0',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
];

const MOCK_NEIGHBORHOODS = [
  { name: 'Crescent Creek Neighborhood', postalCode: '94025', count: '142 neighbors active' },
  { name: 'Green Hills West', postalCode: '90024', count: '89 neighbors active' },
  { name: 'Pine Creek Heights', postalCode: '94043', count: '215 neighbors active' },
  { name: 'Sunnyvale Corners', postalCode: '94087', count: '310 neighbors active' },
  { name: 'Oakridge Block 12', postalCode: '30309', count: '78 neighbors active' },
];

const INTERESTS = [
  { id: 'events', label: 'Block Parties & BBQ', icon: '🍔', category: 'Events' },
  { id: 'gardening', label: 'Gardening & Greenery', icon: '🌿', category: 'Hobby' },
  { id: 'pets', label: 'Pet Playdates & Advice', icon: '🐾', category: 'Pets' },
  { id: 'recommendations', label: 'Local Handyman & Help', icon: '🛠️', category: 'Services' },
  { id: 'sports', label: 'Sports & Active Groups', icon: '🚲', category: 'Hobby' },
  { id: 'bookclub', label: 'Book Clubs & Coffee', icon: '📚', category: 'Hobby' },
  { id: 'buysell', label: 'Garage Sales & Trade', icon: '📦', category: 'Services' },
  { id: 'safety', label: 'Neighborhood Watch', icon: '🛡️', category: 'Safety' },
  { id: 'parenting', label: 'Parenting Groups', icon: '👶', category: 'Family' },
  { id: 'boardgames', label: 'Board Games & Trivia', icon: '🎲', category: 'Hobby' },
];

export default function ProfileSetup({
  currentSubStep,
  setSubStep,
  userData,
  onUpdate,
  onComplete,
}) {
  // Profile Step State
  const [username, setUsername] = useState(userData.username || '');
  const [bio, setBio] = useState(userData.bio || '');
  const [avatar, setAvatar] = useState(userData.profilePicUrl || PRESET_AVATARS[0]);

  // Location Step State
  const [postalSearch, setPostalSearch] = useState(userData.postalCode || '');
  const [selectedArea, setSelectedArea] = useState(userData.location || '');
  const [filteredAreas, setFilteredAreas] = useState(MOCK_NEIGHBORHOODS);
  const [mapPinY] = useState(new Animated.Value(0));

  // Interests Step State
  const [selectedInterests, setSelectedInterests] = useState(userData.interests || []);

  // Error details
  const [error, setError] = useState('');

  const handlePostalChange = (text) => {
    setPostalSearch(text);
    if (!text) {
      setFilteredAreas(MOCK_NEIGHBORHOODS);
    } else {
      const filtered = MOCK_NEIGHBORHOODS.filter(
        (area) =>
          area.name.toLowerCase().includes(text.toLowerCase()) ||
          area.postalCode.includes(text)
      );
      setFilteredAreas(filtered);
    }
  };

  const handleProfileSubmit = () => {
    setError('');

    if (!username.trim()) {
      setError('Please choose a username.');
      return;
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }

    onUpdate({ username, bio, profilePicUrl: avatar });
    setSubStep('location');
  };

  const handleLocationSubmit = () => {
    setError('');

    if (!selectedArea) {
      setError('Please select or enter your neighborhood.');
      return;
    }

    // Trigger pin animation
    Animated.sequence([
      Animated.timing(mapPinY, { toValue: -30, duration: 250, useNativeDriver: true }),
      Animated.timing(mapPinY, { toValue: 0, duration: 250, useNativeDriver: true }),
      Animated.timing(mapPinY, { toValue: -15, duration: 150, useNativeDriver: true }),
      Animated.timing(mapPinY, { toValue: 0, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      onUpdate({ location: selectedArea, postalCode: postalSearch });
      setSubStep('interests');
    });
  };

  const handleInterestsSubmit = () => {
    if (selectedInterests.length < 2) {
      alert('Please select at least 2 interests to personalize your feed.');
      return;
    }
    onUpdate({ interests: selectedInterests });
    onComplete();
  };

  const toggleInterest = (id) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter((item) => item !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const getProgressPercentage = () => {
    if (currentSubStep === 'profile') return '33.3%';
    if (currentSubStep === 'location') return '66.6%';
    return '100%';
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Progress header */}
      <View style={styles.progressHeader}>
        <View style={styles.progressLabelRow}>
          <Text style={styles.progressTitle}>Profile Customisation</Text>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>
              {currentSubStep === 'profile'
                ? 'STEP 1 OF 3'
                : currentSubStep === 'location'
                ? 'STEP 2 OF 3'
                : 'STEP 3 OF 3'}
            </Text>
          </View>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: getProgressPercentage() }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        {currentSubStep === 'profile' && (
          <View style={styles.stepContainer}>
            <View style={styles.textHeader}>
              <Text style={styles.headerTitle}>Tell Us About Yourself</Text>
              <Text style={styles.headerSubtitle}>
                Complete your verified profile so your neighbors can welcome you.
              </Text>
            </View>

            {/* Avatar uploader preset selection */}
            <View style={styles.avatarWrapper}>
              <TouchableOpacity style={styles.avatarCircle} onPress={() => alert('Demo Feature: Choose preset below or upload photo')}>
                <Image source={{ uri: avatar }} style={styles.avatarImage} />
                <View style={styles.cameraOverlay}>
                  <Camera size={14} color="#FDFCFB" />
                  <Text style={styles.cameraText}>UPLOAD</Text>
                </View>
              </TouchableOpacity>

              <View style={styles.presetsRow}>
                <Text style={styles.presetsTitle}>Choose preset:</Text>
                <View style={styles.presetsList}>
                  {PRESET_AVATARS.map((p, idx) => (
                    <TouchableOpacity
                      key={idx}
                      onPress={() => {
                        setAvatar(p);
                        onUpdate({ profilePicUrl: p });
                      }}
                      style={[
                        styles.presetItem,
                        avatar === p ? styles.presetItemActive : null,
                      ]}
                    >
                      <Image source={{ uri: p }} style={styles.presetImage} />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            {/* Username & Bio Forms */}
            <View style={styles.formsContainer}>
              {error ? (
                <View style={styles.errorBanner}>
                  <X size={12} color="#DC2626" style={styles.errorIcon} />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Choose Username</Text>
                <View style={styles.usernameInputRow}>
                  <Text style={styles.atSymbol}>@</Text>
                  <TextInput
                    value={username}
                    onChangeText={(text) => setUsername(text.replace(/[^a-zA-Z0-9_]/g, ''))}
                    placeholder="alex_rivera"
                    placeholderTextColor="#12121240"
                    style={[styles.input, styles.usernameInput]}
                  />
                </View>
                <Text style={styles.inputHint}>
                  Only letters, numbers, and underscores are allowed.
                </Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>About you (Bio)</Text>
                <View style={styles.textareaContainer}>
                  <TextInput
                    value={bio}
                    onChangeText={setBio}
                    placeholder="e.g. Passionate urban gardener. Love walking dogs and sharing block party recommendations! 🌿🐾"
                    placeholderTextColor="#12121240"
                    multiline={true}
                    numberOfLines={4}
                    style={styles.textarea}
                  />
                </View>
              </View>

              <TouchableOpacity onPress={handleProfileSubmit} style={styles.continueButton}>
                <Text style={styles.continueButtonText}>CONTINUE TO LOCATION</Text>
                <ChevronRight size={14} color="#FDFCFB" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {currentSubStep === 'location' && (
          <View style={styles.stepContainer}>
            <View style={styles.textHeader}>
              <Text style={styles.headerTitle}>Find Your Neighborhood</Text>
              <Text style={styles.headerSubtitle}>
                We use your zip code or area name to connect you with real neighbors.
              </Text>
            </View>

            {/* Vector Map Simulation inside Native Svg */}
            <View style={styles.mapFrame}>
              <Svg style={StyleSheet.absoluteFill} opacity={0.2}>
                <Path d="M 0,20 Q 120,40 240,10 T 440,60" fill="none" stroke="#121212" strokeWidth="2" />
                <Path d="M 50,0 Q 80,120 180,180" fill="none" stroke="#121212" strokeWidth="1" strokeDasharray="4,4" />
                <Path d="M 320,0 Q 280,110 400,180" fill="none" stroke="#121212" strokeWidth="1.5" />
                <Circle cx="210" cy="80" r="45" fill="none" stroke="#121212" strokeWidth="0.5" strokeDasharray="2,2" />
              </Svg>

              <Animated.View style={[styles.mapPinWrapper, { transform: [{ translateY: mapPinY }] }]}>
                <View style={styles.mapPinCircle}>
                  <MapPin size={24} color="#FDFCFB" fill="#FDFCFB" />
                </View>
              </Animated.View>

              {selectedArea ? (
                <View style={styles.locationFloatBadge}>
                  <View style={styles.locationBadgeDot} />
                  <Text style={styles.locationBadgeText}>{selectedArea.toUpperCase()}</Text>
                </View>
              ) : null}
            </View>

            {/* Location form */}
            <View style={styles.formsContainer}>
              {error ? (
                <View style={styles.errorBanner}>
                  <X size={12} color="#DC2626" style={styles.errorIcon} />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Search Zip Code or Street Name</Text>
                <View style={styles.searchRow}>
                  <Search size={16} color="#12121280" style={styles.searchIcon} />
                  <TextInput
                    value={postalSearch}
                    onChangeText={handlePostalChange}
                    placeholder="e.g. Sunnyvale Corners or 94087"
                    placeholderTextColor="#12121240"
                    style={[styles.input, styles.searchInput]}
                  />
                </View>
              </View>

              <ScrollView style={styles.neighborhoodsList}>
                {filteredAreas.map((area, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      setSelectedArea(area.name);
                      setPostalSearch(area.postalCode);
                    }}
                    style={[
                      styles.neighborhoodItem,
                      selectedArea === area.name ? styles.neighborhoodItemActive : null,
                    ]}
                  >
                    <View style={styles.neighborhoodInfo}>
                      <Text style={styles.neighborhoodName}>{area.name}</Text>
                      <Text style={styles.neighborhoodMeta}>
                        {area.postalCode} • {area.count.toUpperCase()}
                      </Text>
                    </View>
                    <ChevronRight size={14} color={selectedArea === area.name ? '#121212' : '#12121260'} />
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <View style={styles.actionRow}>
                <TouchableOpacity onPress={() => setSubStep('profile')} style={styles.backButton}>
                  <Text style={styles.backButtonText}>BACK</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleLocationSubmit} style={styles.submitAreaButton}>
                  <Text style={styles.submitAreaButtonText}>SELECT AREA</Text>
                  <ChevronRight size={14} color="#FDFCFB" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {currentSubStep === 'interests' && (
          <View style={styles.stepContainer}>
            <View style={styles.textHeader}>
              <Text style={styles.headerTitle}>What Interests You?</Text>
              <Text style={styles.headerSubtitle}>
                Choose at least 2 interests to build your personalized feed.
              </Text>
            </View>

            {/* Interest tag grid */}
            <View style={styles.tagGrid}>
              {INTERESTS.map((interest) => {
                const isSelected = selectedInterests.includes(interest.id);
                return (
                  <TouchableOpacity
                    key={interest.id}
                    onPress={() => toggleInterest(interest.id)}
                    style={[
                      styles.tagButton,
                      isSelected ? styles.tagButtonActive : null,
                    ]}
                  >
                    <Text style={styles.tagEmoji}>{interest.icon}</Text>
                    <View style={styles.tagTextContent}>
                      <Text style={styles.tagLabel}>{interest.label}</Text>
                      <Text style={styles.tagCategory}>{interest.category.toUpperCase()}</Text>
                    </View>
                    {isSelected && (
                      <Check size={12} color="#121212" style={styles.checkIcon} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Complete control buttons */}
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => setSubStep('location')} style={styles.backButton}>
                <Text style={styles.backButtonText}>BACK</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleInterestsSubmit} style={styles.submitAreaButton}>
                <Text style={styles.submitAreaButtonText}>COMPLETE SETUP</Text>
                <ChevronRight size={14} color="#FDFCFB" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  progressHeader: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#12121208',
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#4A5D4E',
    textTransform: 'uppercase',
  },
  stepBadge: {
    backgroundColor: '#12121210',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  stepBadgeText: {
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#121212',
  },
  progressBarBg: {
    width: '100%',
    height: 2,
    backgroundColor: '#12121210',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#121212',
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexGrow: 1,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  textHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Georgia',
    color: '#121212',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#121212CC',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 18,
  },
  avatarWrapper: {
    alignItems: 'center',
    marginVertical: 16,
    gap: 16,
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderWidth: 1,
    borderColor: '#12121230',
    position: 'relative',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cameraOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(18, 18, 18, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
  },
  cameraText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#FDFCFB',
    marginTop: 4,
    letterSpacing: 1,
  },
  presetsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  presetsTitle: {
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#12121280',
    textTransform: 'uppercase',
  },
  presetsList: {
    flexDirection: 'row',
    gap: 8,
  },
  presetItem: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: 'transparent',
    opacity: 0.6,
  },
  presetItemActive: {
    borderColor: '#121212',
    transform: [{ scale: 1.1 }],
    opacity: 1,
  },
  presetImage: {
    width: '100%',
    height: '100%',
  },
  formsContainer: {
    flex: 1,
  },
  errorBanner: {
    backgroundColor: '#FEF2F2',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    padding: 12,
    marginBottom: 16,
  },
  errorIcon: {
    marginRight: 8,
  },
  errorText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#DC2626',
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#121212',
    opacity: 0.6,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  usernameInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#12121230',
    paddingVertical: 4,
  },
  atSymbol: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#12121240',
    marginRight: 4,
  },
  input: {
    color: '#121212',
    fontSize: 13,
    paddingVertical: 6,
    flex: 1,
  },
  usernameInput: {
    fontWeight: 'bold',
  },
  inputHint: {
    fontSize: 9,
    color: '#12121250',
    fontStyle: 'italic',
    marginTop: 4,
  },
  textareaContainer: {
    borderWidth: 1,
    borderColor: '#12121220',
    padding: 10,
    marginTop: 4,
  },
  textarea: {
    fontSize: 11,
    color: '#121212',
    height: 72,
    textAlignVertical: 'top',
  },
  continueButton: {
    height: 52,
    backgroundColor: '#121212',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  continueButtonText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#FDFCFB',
  },
  mapFrame: {
    height: 160,
    backgroundColor: '#FDFCFB',
    borderWidth: 1,
    borderColor: '#12121218',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
    position: 'relative',
  },
  mapPinWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPinCircle: {
    backgroundColor: '#121212',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  locationFloatBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(253, 252, 251, 0.95)',
    borderWidth: 1,
    borderColor: '#12121215',
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4A5D4E',
  },
  locationBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#121212',
    letterSpacing: 1,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#12121230',
    paddingVertical: 4,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    fontSize: 13,
  },
  neighborhoodsList: {
    maxHeight: 140,
    marginVertical: 8,
  },
  neighborhoodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'between',
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 12,
    marginBottom: 8,
  },
  neighborhoodItemActive: {
    borderColor: '#121212',
    backgroundColor: '#12121204',
  },
  neighborhoodInfo: {
    flex: 1,
  },
  neighborhoodName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#121212',
  },
  neighborhoodMeta: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    color: '#4A5D4E',
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  backButton: {
    flex: 1,
    height: 52,
    borderWidth: 1,
    borderColor: '#12121240',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#121212',
  },
  submitAreaButton: {
    flex: 1,
    height: 52,
    backgroundColor: '#121212',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitAreaButtonText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#FDFCFB',
  },
  tagGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 16,
  },
  tagButton: {
    width: (width - 64) / 2,
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tagButtonActive: {
    borderColor: '#121212',
    backgroundColor: '#12121204',
  },
  tagEmoji: {
    fontSize: 18,
  },
  tagTextContent: {
    flex: 1,
  },
  tagLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#121212',
  },
  tagCategory: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#4A5D4E',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  checkIcon: {
    marginLeft: 'auto',
  },
});
