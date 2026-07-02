import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Image, 
  Alert,
  Modal,
  Animated,
  PermissionsAndroid,
  Platform
} from 'react-native';
import { 
  ChevronLeft, 
  User, 
  Mail, 
  CreditCard, 
  LogOut, 
  ChevronRight, 
  ShieldCheck, 
  Star, 
  Building,
  MapPin,
  Calendar,
  Smartphone,
  Check,
  Camera,
  ChevronDown,
  Image as ImageIcon
} from 'lucide-react-native';
import apiClient from '../api/apiClient';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const INTERESTS_OPTIONS = [
  { id: '1', label: 'Services' },
  { id: '2', label: 'Market' },
  { id: '3', label: 'Stores' },
  { id: '4', label: 'Healthcare' },
  { id: '5', label: 'Events' },
  { id: '6', label: 'Community' },
  { id: '7', label: 'Safety' },
  { id: '8', label: 'Deals' }
];

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'
];

export const ProfileScreen = ({
  onBack,
  onScreenChange,
  userData,
  setUserData,
  onLogout
}) => {
  const [nameInput, setNameInput] = useState(userData.fullName || '');
  const [emailInput, setEmailInput] = useState(userData.email || '');
  const [phoneInput, setPhoneInput] = useState(userData.phone || '');
  const [addressInput, setAddressInput] = useState(userData.address || '');
  const [dobInput, setDobInput] = useState(userData.dob || '');
  const [genderInput, setGenderInput] = useState(userData.gender || 'Prefer not to say');
  const normalizeInterests = (interests = []) => {
    const idMap = {
      '1': 'Services',
      '2': 'Market',
      '3': 'Stores',
      '4': 'Healthcare',
      '5': 'Events',
      '6': 'Community',
      '7': 'Safety',
      '8': 'Deals'
    };
    const normalized = interests.map(item => idMap[item] || item);
    return [...new Set(normalized)];
  };

  const [selectedInterests, setSelectedInterests] = useState(normalizeInterests(userData.interests || []));
  const [profilePicInput, setProfilePicInput] = useState(userData.profilePicUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80');
  const [isBusinessOwner, setIsBusinessOwner] = useState(false);

  // Custom Modal States
  const [isPhotoModalVisible, setIsPhotoModalVisible] = useState(false);
  const [isCalModalVisible, setIsCalModalVisible] = useState(false);

  // Fetch latest profile from /me endpoint on mount to sync data
  useEffect(() => {
    const fetchLatestProfile = async () => {
      try {
        const response = await apiClient.get('/auth/me');
        const user = response.data;
        
        // Update global App.js user data state
        setUserData({
          phone: user.phone || '',
          fullName: user.fullName || '',
          email: user.email || '',
          dob: user.dob || '',
          gender: user.gender || 'Prefer not to say',
          interests: user.interests || [],
          profilePicUrl: user.profilePicUrl || '',
          isGuest: false
        });

        // Sync local states
        setNameInput(user.fullName || '');
        setEmailInput(user.email || '');
        setPhoneInput(user.phone || '');
        setAddressInput(user.address || '');
        setDobInput(user.dob || '');
        setGenderInput(user.gender || 'Prefer not to say');
        setSelectedInterests(normalizeInterests(user.interests || []));
        setProfilePicInput(user.profilePicUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80');
      } catch (err) {
        console.log('Error fetching latest profile:', err);
      }
    };

    fetchLatestProfile();
  }, []);

  // Custom Toast Notification States
  const [toastMessage, setToastMessage] = useState(null);
  const toastOpacity = useRef(new Animated.Value(0)).current;

  const showToast = (msg) => {
    setToastMessage(msg);
    Animated.sequence([
      Animated.timing(toastOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(2000),
      Animated.timing(toastOpacity, { toValue: 0, duration: 300, useNativeDriver: true })
    ]).start(() => setToastMessage(null));
  };

  // Calendar states
  const [selectedYear, setSelectedYear] = useState(2000);
  const [selectedMonth, setSelectedMonth] = useState(1); // 1 = Jan, 12 = Dec
  const [selectedDay, setSelectedDay] = useState(1);
  const [isYearDropdownOpen, setIsYearDropdownOpen] = useState(false);
  const [isMonthDropdownOpen, setIsMonthDropdownOpen] = useState(false);

  const years = Array.from({ length: 77 }, (_, i) => 2026 - i); // 1950 to 2026
  const months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' }
  ];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month, 0).getDate();
  };

  const daysInMonth = Array.from({ length: getDaysInMonth(selectedMonth, selectedYear) }, (_, i) => i + 1);

  const calculateProgress = () => {
    let score = 0;
    if (phoneInput.trim() && phoneInput.length === 10) score += 20;
    if (nameInput.trim()) score += 15;
    if (profilePicInput.trim() && profilePicInput !== 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80') score += 15;
    if (emailInput.trim()) score += 15;
    if (addressInput.trim()) score += 15;
    if (selectedInterests.length > 0) score += 10;
    if (dobInput.trim() && genderInput && genderInput !== 'Prefer not to say') score += 10;
    return score;
  };

  const progressPercent = calculateProgress();

  const handleInterestToggle = (label) => {
    if (selectedInterests.includes(label)) {
      setSelectedInterests(selectedInterests.filter(i => i !== label));
    } else {
      setSelectedInterests([...selectedInterests, label]);
    }
  };

  const handleUpdateProfile = async () => {
    if (phoneInput.trim() && phoneInput.length !== 10) {
      showToast('Phone number must be exactly 10 digits.');
      return;
    }

    try {
      const response = await apiClient.put('/auth/profile', {
        fullName: nameInput,
        email: emailInput,
        phone: phoneInput,
        address: addressInput,
        dob: dobInput,
        gender: genderInput,
        interests: selectedInterests,
        profilePicUrl: profilePicInput
      });
      
      setUserData({
        ...userData,
        fullName: response.data.fullName,
        email: response.data.email,
        phone: response.data.phone,
        address: response.data.address,
        dob: response.data.dob,
        gender: response.data.gender,
        interests: response.data.interests,
        profilePicUrl: response.data.profilePicUrl
      });
      
      showToast('Profile updated successfully!');
    } catch (error) {
      console.log('Update profile error:', error);
      // Fallback
      setUserData({
        ...userData,
        fullName: nameInput,
        email: emailInput,
        phone: phoneInput,
        address: addressInput,
        dob: dobInput,
        gender: genderInput,
        interests: selectedInterests,
        profilePicUrl: profilePicInput
      });
      const errMsg = error.response?.data?.message || error.message || 'Profile saved locally.';
      showToast('Error: ' + errMsg);
    }
  };

  const handleConfirmDate = () => {
    const formattedMonth = selectedMonth < 10 ? `0${selectedMonth}` : selectedMonth;
    const formattedDay = selectedDay < 10 ? `0${selectedDay}` : selectedDay;
    setDobInput(`${selectedYear}-${formattedMonth}-${formattedDay}`);
    setIsCalModalVisible(false);
  };

  const selectFromGallery = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.7,
      includeBase64: true,
    };
    
    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
        showToast('Error: ' + response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        const base64Data = `data:${asset.type || 'image/jpeg'};base64,${asset.base64}`;
        setProfilePicInput(base64Data);
        setIsPhotoModalVisible(false);
        showToast('Photo selected from gallery!');
      }
    });
  };

  const takePhoto = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission Required',
            message: 'NUKKD needs access to your camera to capture profile pictures.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          showToast('Camera permission denied.');
          return;
        }
      } catch (err) {
        console.warn(err);
        return;
      }
    }

    const options = {
      mediaType: 'photo',
      quality: 0.7,
      saveToPhotos: true,
      includeBase64: true,
    };
    
    launchCamera(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled camera');
      } else if (response.errorCode) {
        console.log('Camera Error: ', response.errorMessage);
        showToast('Error: ' + response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        const base64Data = `data:${asset.type || 'image/jpeg'};base64,${asset.base64}`;
        setProfilePicInput(base64Data);
        setIsPhotoModalVisible(false);
        showToast('Photo captured successfully!');
      }
    });
  };
  const hasChanges = 
    nameInput !== (userData.fullName || '') ||
    emailInput !== (userData.email || '') ||
    phoneInput !== (userData.phone || '') ||
    addressInput !== (userData.address || '') ||
    dobInput !== (userData.dob || '') ||
    genderInput !== (userData.gender || 'Prefer not to say') ||
    profilePicInput !== (userData.profilePicUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80') ||
    JSON.stringify([...selectedInterests].sort()) !== JSON.stringify([...(userData.interests || [])].sort());

  return (
    <View style={styles.mainContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <ChevronLeft size={20} color="#374151" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your NUKKD Profile</Text>
        </View>
        {hasChanges && (
          <TouchableOpacity onPress={handleUpdateProfile} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card Summary */}
        <View style={styles.profileSummaryCard}>
          <TouchableOpacity 
            onPress={() => setIsPhotoModalVisible(true)} 
            style={{ position: 'relative' }}
          >
            <Image 
              source={{ uri: profilePicInput || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }} 
              style={styles.avatarImg} 
            />
            <View style={styles.cameraIconBadge}>
              <Camera size={12} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
          <View style={{ alignItems: 'flex-start', flex: 1, marginLeft: 16 }}>
            <Text style={styles.summaryName}>{userData.fullName || nameInput || 'Chandra'}</Text>
            <Text style={styles.summaryDesc}>Verified Resident • Noida West</Text>
            <View style={styles.tierBadge}>
              <ShieldCheck size={10} color="#2563EB" />
              <Text style={styles.tierBadgeText}>Gold Tier Member</Text>
            </View>
          </View>
        </View>

        {/* Profile Completion Indicator */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeaderRow}>
            <Text style={styles.progressTitle}>Profile Completion</Text>
            <Text style={styles.progressPercentText}>{progressPercent}%</Text>
          </View>
          
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
          
          <Text style={styles.progressSubMessage}>
            {progressPercent === 100 
              ? "Awesome! Your profile is fully complete." 
              : "Complete your profile to unlock a better experience."}
          </Text>
        </View>

        {/* Profile Form parameters */}
        <Text style={styles.sectionHeading}>Contact Credentials</Text>
        <View style={styles.cardFormBox}>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <View style={styles.inputWrapper}>
              <User size={16} color="#9CA3AF" style={styles.inputIcon} />
              <TextInput
                id="input-profile-name"
                value={nameInput}
                onChangeText={setNameInput}
                placeholder="Full Name"
                placeholderTextColor="#9CA3AF"
                style={styles.textInput}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Mail size={16} color="#9CA3AF" style={styles.inputIcon} />
              <TextInput
                id="input-profile-email"
                value={emailInput}
                onChangeText={setEmailInput}
                placeholder="Email Address"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                style={styles.textInput}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <View style={styles.inputWrapper}>
              <Smartphone size={16} color="#9CA3AF" style={styles.inputIcon} />
              <TextInput
                id="input-profile-phone"
                value={phoneInput}
                onChangeText={(val) => setPhoneInput(val.replace(/\D/g, '').substring(0, 10))}
                placeholder="Phone Number (10 digits)"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={10}
                style={styles.textInput}
              />
            </View>
          </View>

        </View>

        {/* Progressive Details */}
        <Text style={styles.sectionHeading}>Additional Details</Text>
        <View style={styles.cardFormBox}>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Profile Photo</Text>
            <TouchableOpacity 
              onPress={() => setIsPhotoModalVisible(true)} 
              style={[styles.inputWrapper, { justifyContent: 'space-between', alignItems: 'center' }]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 8 }}>
                <Camera size={16} color="#9CA3AF" style={styles.inputIcon} />
                <Text 
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={{
                    fontSize: 12,
                    color: profilePicInput ? '#1F2937' : '#9CA3AF',
                    fontWeight: '500',
                    marginLeft: 8,
                    flex: 1
                  }}
                >
                  {profilePicInput ? 'Photo Selected' : 'Choose Photo...'}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                {profilePicInput ? (
                  <Image source={{ uri: profilePicInput }} style={styles.smallAvatarPreview} />
                ) : null}
                <ChevronRight size={14} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Home Address</Text>
            <View style={styles.inputWrapper}>
              <MapPin size={16} color="#9CA3AF" style={styles.inputIcon} />
              <TextInput
                id="input-profile-address"
                value={addressInput}
                onChangeText={setAddressInput}
                placeholder="Enter your home address"
                placeholderTextColor="#9CA3AF"
                style={styles.textInput}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Date of Birth</Text>
            <TouchableOpacity 
              onPress={() => setIsCalModalVisible(true)} 
              style={[styles.inputWrapper, { justifyContent: 'space-between' }]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Calendar size={16} color="#9CA3AF" style={styles.inputIcon} />
                <Text style={[styles.textInput, { color: dobInput ? '#1F2937' : '#9CA3AF', paddingTop: 2 }]}>
                  {dobInput || 'Select Date...'}
                </Text>
              </View>
              <ChevronDown size={14} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Gender</Text>
            <View style={styles.genderRow}>
              {['Male', 'Female', 'Other', 'Prefer not to say'].map((g) => (
                <TouchableOpacity
                  key={g}
                  style={[styles.genderBtn, genderInput === g ? styles.genderBtnActive : null]}
                  onPress={() => setGenderInput(g)}
                >
                  <Text style={[styles.genderBtnText, genderInput === g ? styles.genderBtnTextActive : null]}>{g}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

        </View>

        {/* Interests Selection */}
        <Text style={styles.sectionHeading}>Your Interests</Text>
        <View style={styles.interestsCard}>
          <View style={styles.chipsContainer}>
            {INTERESTS_OPTIONS.map((interest) => {
              const isSelected = selectedInterests.includes(interest.label);
              return (
                <TouchableOpacity
                  key={interest.id}
                  style={[styles.interestChip, isSelected ? styles.interestChipActive : null]}
                  onPress={() => handleInterestToggle(interest.label)}
                >
                  <Text style={[styles.interestChipText, isSelected ? styles.interestChipTextActive : null]}>
                    {interest.label}
                  </Text>
                  {isSelected && <Check size={12} color="#FFFFFF" strokeWidth={3} style={{ marginLeft: 4 }} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Business owner program */}
        <View style={styles.merchantCard}>
          <View style={{ alignItems: 'flex-start' }}>
            <View style={styles.merchantBadge}><Text style={styles.merchantBadgeText}>Merchant Program</Text></View>
            <Text style={styles.merchantTitle}>Own a local shop in Noida West?</Text>
            <Text style={styles.merchantDesc}>Register your business, post catalogs, and get customer bookings directly.</Text>
          </View>
          
          <View style={styles.merchantFooter}>
            <Text style={styles.merchantFooterLabel}>List Store on NUKKD</Text>
            <TouchableOpacity
              onPress={() => {
                const nextStatus = !isBusinessOwner;
                setIsBusinessOwner(nextStatus);
                showToast(
                  nextStatus 
                    ? 'Congratulations! Store pending verification.' 
                    : 'Merchant Mode disabled!'
                );
              }}
              style={[
                styles.merchantBtn,
                isBusinessOwner ? styles.merchantBtnActive : null
              ]}
            >
              <Text style={[styles.merchantBtnText, isBusinessOwner ? styles.merchantBtnTextActive : null]}>
                {isBusinessOwner ? '✓ Store Pending' : 'Register Now'}
              </Text>
            </TouchableOpacity>
          </View>
          <Building size={64} color="rgba(255,255,255,0.08)" style={styles.merchantBgIcon} />
        </View>

        {/* Quick Menu Settings List */}
        <View style={styles.settingsMenuCard}>
          <TouchableOpacity
            onPress={() => onScreenChange('wallet')}
            style={styles.menuItem}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <CreditCard size={18} color="#2563EB" />
              <Text style={styles.menuItemText}>Glass Wallet Settings</Text>
            </View>
            <ChevronRight size={16} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onScreenChange('referral')}
            style={styles.menuItem}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Star size={18} color="#F59E0B" />
              <Text style={styles.menuItemText}>Referral Program & Cash Back</Text>
            </View>
            <ChevronRight size={16} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onScreenChange('notifications')}
            style={[styles.menuItem, { borderBottomWidth: 0 }]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Building size={18} color="#10B981" />
              <Text style={styles.menuItemText}>Notification Preferences</Text>
            </View>
            <ChevronRight size={16} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Log Out Button */}
        <TouchableOpacity
          onPress={onLogout}
          style={styles.logoutBtn}
        >
          <LogOut size={16} color="#EF4444" style={{ marginRight: 6 }} />
          <Text style={styles.logoutBtnText}>Log Out Account</Text>
        </TouchableOpacity>

        {/* Photo Picker Modal */}
        <Modal
          visible={isPhotoModalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setIsPhotoModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.photoPickerContainer}>
              <Text style={styles.modalTitle}>Choose Profile Photo</Text>
              
              <TouchableOpacity 
                style={styles.modalOptionBtn} 
                onPress={takePhoto}
              >
                <Camera size={18} color="#2563EB" />
                <Text style={styles.modalOptionText}>Take Photo</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.modalOptionBtn} 
                onPress={selectFromGallery}
              >
                <ImageIcon size={18} color="#2563EB" />
                <Text style={styles.modalOptionText}>Choose from Gallery</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.modalCloseBtn, { marginTop: 16 }]} 
                onPress={() => setIsPhotoModalVisible(false)}
              >
                <Text style={styles.modalCloseBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Date of Birth Calendar Picker Modal */}
        <Modal
          visible={isCalModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsCalModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.calendarModalContainer}>
              <Text style={styles.modalTitle}>Select Date of Birth</Text>

              {/* Selector row with Custom Dropdowns */}
              <View style={styles.dropdownRow}>
                {/* Year Dropdown */}
                <View style={{ flex: 1, position: 'relative' }}>
                  <Text style={styles.dropdownMiniLabel}>Year</Text>
                  <TouchableOpacity 
                    style={styles.dropdownTrigger}
                    onPress={() => {
                      setIsYearDropdownOpen(!isYearDropdownOpen);
                      setIsMonthDropdownOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownTriggerText}>{selectedYear}</Text>
                    <ChevronDown size={14} color="#4B5563" />
                  </TouchableOpacity>

                  {isYearDropdownOpen && (
                    <View style={styles.dropdownOverlayList}>
                      <ScrollView nestedScrollEnabled={true} style={{ maxHeight: 150 }}>
                        {years.map((y) => (
                          <TouchableOpacity 
                            key={y} 
                            style={styles.dropdownItem}
                            onPress={() => {
                              setSelectedYear(y);
                              setIsYearDropdownOpen(false);
                            }}
                          >
                            <Text style={styles.dropdownItemText}>{y}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  )}
                </View>

                {/* Month Dropdown */}
                <View style={{ flex: 1, position: 'relative' }}>
                  <Text style={styles.dropdownMiniLabel}>Month</Text>
                  <TouchableOpacity 
                    style={styles.dropdownTrigger}
                    onPress={() => {
                      setIsMonthDropdownOpen(!isMonthDropdownOpen);
                      setIsYearDropdownOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownTriggerText}>
                      {months.find(m => m.value === selectedMonth)?.label || 'Month'}
                    </Text>
                    <ChevronDown size={14} color="#4B5563" />
                  </TouchableOpacity>

                  {isMonthDropdownOpen && (
                    <View style={styles.dropdownOverlayList}>
                      <ScrollView nestedScrollEnabled={true} style={{ maxHeight: 150 }}>
                        {months.map((m) => (
                          <TouchableOpacity 
                            key={m.value} 
                            style={styles.dropdownItem}
                            onPress={() => {
                              setSelectedMonth(m.value);
                              setIsMonthDropdownOpen(false);
                            }}
                          >
                            <Text style={styles.dropdownItemText}>{m.label}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  )}
                </View>
              </View>

              {/* Calendar Grid of Days */}
              <Text style={styles.dropdownMiniLabel}>Day</Text>
              <ScrollView contentContainerStyle={styles.calendarGridContainer} style={{ maxHeight: 150 }}>
                {daysInMonth.map((d) => (
                  <TouchableOpacity 
                    key={d} 
                    style={[
                      styles.calendarDayCell,
                      selectedDay === d ? styles.calendarDayCellSelected : null
                    ]}
                    onPress={() => setSelectedDay(d)}
                  >
                    <Text style={[
                      styles.calendarDayText,
                      selectedDay === d ? styles.calendarDayTextSelected : null
                    ]}>
                      {d}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <View style={styles.modalActionButtonsRow}>
                <TouchableOpacity 
                  style={[styles.modalActionBtn, styles.modalActionBtnCancel]} 
                  onPress={() => setIsCalModalVisible(false)}
                >
                  <Text style={styles.modalActionBtnCancelText}>Cancel</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.modalActionBtn, styles.modalActionBtnConfirm]} 
                  onPress={handleConfirmDate}
                >
                  <Text style={styles.modalActionBtnConfirmText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

      </ScrollView>

      {/* Custom Toast Notification Overlay */}
      {toastMessage && (
        <Animated.View style={[styles.customToast, { opacity: toastOpacity }]}>
          <Check size={14} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.customToastText}>{toastMessage}</Text>
        </Animated.View>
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
  saveBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  saveBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileSummaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarImg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#F3F4F6',
  },
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  summaryName: {
    fontSize: 14,
    fontWeight: '900',
    color: '#111827',
  },
  summaryDesc: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  tierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 4,
    gap: 3,
  },
  tierBadgeText: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: '900',
    textTransform: 'uppercase',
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
  cardFormBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 16,
    gap: 14,
  },
  inputGroup: {
    alignItems: 'flex-start',
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
    marginBottom: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 42,
    width: '100%',
  },
  inputIcon: {
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  merchantCard: {
    backgroundColor: '#F97316',
    borderRadius: 28,
    padding: 16,
    marginVertical: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  merchantBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  merchantBadgeText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  merchantTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 6,
    textAlign: 'left',
  },
  merchantDesc: {
    fontSize: 9,
    color: '#FFEDD5',
    marginTop: 2,
    lineHeight: 13,
    textAlign: 'left',
  },
  merchantFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 12,
    marginTop: 12,
  },
  merchantFooterLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  merchantBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  merchantBtnActive: {
    backgroundColor: '#10B981',
  },
  merchantBtnText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#EA580C',
  },
  merchantBtnTextActive: {
    color: '#FFFFFF',
  },
  merchantBgIcon: {
    position: 'absolute',
    bottom: -15,
    right: -15,
    opacity: 0.1,
    transform: [{ rotate: '-12deg' }],
  },
  settingsMenuCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 8,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuItemText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  logoutBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 16,
  },
  logoutBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  progressHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#1F2937',
  },
  progressPercentText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#2563EB',
  },
  progressBarBackground: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F3F4F6',
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 4,
  },
  progressSubMessage: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  genderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  genderBtn: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  genderBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  genderBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  genderBtnTextActive: {
    color: '#FFFFFF',
  },
  interestsCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 16,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  interestChipActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  interestChipText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  interestChipTextActive: {
    color: '#FFFFFF',
  },
  cameraIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2563EB',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  photoPickerContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    minHeight: 300,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalOptionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F3F4F6',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  modalOptionText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  modalSubheading: {
    fontSize: 11,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    marginBottom: 16,
  },
  presetAvatarImg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  modalCloseBtn: {
    backgroundColor: '#EF4444',
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  modalCloseBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  calendarModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
  },
  dropdownRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  dropdownMiniLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
  },
  dropdownTriggerText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  dropdownOverlayList: {
    position: 'absolute',
    top: 64,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    zIndex: 9999,
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownItemText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },
  calendarGridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingVertical: 8,
  },
  calendarDayCell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  calendarDayCellSelected: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  calendarDayText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  calendarDayTextSelected: {
    color: '#FFFFFF',
  },
  modalActionButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  modalActionBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  modalActionBtnCancel: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  modalActionBtnCancelText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  modalActionBtnConfirm: {
    backgroundColor: '#2563EB',
  },
  modalActionBtnConfirmText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  customToast: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: '#10B981',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
    zIndex: 99999,
  },
  customToastText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  smallAvatarPreview: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F3F4F6',
  }
});
