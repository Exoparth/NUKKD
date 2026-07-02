import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Dimensions, 
  Animated 
} from 'react-native';
import Svg, { Path, Line } from 'react-native-svg';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';
import { 
  MapPin, 
  Bell, 
  Phone, 
  ArrowRight, 
  Shield, 
  Sparkles, 
  Smartphone,
  ChevronLeft,
  Check,
  User,
  Mail,
  Calendar,
  Compass,
  ShoppingBag,
  Home,
  MessageSquare,
  Tag,
  AlertTriangle,
  Users,
  Store,
  RefreshCw,
  BookOpen,
  Dumbbell,
  Heart,
  Car,
  Gift,
  HelpCircle,
  Briefcase,
  Wrench
} from 'lucide-react-native';
import { INTERESTS } from '../data';

const { width, height } = Dimensions.get('window');

export const SplashWelcome = ({
  currentScreen,
  onNext,
  onPrev,
  userData,
  setUserData
}) => {
  // Onboarding form states
  const [phoneNumber, setPhoneNumber] = useState(userData.phone || '9876543210');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState(false);
  const [otpSuccess, setOtpSuccess] = useState(false);
  const [otpTimer, setOtpTimer] = useState(30);
  const [otpStateMode, setOtpStateMode] = useState('normal'); // 'normal' | 'wrong' | 'expired'
  
  // Create Account Form
  const [fullName, setFullName] = useState(userData.fullName || 'Chandra');
  const [email, setEmail] = useState(userData.email || 'chandrapsingh009@gmail.com');
  const [dob, setDob] = useState(userData.dob || '1995-08-15');
  const [gender, setGender] = useState(userData.gender || 'Prefer not to say');

  // Selected interests
  const [selectedInterests, setSelectedInterests] = useState(
    userData.interests || ['1', '2', '5', '6', '7']
  );

  // OTP ref array for focusing
  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];

  // Shake animation for incorrect OTP
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // OTP Timer countdown
  useEffect(() => {
    let interval;
    if (currentScreen === 'otp_verify' && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentScreen, otpTimer]);

  // Splash auto transition handled by App.js

  // Initialize Google Sign In
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '872276704541-q66qke82ejjcvsrkc14re6oo1lfki26v.apps.googleusercontent.com',
      offlineAccess: true,
    });
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      try {
        await GoogleSignin.signOut();
      } catch (signOutError) {
        // Ignore sign-out error if no session existed
      }
      const userInfo = await GoogleSignin.signIn();
      console.log(
        JSON.stringify(userInfo, null, 2)
      );
      const idToken = userInfo.data?.idToken || userInfo.idToken || 'mock_user@google.com';
      
      const response = await apiClient.post('/auth/google-login', { idToken });
      const { token, fullName, email, profilePicUrl } = response.data;
      
      await AsyncStorage.setItem('userToken', token);
      
      setUserData(prev => ({
        ...prev,
        fullName: fullName || 'Google User',
        email: email || 'user@google.com',
        profilePicUrl: profilePicUrl,
        isGuest: false
      }));
      onNext('location_perm');
    } catch (error) {
      console.log('Google Sign-In Error:', error);
      // For testing, fallback to mock login with mock idToken
      try {
        const mockEmail = userData.email || 'user@google.com';
        const response = await apiClient.post('/auth/google-login', { idToken: `mock_${mockEmail}` });
        const { token, fullName, email, profilePicUrl } = response.data;
        
        await AsyncStorage.setItem('userToken', token);
        
        setUserData(prev => ({
          ...prev,
          fullName: fullName || 'Mock Google User',
          email: email || mockEmail,
          profilePicUrl: profilePicUrl,
          isGuest: false
        }));
      } catch (backendErr) {
        console.log('Mock Google Backend Error:', backendErr);
        setUserData(prev => ({
          ...prev,
          fullName: 'Google User',
          email: 'user@google.com',
          isGuest: false
        }));
      }
      onNext('location_perm');
    }
  };

  const handleOtpChange = (index, value) => {
    const cleanValue = value.replace(/\D/g, '');
    const newOtp = [...otp];
    newOtp[index] = cleanValue;
    setOtp(newOtp);

    // Auto focus next input
    if (cleanValue !== '' && index < 5) {
      otpRefs[index + 1].current.focus();
    }
  };

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -4, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 4, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const verifyOtpCode = async () => {
    const code = otp.join('');
    if (otpStateMode === 'wrong' || (code.length === 6 && code !== '123456' && otpStateMode === 'normal')) {
      setOtpError(true);
      setOtpSuccess(false);
      triggerShake();
      setTimeout(() => setOtpError(false), 2000);
      return;
    }

    if (otpStateMode === 'expired') {
      return;
    }

    if (code.length === 6) {
      try {
        const response = await apiClient.post('/auth/phone-verify', { phone: phoneNumber, otp: code });
        const { token, fullName, email, phone, profilePicUrl, address, dob, gender, interests } = response.data;
        
        await AsyncStorage.setItem('userToken', token);
        
        setUserData(prev => ({
          ...prev,
          fullName: fullName || '',
          email: email || '',
          phone: phone || phoneNumber,
          profilePicUrl: profilePicUrl || '',
          address: address || '',
          dob: dob || '',
          gender: gender || '',
          interests: interests || [],
          isGuest: false
        }));
        
        setOtpSuccess(true);
        setOtpError(false);
        setOtpStateMode('normal');
        setTimeout(() => {
          onNext('location_perm');
        }, 1200);
      } catch (err) {
        console.log('OTP verification error:', err);
        // Fallback for testing/offline mode
        setUserData(prev => ({
          ...prev,
          phone: phoneNumber,
          isGuest: false
        }));
        setOtpSuccess(true);
        setOtpError(false);
        setOtpStateMode('normal');
        setTimeout(() => {
          onNext('location_perm');
        }, 1200);
      }
    } else {
      setOtpError(true);
      setOtpSuccess(false);
      triggerShake();
      setTimeout(() => setOtpError(false), 2000);
    }
  };

  const handleInterestToggle = (id) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter(i => i !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const getInterestIcon = (id, color = '#374151') => {
    const props = { size: 16, color };
    switch (id) {
      case '1': return <Wrench {...props} />;
      case '2': return <ShoppingBag {...props} />;
      case '3': return <Store {...props} />;
      case '4': return <Heart {...props} />;
      case '5': return <Sparkles {...props} />;
      case '6': return <Users {...props} />;
      case '7': return <Store {...props} />;
      case '8': return <RefreshCw {...props} />;
      case '9': return <BookOpen {...props} />;
      case '10': return <Dumbbell {...props} />;
      case '11': return <Heart {...props} />;
      case '12': return <Car {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  const IndiaFlag = () => (
    <View style={styles.indiaFlag}>
      <View style={{ flex: 1, backgroundColor: '#FF9933' }} />
      <View style={{ flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 4, height: 4, borderRadius: 2, borderWidth: 0.5, borderColor: '#000080' }} />
      </View>
      <View style={{ flex: 1, backgroundColor: '#138808' }} />
    </View>
  );

  const isDark = ['splash', 'welcome'].includes(currentScreen);
  return (
    <View style={[styles.mainContainer, { backgroundColor: isDark ? '#070C24' : '#F8FAFC' }]}>
      
      {/* 1. SPLASH SCREEN */}
      {currentScreen === 'splash' && (
        <View style={styles.splashContainer}>
          <Svg style={StyleSheet.absoluteFillObject} pointerEvents="none">
            {/* Grid Dotted Lines */}
            <Line x1="0" y1={height * 0.1} x2={width} y2={height * 0.1} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1="0" y1={height * 0.2} x2={width} y2={height * 0.2} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1="0" y1={height * 0.3} x2={width} y2={height * 0.3} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1="0" y1={height * 0.4} x2={width} y2={height * 0.4} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1="0" y1={height * 0.5} x2={width} y2={height * 0.5} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1="0" y1={height * 0.6} x2={width} y2={height * 0.6} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1="0" y1={height * 0.7} x2={width} y2={height * 0.7} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1="0" y1={height * 0.8} x2={width} y2={height * 0.8} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1="0" y1={height * 0.9} x2={width} y2={height * 0.9} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            
            <Line x1={width * 0.1} y1="0" x2={width * 0.1} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1={width * 0.2} y1="0" x2={width * 0.2} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1={width * 0.3} y1="0" x2={width * 0.3} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1={width * 0.4} y1="0" x2={width * 0.4} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1={width * 0.5} y1="0" x2={width * 0.5} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1={width * 0.6} y1="0" x2={width * 0.6} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1={width * 0.7} y1="0" x2={width * 0.7} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1={width * 0.8} y1="0" x2={width * 0.8} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />
            <Line x1={width * 0.9} y1="0" x2={width * 0.9} y2={height} stroke="rgba(0, 210, 255, 0.04)" strokeWidth="1.5" strokeDasharray="2 12" />

            {/* Glowing Angled Line overlays */}
            <Line x1="0" y1={height * 0.35} x2={width} y2={height * 0.6} stroke="rgba(0, 210, 255, 0.08)" strokeWidth="1.2" />
            <Line x1={width} y1={height * 0.25} x2="0" y2={height * 0.75} stroke="rgba(59, 130, 246, 0.08)" strokeWidth="1.2" />
          </Svg>

          <View style={styles.splashLogoWrapper}>
            <View style={styles.premiumLogoBox}>
              <Compass size={40} color="#00D2FF" />
            </View>
            
            {/* Title with Cyan Dot above U */}
            <View style={styles.titleWrapper}>
              <Text style={styles.splashTitleText}>N</Text>
              <View style={styles.uWrapper}>
                <View style={styles.cyanDot} />
                <Text style={[styles.splashTitleText, { color: '#3B82F6', marginTop: -4 }]}>U</Text>
              </View>
              <Text style={styles.splashTitleText}>KKD</Text>
            </View>
            
            <Text style={styles.splashSubtitle}>NEIGHBORHOOD SUPER APP</Text>
          </View>

          <View style={styles.splashFooter}>
            <Text style={styles.splashFooterText}>Your Neighborhood. One App.</Text>
          </View>
        </View>
      )}

      {/* 2. WELCOME SCREEN */}
      {currentScreen === 'welcome' && (
        <View style={[styles.splashContainer, { justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 36, paddingBottom: 36 }]}>
          <View style={styles.welcomeHeader}>
            <Text style={styles.welcomeLogoText}>
              N<Text style={{ color: '#60A5FA' }}>U</Text>KKD
            </Text>
          </View>

          <View style={styles.welcomeCenter}>
            <View style={styles.gridVisualContainer}>
              {/* Central node */}
              <View style={[styles.welcomeNode, styles.nodeCenter]}>
                <Users size={24} color="#FFFFFF" />
                <Text style={styles.nodeCenterText}>NEIGHBORS</Text>
              </View>

              {/* Floating nodes */}
              <View style={[styles.welcomeNode, styles.nodeTL]}>
                <Wrench size={18} color="#60A5FA" />
                <Text style={styles.nodeSubText}>Services</Text>
              </View>
              <View style={[styles.welcomeNode, styles.nodeTR]}>
                <ShoppingBag size={18} color="#22D3EE" />
                <Text style={styles.nodeSubText}>Market</Text>
              </View>
              <View style={[styles.welcomeNode, styles.nodeBL]}>
                <Store size={18} color="#FBBF24" />
                <Text style={styles.nodeSubText}>Stores</Text>
              </View>
              <View style={[styles.welcomeNode, styles.nodeBR]}>
                <Home size={18} color="#34D399" />
                <Text style={styles.nodeSubText}>Safety</Text>
              </View>
            </View>

            <Text style={styles.welcomeHeadline}>
              Everything Your{'\n'}
              <Text style={{ color: '#60A5FA' }}>Neighborhood</Text> Needs
            </Text>
            <Text style={styles.welcomeDescription}>
              Discover trusted local services, buy & sell, explore nearby businesses, join your community, and get things done—all in one app.
            </Text>
          </View>

          <View style={styles.welcomeFooterButtons}>
            <TouchableOpacity 
              id="btn-welcome-get-started"
              style={styles.primaryButton}
              onPress={() => onNext('phone_login')}
            >
              <Text style={styles.primaryButtonText}>Get Started</Text>
              <ArrowRight size={16} color="#FFFFFF" />
            </TouchableOpacity>

            <TouchableOpacity 
              id="btn-welcome-login"
              style={styles.secondaryButton}
              onPress={() => onNext('phone_login')}
            >
              <Text style={styles.secondaryButtonText}>Already have an account? Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 3. LOCATION PERMISSION */}
      {currentScreen === 'location_perm' && (
        <ScrollView contentContainerStyle={styles.scrollContentContainer} style={styles.lightWrapper}>
          <View style={styles.navHeader}>
            <TouchableOpacity onPress={onPrev} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onNext('home')}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.lightCenter}>
            <View style={styles.illustrationCard}>
              <MapPin size={36} color="#2563EB" />
            </View>

            <Text style={styles.lightHeadline}>Enable Your Location</Text>
            <Text style={styles.lightDesc}>
              NUKKD uses your location to show nearby services, local businesses, community updates, marketplace listings, and events. Your location is never shared without your permission.
            </Text>

            <View style={styles.permissionItemsGrid}>
              <View style={styles.permissionItem}>
                <View style={[styles.itemIconCircle, { backgroundColor: '#EFF6FF' }]}>
                  <MapPin size={16} color="#2563EB" />
                </View>
                <View>
                  <Text style={styles.itemTitle}>Discover services</Text>
                  <Text style={styles.itemDesc}>Nearby experts</Text>
                </View>
              </View>

              <View style={styles.permissionItem}>
                <View style={[styles.itemIconCircle, { backgroundColor: '#FEF3C7' }]}>
                  <ShoppingBag size={16} color="#D97706" />
                </View>
                <View>
                  <Text style={styles.itemTitle}>Local shops</Text>
                  <Text style={styles.itemDesc}>Trusted stores</Text>
                </View>
              </View>

              <View style={styles.permissionItem}>
                <View style={[styles.itemIconCircle, { backgroundColor: '#F3E8FF' }]}>
                  <Sparkles size={16} color="#9333EA" />
                </View>
                <View>
                  <Text style={styles.itemTitle}>Explore events</Text>
                  <Text style={styles.itemDesc}>Around you</Text>
                </View>
              </View>

              <View style={styles.permissionItem}>
                <View style={[styles.itemIconCircle, { backgroundColor: '#ECFDF5' }]}>
                  <Home size={16} color="#059669" />
                </View>
                <View>
                  <Text style={styles.itemTitle}>Neighborhood</Text>
                  <Text style={styles.itemDesc}>Connect easily</Text>
                </View>
              </View>
            </View>

            <View style={styles.shieldNotice}>
              <Shield size={16} color="#2563EB" style={{ marginRight: 8, marginTop: 2 }} />
              <Text style={styles.shieldNoticeText}>
                We only use your location to personalize your experience. You remain in control and can change this anytime in Settings.
              </Text>
            </View>
          </View>

          <View style={styles.lightFooter}>
            <TouchableOpacity 
              id="btn-allow-location"
              style={[styles.primaryButton, { backgroundColor: '#2563EB' }]}
              onPress={() => onNext('home')}
            >
              <Text style={styles.primaryButtonText}>Allow Location Access</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.lightSecondaryBtn}
              onPress={() => onNext('home')}
            >
              <Text style={styles.lightSecondaryBtnText}>Use Current City Instead</Text>
            </TouchableOpacity>
            <Text style={styles.settingsDisclaimer}>You can change this anytime in Settings.</Text>
          </View>
        </ScrollView>
      )}

      {/* 4. NOTIFICATION PERMISSION */}
      {currentScreen === 'notif_perm' && (
        <ScrollView contentContainerStyle={styles.scrollContentContainer} style={styles.lightWrapper}>
          <View style={styles.navHeader}>
            <TouchableOpacity onPress={onPrev} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onNext('phone_login')}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.lightCenter}>
            <View style={styles.illustrationCard}>
              <Bell size={36} color="#2563EB" />
            </View>

            <Text style={styles.lightHeadline}>Stay Updated</Text>
            <Text style={styles.lightDesc}>
              Enable notifications to receive instant updates about your bookings, local services, community activities, marketplace messages, exclusive offers, and important announcements.
            </Text>

            <View style={styles.permissionItemsGrid}>
              <View style={[styles.notificationCard, { backgroundColor: 'rgba(239, 246, 255, 0.5)' }]}>
                <View style={styles.cardHeaderRow}>
                  <Bell size={14} color="#2563EB" />
                  <Text style={[styles.cardHeaderTitle, { color: '#1E3A8A' }]}>Booking Updates</Text>
                </View>
                <Text style={styles.cardDesc}>Accepted, on the way, completed alerts.</Text>
              </View>

              <View style={[styles.notificationCard, { backgroundColor: 'rgba(236, 253, 245, 0.5)' }]}>
                <View style={styles.cardHeaderRow}>
                  <MessageSquare size={14} color="#059669" />
                  <Text style={[styles.cardHeaderTitle, { color: '#064E3B' }]}>Chat Messages</Text>
                </View>
                <Text style={styles.cardDesc}>Instant replies from buyers and experts.</Text>
              </View>

              <View style={[styles.notificationCard, { backgroundColor: 'rgba(254, 243, 199, 0.5)' }]}>
                <View style={styles.cardHeaderRow}>
                  <Tag size={14} color="#D97706" />
                  <Text style={[styles.cardHeaderTitle, { color: '#78350F' }]}>Exclusive Offers</Text>
                </View>
                <Text style={styles.cardDesc}>Discounts and limited-time deals nearby.</Text>
              </View>

              <View style={[styles.notificationCard, { backgroundColor: 'rgba(243, 232, 255, 0.5)' }]}>
                <View style={styles.cardHeaderRow}>
                  <Sparkles size={14} color="#9333EA" />
                  <Text style={[styles.cardHeaderTitle, { color: '#581C87' }]}>Local Events</Text>
                </View>
                <Text style={styles.cardDesc}>Never miss neighborhood events.</Text>
              </View>
            </View>

            <View style={styles.shieldNotice}>
              <Shield size={16} color="#059669" style={{ marginRight: 8 }} />
              <Text style={styles.shieldNoticeText}>
                You decide what you receive. Notification preferences can be customized anytime in Settings.
              </Text>
            </View>
          </View>

          <View style={styles.lightFooter}>
            <TouchableOpacity 
              id="btn-enable-notifications"
              style={[styles.primaryButton, { backgroundColor: '#2563EB' }]}
              onPress={() => onNext('phone_login')}
            >
              <Text style={styles.primaryButtonText}>Enable Notifications</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.lightSecondaryBtn}
              onPress={() => onNext('phone_login')}
            >
              <Text style={styles.lightSecondaryBtnText}>Maybe Later</Text>
            </TouchableOpacity>
            <Text style={styles.settingsDisclaimer}>We'll only send notifications that matter to you.</Text>
          </View>
        </ScrollView>
      )}

      {/* 5. PHONE LOGIN */}
      {currentScreen === 'phone_login' && (
        <ScrollView contentContainerStyle={styles.scrollContentContainer} style={styles.lightWrapper}>
          <View style={styles.navHeader}>
            <TouchableOpacity onPress={onPrev} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.backButton}>
              <HelpCircle size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.lightCenter}>
            <View style={styles.illustrationCard}>
              <Smartphone size={36} color="#2563EB" />
            </View>

            <Text style={styles.lightHeadline}>Welcome to NUKKD</Text>
            <Text style={[styles.lightDesc, { marginBottom: 24 }]}>
              Enter your mobile number to continue and securely access your neighborhood.
            </Text>

            <View style={styles.inputRow}>
              <View style={styles.countryCodeBox}>
                <IndiaFlag />
                <Text style={styles.countryCodeText}>+91</Text>
              </View>
              <View style={styles.phoneNumberInputContainer}>
                <TextInput
                  id="input-phone"
                  value={phoneNumber}
                  onChangeText={(val) => setPhoneNumber(val.replace(/\D/g, ''))}
                  maxLength={10}
                  keyboardType="number-pad"
                  placeholder="9876543210"
                  placeholderTextColor="#9CA3AF"
                  style={styles.phoneInput}
                />
                {phoneNumber.length === 10 && (
                  <View style={styles.checkIconBox}>
                    <Check size={10} color="#FFFFFF" strokeWidth={4} />
                  </View>
                )}
              </View>
            </View>

            <TouchableOpacity
              id="btn-phone-continue"
              disabled={phoneNumber.length !== 10}
              style={[
                styles.primaryButton, 
                { 
                  backgroundColor: phoneNumber.length === 10 ? '#2563EB' : '#D1D5DB',
                  marginTop: 20,
                  width: '100%'
                }
              ]}
              onPress={async () => {
                try {
                  await apiClient.post('/auth/phone-login', { phone: phoneNumber });
                  setUserData(prev => ({ ...prev, phone: phoneNumber }));
                  onNext('otp_verify');
                } catch (err) {
                  console.log('Phone login error:', err);
                  // Fallback for offline testing
                  setUserData(prev => ({ ...prev, phone: phoneNumber }));
                  onNext('otp_verify');
                }
              }}
            >
              <Text style={styles.primaryButtonText}>Continue</Text>
              <ArrowRight size={16} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialButtonsRow}>
              <TouchableOpacity 
                style={styles.socialBtn}
                onPress={handleGoogleSignIn}
              >
                <View style={styles.googleIconCircle}>
                  <Svg width="14" height="14" viewBox="0 0 24 24">
                    <Path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <Path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <Path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      fill="#FBBC05"
                    />
                    <Path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </Svg>
                </View>
                <Text style={styles.socialBtnText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.socialBtn}
                onPress={() => {
                  setUserData(prev => ({ ...prev, fullName: 'Apple User' }));
                  onNext('location_perm');
                }}
              >
                <View style={[styles.googleIconCircle, { backgroundColor: '#111827', borderRadius: 7 }]}>
                  {/* Apple White Logo (Simple placeholder or Apple character) */}
                  <Text style={{ color: '#FFFFFF', fontSize: 9, fontWeight: 'bold', marginTop: -1 }}></Text>
                </View>
                <Text style={styles.socialBtnText}>Apple</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={{ paddingVertical: 12, marginTop: 12, width: '100%', alignItems: 'center' }}
              onPress={() => {
                setUserData(prev => ({ ...prev, fullName: 'Guest User', isGuest: true }));
                onNext('location_perm');
              }}
            >
              <Text style={styles.guestLink}>Continue as Guest</Text>
            </TouchableOpacity>

            <View style={[styles.shieldNotice, { marginTop: 24 }]}>
              <Shield size={16} color="#2563EB" style={{ marginRight: 8, marginTop: 2 }} />
              <Text style={styles.shieldNoticeText}>
                Your number is used only for secure login and account verification. We never share your personal information.
              </Text>
            </View>
          </View>
        </ScrollView>
      )}

      {/* 6. OTP VERIFICATION */}
      {currentScreen === 'otp_verify' && (
        <ScrollView contentContainerStyle={styles.scrollContentContainer} style={styles.lightWrapper}>
          <View style={styles.navHeader}>
            <TouchableOpacity onPress={onPrev} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.backButton}>
              <HelpCircle size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.lightCenter}>
            <View style={styles.illustrationCard}>
              <Shield size={36} color="#2563EB" />
            </View>

            <Text style={styles.lightHeadline}>Verify Your Number</Text>
            <Text style={styles.lightDesc}>
              We've sent a 6-digit verification code to <Text style={{ fontWeight: 'bold', color: '#1F2937' }}>+91 {phoneNumber.substring(0, 2)}XXXXXX{phoneNumber.substring(8)}</Text>
            </Text>
            <TouchableOpacity onPress={onPrev}>
              <Text style={styles.changeNumberText}>Change Number</Text>
            </TouchableOpacity>

            <Animated.View style={[
              styles.otpInputRow,
              { transform: [{ translateX: shakeAnim }] }
            ]}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={otpRefs[index]}
                  value={digit}
                  onChangeText={(val) => handleOtpChange(index, val)}
                  maxLength={1}
                  keyboardType="number-pad"
                  style={[
                    styles.otpBox,
                    (otpError) ? styles.otpBoxError : (otpSuccess) ? styles.otpBoxSuccess : null
                  ]}
                />
              ))}
            </Animated.View>

            {otpError && (
              <Text style={styles.errorText}>The code you entered is incorrect. Please try again.</Text>
            )}

            {otpSuccess && (
              <Text style={styles.successText}>Verification Successful! Transitioning...</Text>
            )}

            {otpStateMode === 'expired' && (
              <View style={styles.warningCard}>
                <AlertTriangle size={18} color="#B45309" style={{ marginRight: 8, marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.warningTitle}>Warning card</Text>
                  <Text style={styles.warningDesc}>Your verification code has expired.</Text>
                  <TouchableOpacity onPress={() => { setOtpTimer(30); setOtpStateMode('normal'); }}>
                    <Text style={styles.resendWarningLink}>Request New OTP</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            <TouchableOpacity
              id="btn-otp-verify"
              style={[styles.primaryButton, { width: '100%', backgroundColor: '#2563EB', marginTop: 12 }]}
              onPress={verifyOtpCode}
            >
              <Text style={styles.primaryButtonText}>Verify & Continue</Text>
            </TouchableOpacity>

            <View style={styles.resendContainer}>
              {otpTimer > 0 ? (
                <Text style={styles.timerText}>Didn't receive the code? Resend in <Text style={{ fontWeight: 'bold', color: '#1F2937' }}>00:{otpTimer < 10 ? `0${otpTimer}` : otpTimer}</Text></Text>
              ) : (
                <View style={{ alignItems: 'center' }}>
                  <TouchableOpacity onPress={() => { setOtpTimer(30); setOtpStateMode('normal'); }}>
                    <Text style={styles.resendLink}>Resend OTP</Text>
                  </TouchableOpacity>
                  <Text style={styles.resendCallText}>Receive via Call (after 60 seconds)</Text>
                </View>
              )}
            </View>

            <View style={styles.shieldNotice}>
              <Shield size={16} color="#6B7280" style={{ marginRight: 8 }} />
              <Text style={styles.shieldNoticeText}>Your verification code is encrypted and valid for 5 minutes.</Text>
            </View>

            {/* Test buttons for layout validation */}
            <View style={styles.testPanel}>
              <Text style={styles.testPanelTitle}>Reviewer State Tester Panel</Text>
              <View style={styles.testPanelButtons}>
                <TouchableOpacity 
                  style={[styles.testBtn, { backgroundColor: '#DCFCE7' }]}
                  onPress={() => {
                    setOtp(['1','2','3','4','5','6']);
                    setOtpStateMode('normal');
                    setOtpError(false);
                  }}
                >
                  <Text style={[styles.testBtnText, { color: '#15803D' }]}>Valid OTP (123456)</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.testBtn, { backgroundColor: '#FEE2E2' }]}
                  onPress={() => {
                    setOtp(['9','9','9','9','9','9']);
                    setOtpStateMode('wrong');
                    setOtpError(true);
                  }}
                >
                  <Text style={[styles.testBtnText, { color: '#B91C1C' }]}>Wrong State</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.testBtn, { backgroundColor: '#FEF3C7' }]}
                  onPress={() => {
                    setOtpStateMode('expired');
                    setOtpError(false);
                    setOtpSuccess(false);
                  }}
                >
                  <Text style={[styles.testBtnText, { color: '#B45309' }]}>Expired State</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      )}

      {/* 7. CREATE ACCOUNT */}
      {currentScreen === 'create_account' && (
        <ScrollView contentContainerStyle={styles.scrollContentContainer} style={styles.lightWrapper}>
          <View style={styles.navHeader}>
            <TouchableOpacity onPress={onPrev} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onNext('choose_interests')}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.lightCenter}>
            <Text style={styles.lightHeadline}>Create Your Account</Text>
            <Text style={styles.lightDesc}>Complete your profile to personalize your NUKKD experience.</Text>

            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <View style={styles.inputBoxWithIcon}>
                  <User size={18} color="#9CA3AF" style={{ marginRight: 10 }} />
                  <TextInput
                    id="input-account-name"
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Enter your full name"
                    placeholderTextColor="#9CA3AF"
                    style={styles.formInput}
                  />
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, { color: '#2563EB' }]}>Email Address</Text>
                <View style={[styles.inputBoxWithIcon, { borderColor: '#93C5FD' }]}>
                  <Mail size={18} color="#2563EB" style={{ marginRight: 10 }} />
                  <TextInput
                    id="input-account-email"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Enter your email"
                    placeholderTextColor="#9CA3AF"
                    style={styles.formInput}
                  />
                </View>
                <Text style={styles.fieldHelperText}>Optional</Text>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Date of Birth</Text>
                <View style={styles.inputBoxWithIcon}>
                  <Calendar size={18} color="#9CA3AF" style={{ marginRight: 10 }} />
                  <TextInput
                    id="input-account-dob"
                    value={dob}
                    onChangeText={setDob}
                    placeholder="YYYY-MM-DD"
                    placeholderTextColor="#9CA3AF"
                    style={styles.formInput}
                  />
                </View>
                <Text style={styles.fieldHelperText}>Optional • YYYY-MM-DD</Text>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Gender</Text>
                <View style={styles.genderRow}>
                  {['Male', 'Female', 'Other', 'Prefer not to say'].map((g) => (
                    <TouchableOpacity
                      key={g}
                      style={[styles.genderBtn, gender === g ? styles.genderBtnActive : null]}
                      onPress={() => setGender(g)}
                    >
                      <Text style={[styles.genderBtnText, gender === g ? styles.genderBtnTextActive : null]}>{g}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.shieldNotice}>
              <Shield size={16} color="#4B5563" style={{ marginRight: 8 }} />
              <Text style={styles.shieldNoticeText}>Your personal information is secure and will only be used to improve your experience.</Text>
            </View>

            <TouchableOpacity
              id="btn-account-continue"
              disabled={fullName.trim() === ''}
              style={[
                styles.primaryButton,
                { 
                  backgroundColor: fullName.trim() !== '' ? '#2563EB' : '#D1D5DB',
                  width: '100%',
                  marginTop: 20
                }
              ]}
              onPress={() => {
                setUserData(prev => ({
                  ...prev,
                  fullName,
                  email,
                  dob,
                  gender
                }));
                onNext('choose_interests');
              }}
            >
              <Text style={styles.primaryButtonText}>Continue</Text>
              <ArrowRight size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {/* 8. CHOOSE INTERESTS */}
      {currentScreen === 'choose_interests' && (
        <ScrollView contentContainerStyle={styles.scrollContentContainer} style={styles.lightWrapper}>
          <View style={styles.navHeader}>
            <TouchableOpacity onPress={onPrev} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Choose Interests</Text>
            <View style={{ width: 40 }} />
          </View>

          <View style={styles.lightCenter}>
            <Text style={styles.lightHeadline}>What do you need?</Text>
            <Text style={styles.lightDesc}>Select at least <Text style={{ fontWeight: 'bold', color: '#2563EB' }}>5 interests</Text> to curate your neighborhood dashboard experience.</Text>

            <View style={styles.chipsContainer}>
              {INTERESTS.map((interest) => {
                const isSelected = selectedInterests.includes(interest.id);
                return (
                  <TouchableOpacity
                    key={interest.id}
                    style={[styles.interestChip, isSelected ? styles.interestChipActive : null]}
                    onPress={() => handleInterestToggle(interest.id)}
                  >
                    {getInterestIcon(interest.id, isSelected ? '#FFFFFF' : '#374151')}
                    <Text style={[styles.interestChipText, isSelected ? styles.interestChipTextActive : null]}>
                      {interest.label}
                    </Text>
                    {isSelected && <Check size={12} color="#FFFFFF" strokeWidth={3} style={{ marginLeft: 4 }} />}
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.progressContainer}>
              <Text style={styles.progressLabel}>Selected Interests:</Text>
              <Text style={styles.progressValue}>{selectedInterests.length} of 5 required</Text>
            </View>

            <TouchableOpacity
              id="btn-interests-continue"
              disabled={selectedInterests.length < 5}
              style={[
                styles.primaryButton,
                { 
                  backgroundColor: selectedInterests.length >= 5 ? '#2563EB' : '#D1D5DB',
                  width: '100%',
                  marginTop: 20
                }
              ]}
              onPress={() => {
                setUserData(prev => ({
                  ...prev,
                  interests: selectedInterests
                }));
                onNext('home');
              }}
            >
              <Text style={styles.primaryButtonText}>Go to Home Screen</Text>
              <ArrowRight size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContentContainer: {
    paddingBottom: 40,
  },
  splashContainer: {
    flex: 1,
    backgroundColor: '#070C24',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: height * 0.42,
  },
  splashLogoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumLogoBox: {
    width: 100,
    height: 100,
    borderRadius: 28,
    backgroundColor: '#0E1736',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00D2FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 32,
    borderWidth: 2,
    borderColor: '#00D2FF',
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: 65,
  },
  splashTitleText: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  uWrapper: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  cyanDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00D2FF',
  },
  splashSubtitle: {
    fontSize: 9.5,
    color: '#3B82F6',
    letterSpacing: 3,
    marginTop: 14,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  splashFooter: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center',
  },
  splashFooterText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600',
  },
  welcomeHeader: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  welcomeLogoText: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  welcomeCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  gridVisualContainer: {
    width: 240,
    height: 240,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginVertical: 24,
  },
  welcomeNode: {
    position: 'absolute',
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  nodeCenter: {
    width: 96,
    height: 96,
    backgroundColor: '#1E3A8A',
    borderColor: '#3B82F6',
    borderRadius: 24,
    zIndex: 2,
    shadowColor: '#2563EB',
    shadowOpacity: 0.35,
    shadowRadius: 15,
  },
  nodeCenterText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#93C5FD',
    marginTop: 4,
    letterSpacing: 1,
  },
  nodeTL: {
    width: 60,
    height: 60,
    top: 10,
    left: 10,
  },
  nodeTR: {
    width: 60,
    height: 60,
    top: 10,
    right: 10,
  },
  nodeBL: {
    width: 60,
    height: 60,
    bottom: 10,
    left: 10,
  },
  nodeBR: {
    width: 60,
    height: 60,
    bottom: 10,
    right: 10,
  },
  nodeSubText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#D1D5DB',
    marginTop: 4,
  },
  welcomeHeadline: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 34,
    marginTop: 16,
  },
  welcomeDescription: {
    fontSize: 13,
    color: '#93C5FD',
    textAlign: 'center',
    opacity: 0.7,
    marginTop: 12,
    lineHeight: 18,
    paddingHorizontal: 16,
  },
  welcomeFooterButtons: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 4,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 8,
  },
  secondaryButton: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  lightWrapper: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 24,
  },
  navHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
    height: 48,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  skipText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6B7280',
  },
  lightCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  illustrationCard: {
    width: 140,
    height: 140,
    borderRadius: 24,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  lightHeadline: {
    fontSize: 24,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'center',
  },
  lightDesc: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 8,
    paddingHorizontal: 8,
  },
  permissionItemsGrid: {
    width: '100%',
    gap: 10,
    marginTop: 24,
  },
  permissionItem: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  itemIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  itemDesc: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 1,
  },
  shieldNotice: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    marginTop: 20,
    width: '100%',
  },
  shieldNoticeText: {
    flex: 1,
    fontSize: 10,
    color: '#4B5563',
    lineHeight: 14,
  },
  lightFooter: {
    width: '100%',
    marginTop: 24,
  },
  lightSecondaryBtn: {
    height: 50,
    borderRadius: 16,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  lightSecondaryBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  settingsDisclaimer: {
    fontSize: 10,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 8,
  },
  notificationCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 12,
    alignItems: 'flex-start',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardHeaderTitle: {
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 6,
  },
  cardDesc: {
    fontSize: 10,
    color: '#4B5563',
  },
  indiaFlag: {
    width: 20,
    height: 14,
    borderWidth: 0.5,
    borderColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  inputRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginTop: 16,
  },
  countryCodeBox: {
    width: 76,
    height: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  countryCodeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
  },
  phoneNumberInputContainer: {
    flex: 1,
    height: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  checkIconBox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    paddingHorizontal: 12,
  },
  socialButtonsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  socialBtn: {
    flex: 1,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  googleIconCircle: {
    width: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  guestLink: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#6B7280',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  changeNumberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 6,
  },
  otpInputRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    marginVertical: 24,
  },
  otpBox: {
    width: 44,
    height: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  otpBoxError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
    color: '#991B1B',
  },
  otpBoxSuccess: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
    color: '#065F46',
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  successText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  warningCard: {
    width: '100%',
    padding: 14,
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: 16,
    flexDirection: 'row',
    marginBottom: 16,
  },
  warningTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#92400E',
  },
  warningDesc: {
    fontSize: 10,
    color: '#B45309',
    marginTop: 2,
  },
  resendWarningLink: {
    fontSize: 12,
    fontWeight: '900',
    color: '#2563EB',
    textDecorationLine: 'underline',
    marginTop: 4,
  },
  resendContainer: {
    marginTop: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  timerText: {
    fontSize: 12,
    color: '#6B7280',
  },
  resendLink: {
    fontSize: 12,
    fontWeight: '900',
    color: '#2563EB',
  },
  resendCallText: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 4,
  },
  testPanel: {
    width: '100%',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 16,
    marginTop: 20,
  },
  testPanelTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  testPanelButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  testBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  testBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  formContainer: {
    width: '100%',
    gap: 16,
    marginTop: 16,
  },
  inputContainer: {
    width: '100%',
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  inputBoxWithIcon: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  formInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  fieldHelperText: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 4,
  },
  genderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genderBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  genderBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  genderBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  genderBtnTextActive: {
    color: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
    width: '100%',
  },
  interestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    gap: 6,
  },
  interestChipActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  interestChipText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  interestChipTextActive: {
    color: '#FFFFFF',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(239, 246, 255, 0.5)',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 16,
    padding: 14,
    width: '100%',
    marginTop: 20,
  },
  progressLabel: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '500',
  },
  progressValue: {
    fontSize: 12,
    fontWeight: '900',
    color: '#2563EB',
  }
});
