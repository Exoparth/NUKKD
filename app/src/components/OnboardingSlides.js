import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, SafeAreaView } from 'react-native';
import { Users, Compass, MessageSquare, ArrowRight } from 'lucide-react-native';
import NukkdLogo from './NukkdLogo';

const { width } = Dimensions.get('window');

export default function OnboardingSlides({ onComplete, onSkip }) {
  const [activeStep, setActiveStep] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'Meet Your Neighborhood',
      subtitle: 'VERIFIED RESIDENTS',
      description: 'Nukkd brings you closer to the people living right next door. Join a private, safe space designed exclusively for verified locals.',
      accentColor: '#76937B',
      illustration: (
        <View style={styles.illustrationContainer}>
          {/* Pulsing circle background */}
          <View style={[styles.pulseCircle, { borderColor: '#76937B40' }]} />
          <View style={styles.centerNode}>
            <View style={styles.primaryNodeIcon}>
              <Users size={30} color="#FDFCFB" />
            </View>
          </View>
          {/* Surrounding nodes */}
          <View style={[styles.floatingBadge, styles.topLeftBadge]}>
            <Text style={styles.badgeText}>You</Text>
          </View>
          <View style={[styles.floatingBadgeIcon, styles.bottomLeftBadge]}>
            <Users size={12} color="#121212" />
          </View>
          <View style={[styles.floatingBadgeIcon, styles.topRightBadge]}>
            <Users size={14} color="#4A5D4E" />
          </View>
        </View>
      ),
    },
    {
      id: 2,
      title: 'Discover Local Events',
      subtitle: 'NEIGHBORHOOD HANG-OUTS',
      description: 'Discover community garage sales, weekend sports, park runs, or volunteer cleanups happening at your street corner right now.',
      accentColor: '#2C4C38',
      illustration: (
        <View style={styles.illustrationContainer}>
          <View style={styles.circleBg} />
          <View style={styles.compassContainer}>
            <Compass size={40} color="#FDFCFB" />
          </View>
          {/* Floating banner */}
          <View style={styles.notificationBanner}>
            <View style={styles.pingDot} />
            <Text style={styles.notificationText}>Block Party near you</Text>
          </View>
        </View>
      ),
    },
    {
      id: 3,
      title: 'Ask Real Neighbors',
      subtitle: 'TRUSTED RECOMMENDATIONS',
      description: 'Get verified recommendations from residents you can trust. Find the best plumber, local handyman, or hidden cafe around your block.',
      accentColor: '#76937B',
      illustration: (
        <View style={styles.illustrationContainer}>
          <View style={styles.chatBubblesContainer}>
            <View style={styles.buyerBubble}>
              <Text style={styles.buyerText}>Any good gardener near Main St?</Text>
            </View>
            <View style={styles.sellerBubble}>
              <Text style={styles.sellerText}>Alex does a fantastic job! 🌿</Text>
            </View>
          </View>
        </View>
      ),
    },
  ];

  const handleNext = () => {
    if (activeStep < slides.length - 1) {
      setActiveStep((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1);
    }
  };

  const currentSlide = slides[activeStep];

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <NukkdLogo size="sm" layout="icon-only" />
        <TouchableOpacity onPress={onSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>SKIP</Text>
        </TouchableOpacity>
      </View>

      {/* Main Illustration Area (Bento Frame) */}
      <View style={styles.illustrationOuter}>
        <View style={styles.gridOverlay} />
        {currentSlide.illustration}
      </View>

      {/* Slide Text Content */}
      <View style={styles.textContent}>
        <Text style={styles.subtitle}>{currentSlide.subtitle}</Text>
        <Text style={styles.title}>
          {currentSlide.title}
        </Text>
        <Text style={styles.description}>{currentSlide.description}</Text>
      </View>

      {/* Bottom controls / Navigation */}
      <View style={styles.bottomBar}>
        {/* Pagination Dots */}
        <View style={styles.dotsContainer}>
          {slides.map((_, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setActiveStep(index)}
              style={[
                styles.dot,
                index === activeStep ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        {/* Action Button stack */}
        <View style={styles.buttonStack}>
          {activeStep > 0 && (
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Text style={styles.backButtonText}>BACK</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleNext} style={styles.continueButton}>
            <Text style={styles.continueButtonText}>
              {activeStep === slides.length - 1 ? 'GET STARTED' : 'CONTINUE'}
            </Text>
            <ArrowRight size={14} color="#FDFCFB" style={styles.arrowIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#12121208',
    paddingBottom: 16,
    marginTop: 8,
  },
  skipButton: {
    paddingVertical: 6,
  },
  skipText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#121212',
    opacity: 0.6,
  },
  illustrationOuter: {
    flex: 1,
    aspectRatio: 1,
    maxHeight: 280,
    alignSelf: 'center',
    backgroundColor: '#FDFCFB',
    borderWidth: 1,
    borderColor: '#12121218',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  gridOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    opacity: 0.03,
  },
  illustrationContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pulseCircle: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
  },
  centerNode: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#4A5D4E15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryNodeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#4A5D4E',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  floatingBadge: {
    position: 'absolute',
    backgroundColor: '#76937B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FDFCFB',
  },
  topLeftBadge: {
    top: 32,
    left: 32,
  },
  floatingBadgeIcon: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FDFCFB',
    borderWidth: 1,
    borderColor: '#12121215',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  bottomLeftBadge: {
    bottom: 40,
    left: 48,
  },
  topRightBadge: {
    top: 64,
    right: 40,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E2ECE5',
    borderColor: '#76937B',
  },
  circleBg: {
    position: 'absolute',
    width: 176,
    height: 176,
    borderRadius: 88,
    backgroundColor: '#76937B15',
  },
  compassContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#76937B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  notificationBanner: {
    position: 'absolute',
    bottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDFCFB',
    borderWidth: 1,
    borderColor: '#76937B50',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  pingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4A5D4E',
    marginRight: 8,
  },
  notificationText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#121212',
  },
  chatBubblesContainer: {
    width: '80%',
    justifyContent: 'center',
  },
  buyerBubble: {
    backgroundColor: '#4A5D4E',
    padding: 12,
    borderRadius: 16,
    borderTopLeftRadius: 0,
    alignSelf: 'flex-start',
    maxWidth: '85%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buyerText: {
    fontSize: 11,
    color: '#FDFCFB',
  },
  sellerBubble: {
    backgroundColor: '#76937B',
    padding: 12,
    borderRadius: 16,
    borderTopRightRadius: 0,
    alignSelf: 'flex-end',
    maxWidth: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sellerText: {
    fontSize: 11,
    color: '#FDFCFB',
  },
  textContent: {
    alignItems: 'center',
    paddingHorizontal: 8,
    marginVertical: 16,
  },
  subtitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 2,
    marginBottom: 8,
    textAlign: 'center',
  },
  title: {
    fontSize: 26,
    fontFamily: 'Georgia',
    fontWeight: '300',
    color: '#121212',
    lineHeight: 32,
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 12,
    color: '#121212CC',
    lineHeight: 18,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  bottomBar: {
    width: '100%',
    marginTop: 16,
    marginBottom: 8,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  dot: {
    height: 3,
    borderRadius: 2,
    marginHorizontal: 3,
  },
  dotActive: {
    width: 24,
    backgroundColor: '#121212',
  },
  dotInactive: {
    width: 8,
    backgroundColor: '#12121220',
  },
  buttonStack: {
    flexDirection: 'row',
    gap: 12,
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
  continueButton: {
    flex: 2,
    height: 52,
    backgroundColor: '#121212',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  continueButtonText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#FDFCFB',
  },
  arrowIcon: {
    marginLeft: 4,
  },
});
