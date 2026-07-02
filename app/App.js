import React, { useState, useEffect } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { 
  Compass, 
  ShoppingBag, 
  Users, 
  Clock, 
  User 
} from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from './src/api/apiClient';

// Import components
import { SplashWelcome } from './src/components/SplashWelcome';
import { HomeSearch, SearchScreen, CategoryScreen } from './src/components/HomeSearch';
import { MarketplaceFlow } from './src/components/MarketplaceFlow';
import { ServicesFlow } from './src/components/ServicesFlow';
import { CommunityFlow } from './src/components/CommunityFlow';
import { OtherScreens } from './src/components/OtherScreens';
import { ProfileScreen } from './src/components/ProfileScreen';
import { NearbyActivitiesFlow } from './src/components/NearbyActivitiesFlow';
import { MeetLocalsFlow } from './src/components/MeetLocalsFlow';

function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [screenHistory, setScreenHistory] = useState([]);
  
  // Selected detailed elements
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [selectedServiceCategory, setSelectedServiceCategory] = useState('All');
  const [selectedLocalInterest, setSelectedLocalInterest] = useState('All');

  // Global Session User Data
  const [userData, setUserData] = useState({
    phone: '',
    fullName: '',
    email: '',
    dob: '',
    gender: 'Prefer not to say',
    interests: [],
    isGuest: false
  });

  // Navigation handlers
  const navigateTo = (nextScreen) => {
    setScreenHistory((prev) => [...prev, currentScreen]);
    setCurrentScreen(nextScreen);
  };

  const navigateBack = () => {
    if (screenHistory.length > 0) {
      const prev = screenHistory[screenHistory.length - 1];
      setScreenHistory((prevHist) => prevHist.slice(0, -1));
      setCurrentScreen(prev);
    } else {
      setCurrentScreen('home');
    }
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      const startTime = Date.now();
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (token) {
          // Set authorization header globally
          apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
          const response = await apiClient.get('/auth/me');
          const user = response.data;
          
          const normalizeInterests = (ints = []) => {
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
            return [...new Set(ints.map(item => idMap[item] || item))];
          };

          setUserData({
            phone: user.phone || '',
            fullName: user.fullName || '',
            email: user.email || '',
            dob: user.dob || '',
            gender: user.gender || 'Prefer not to say',
            interests: normalizeInterests(user.interests || []),
            profilePicUrl: user.profilePicUrl || '',
            isGuest: false
          });

          const elapsedTime = Date.now() - startTime;
          const remainingTime = Math.max(0, 2000 - elapsedTime);
          setTimeout(() => {
            setCurrentScreen('home');
          }, remainingTime);
        } else {
          const elapsedTime = Date.now() - startTime;
          const remainingTime = Math.max(0, 2000 - elapsedTime);
          setTimeout(() => {
            setCurrentScreen('welcome');
          }, remainingTime);
        }
      } catch (err) {
        console.log('Auto-login error:', err);
        await AsyncStorage.removeItem('userToken');
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, 2000 - elapsedTime);
        setTimeout(() => {
          setCurrentScreen('welcome');
        }, remainingTime);
      }
    };

    checkLoginStatus();
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userToken');
      delete apiClient.defaults.headers.common['Authorization'];
    } catch (e) {
      console.log('Logout token clear error:', e);
    }
    setScreenHistory([]);
    setUserData({
      phone: '',
      fullName: '',
      email: '',
      dob: '',
      gender: '',
      interests: [],
      isGuest: false
    });
    setCurrentScreen('welcome');
  };

  const handleTabClick = (targetTab) => {
    if (currentScreen === targetTab) return;
    setScreenHistory([]);
    setCurrentScreen(targetTab);
  };

  // Determine if a bottom navigation bar should be visible on the current screen
  const isTabBarVisible = [
    'home',
    'marketplace',
    'community',
    'orders',
    'profile'
  ].includes(currentScreen);

  const isDarkScreen = ['splash', 'welcome'].includes(currentScreen);

  const renderActiveScreen = () => {
    // A. ONBOARDING SCREENS SPLIT
    if ([
      'splash', 
      'welcome', 
      'location_perm', 
      'notif_perm', 
      'phone_login', 
      'otp_verify', 
      'create_account', 
      'choose_interests'
    ].includes(currentScreen)) {
      return (
        <SplashWelcome
          currentScreen={currentScreen}
          onNext={navigateTo}
          onPrev={navigateBack}
          userData={userData}
          setUserData={setUserData}
        />
      );
    }

    // B. HOME / GENERAL SEARCH
    if (currentScreen === 'home') {
      return (
        <HomeSearch
          onScreenChange={navigateTo}
          onSelectExpert={setSelectedExpert}
          onSelectProduct={setSelectedProduct}
          onSelectBusiness={setSelectedBusiness}
          userData={userData}
          onSelectCategory={setSelectedServiceCategory}
          onSelectLocalInterest={setSelectedLocalInterest}
        />
      );
    }

    if (currentScreen === 'activities') {
      return (
        <NearbyActivitiesFlow
          onScreenChange={navigateTo}
          onBack={navigateBack}
          userData={userData}
        />
      );
    }

    if (currentScreen === 'meet_locals') {
      return (
        <MeetLocalsFlow
          onBack={navigateBack}
          onScreenChange={navigateTo}
          initialInterest={selectedLocalInterest}
        />
      );
    }

    if (currentScreen === 'search') {
      return (
        <SearchScreen
          onBack={navigateBack}
          onScreenChange={navigateTo}
          onSelectProduct={setSelectedProduct}
        />
      );
    }

    if (currentScreen === 'categories') {
      return (
        <CategoryScreen
          onBack={navigateBack}
          onScreenChange={navigateTo}
          onSelectCategory={setSelectedServiceCategory}
          onSelectLocalInterest={setSelectedLocalInterest}
        />
      );
    }

    // C. SERVICES DIRECTORY FLOW
    if ([
      'services', 
      'expert_profile', 
      'booking_flow', 
      'booking_success'
    ].includes(currentScreen)) {
      return (
        <ServicesFlow
          currentScreen={currentScreen}
          selectedExpert={selectedExpert}
          onScreenChange={navigateTo}
          onBack={navigateBack}
          onSelectExpert={setSelectedExpert}
          userData={userData}
          setUserData={setUserData}
          initialCategory={selectedServiceCategory}
        />
      );
    }

    // D. MARKETPLACE ACQUISITIONS FLOW
    if ([
      'marketplace', 
      'product_details', 
      'checkout', 
      'order_success'
    ].includes(currentScreen)) {
      return (
        <MarketplaceFlow
          currentScreen={currentScreen}
          selectedProduct={selectedProduct}
          onScreenChange={navigateTo}
          onBack={navigateBack}
          onSelectProduct={setSelectedProduct}
          userData={userData}
          setUserData={setUserData}
        />
      );
    }

    // E. COMMUNITY & SHOP REGISTRATION
    if ([
      'community', 
      'create_post', 
      'businesses', 
      'business_details'
    ].includes(currentScreen)) {
      return (
        <CommunityFlow
          currentScreen={currentScreen}
          selectedBusiness={selectedBusiness}
          onScreenChange={navigateTo}
          onBack={navigateBack}
          onSelectBusiness={setSelectedBusiness}
          userData={userData}
          setUserData={setUserData}
        />
      );
    }

    // F. SECONDARY SHEETS UTILITIES
    if ([
      'chat', 
      'notifications', 
      'wallet', 
      'referral', 
      'orders'
    ].includes(currentScreen)) {
      return (
        <OtherScreens
          currentScreen={currentScreen}
          onScreenChange={navigateTo}
          onBack={navigateBack}
          userData={userData}
          setUserData={setUserData}
        />
      );
    }

    // G. PROFILE TAB SCREEN
    if (currentScreen === 'profile') {
      return (
        <ProfileScreen
          onBack={navigateBack}
          onScreenChange={navigateTo}
          userData={userData}
          setUserData={setUserData}
          onLogout={handleLogout}
        />
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDarkScreen ? '#070C24' : '#FFFFFF' }]}>
      <StatusBar 
        barStyle={isDarkScreen ? 'light-content' : 'dark-content'} 
        backgroundColor={isDarkScreen ? '#070C24' : '#FFFFFF'} 
      />
      <View style={styles.screenWrapper}>
        {renderActiveScreen()}
      </View>

      {/* --- DYNAMIC STICKY BOTTOM TAB NAVIGATION BAR --- */}
      {isTabBarVisible && (
        <View style={styles.tabBar}>
          <TouchableOpacity
            onPress={() => handleTabClick('home')}
            style={styles.tabItem}
          >
            <Compass size={22} color={currentScreen === 'home' ? '#2563EB' : '#9CA3AF'} />
            <Text style={[styles.tabItemText, currentScreen === 'home' ? styles.tabItemTextActive : null]}>Explore</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleTabClick('marketplace')}
            style={styles.tabItem}
          >
            <ShoppingBag size={22} color={currentScreen === 'marketplace' ? '#8B5CF6' : '#9CA3AF'} />
            <Text style={[styles.tabItemText, currentScreen === 'marketplace' ? styles.tabItemTextActive : null]}>Buy/Sell</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleTabClick('community')}
            style={styles.tabItem}
          >
            <Users size={22} color={currentScreen === 'community' ? '#10B981' : '#9CA3AF'} />
            <Text style={[styles.tabItemText, currentScreen === 'community' ? styles.tabItemTextActive : null]}>Community</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleTabClick('orders')}
            style={styles.tabItem}
          >
            <Clock size={22} color={currentScreen === 'orders' ? '#F59E0B' : '#9CA3AF'} />
            <Text style={[styles.tabItemText, currentScreen === 'orders' ? styles.tabItemTextActive : null]}>Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleTabClick('profile')}
            style={styles.tabItem}
          >
            <User size={22} color={currentScreen === 'profile' ? '#2563EB' : '#9CA3AF'} />
            <Text style={[styles.tabItemText, currentScreen === 'profile' ? styles.tabItemTextActive : null]}>Profile</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  screenWrapper: {
    flex: 1,
    overflow: 'hidden',
  },
  tabBar: {
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 4,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabItemText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#9CA3AF',
    marginTop: 2,
  },
  tabItemTextActive: {
    color: '#111827',
  },
});

export default App;
