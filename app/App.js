import React, { useState, useEffect } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  SafeAreaView,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import components
import NukkdLogo from './src/components/NukkdLogo';
import OnboardingSlides from './src/components/OnboardingSlides';
import AuthForm from './src/components/AuthForm';
import ProfileSetup from './src/components/ProfileSetup';
import MainDashboardPreview from './src/components/MainDashboardPreview';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor="#FDFCFB" />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  // Navigation states: 'splash' | 'slides' | 'auth' | 'profile-setup' | 'dashboard'
  const [currentStep, setCurrentStep] = useState('splash');
  const [currentSubStep, setSubStep] = useState('profile'); // For profile setup: 'profile' | 'location' | 'interests'

  // User state
  const [user, setUser] = useState({
    fullName: '',
    email: '',
    profilePicUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrRFjVddBM-nlo8J-KcQ3dJLTWiNQi7EkZGO5Lyg4gpWhv-eRULQgYqpAZuz4xiOU_tlPcZTbCw-OC_iiisgTQyCCS9VCflESI3W4pXzBTmIE1dn7hAfdH42k2cuTdeZoGNV0s8dwFWUxrEluTxDdeT-0-gvpCxoX75OfyTEE0VNCWp9ZvJtNd_ozLPxPc5frcc9xsvPQ7UFT7xbmHzocy4RDfPq42sfLgdXbu9p8lJM75cjdy-ylf9HLPAGAx-PqMQymbzJjUaN0',
    username: '',
    bio: '',
    location: '',
    postalCode: '',
    interests: [],
  });

  // Splash timeout simulation
  useEffect(() => {
    if (currentStep === 'splash') {
      const timer = setTimeout(() => {
        setCurrentStep('slides');
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleAuthSuccess = (authData) => {
    setUser((prev) => ({
      ...prev,
      email: authData.email,
      fullName: authData.fullName,
      profilePicUrl: authData.profilePicUrl || prev.profilePicUrl,
    }));
    setCurrentStep('profile-setup');
    setSubStep('profile');
  };

  const handleUpdateProfile = (profileData) => {
    setUser((prev) => ({
      ...prev,
      ...profileData,
    }));
  };

  const handleReset = () => {
    setUser({
      fullName: '',
      email: '',
      profilePicUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrRFjVddBM-nlo8J-KcQ3dJLTWiNQi7EkZGO5Lyg4gpWhv-eRULQgYqpAZuz4xiOU_tlPcZTbCw-OC_iiisgTQyCCS9VCflESI3W4pXzBTmIE1dn7hAfdH42k2cuTdeZoGNV0s8dwFWUxrEluTxDdeT-0-gvpCxoX75OfyTEE0VNCWp9ZvJtNd_ozLPxPc5frcc9xsvPQ7UFT7xbmHzocy4RDfPq42sfLgdXbu9p8lJM75cjdy-ylf9HLPAGAx-PqMQymbzJjUaN0',
      username: '',
      bio: '',
      location: '',
      postalCode: '',
      interests: [],
    });
    setCurrentStep('splash');
  };

  return (
    <View style={styles.container}>
      {currentStep === 'splash' && (
        <SafeAreaView style={styles.splashContainer}>
          <View style={styles.logoWrapper}>
            <NukkdLogo size="xl" layout="vertical" />
          </View>
          <View style={styles.loaderWrapper}>
            <ActivityIndicator size="small" color="#4A5D4E" />
            <Text style={styles.loadingText}>connecting to neighbors...</Text>
          </View>
        </SafeAreaView>
      )}

      {currentStep === 'slides' && (
        <OnboardingSlides
          onComplete={() => setCurrentStep('auth')}
          onSkip={() => setCurrentStep('auth')}
        />
      )}

      {currentStep === 'auth' && (
        <AuthForm onSuccess={handleAuthSuccess} />
      )}

      {currentStep === 'profile-setup' && (
        <ProfileSetup
          currentSubStep={currentSubStep}
          setSubStep={setSubStep}
          userData={user}
          onUpdate={handleUpdateProfile}
          onComplete={() => setCurrentStep('dashboard')}
        />
      )}

      {currentStep === 'dashboard' && (
        <MainDashboardPreview user={user} onReset={handleReset} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  splashContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 48,
  },
  logoWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderWrapper: {
    alignItems: 'center',
    gap: 8,
  },
  loadingText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});

export default App;
