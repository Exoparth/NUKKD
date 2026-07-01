import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { 
  Zap, Droplet, Hammer, Paintbrush, Bug, Wrench, Shield, Scissors, 
  Sparkles, Tv, Dumbbell, BookOpen, Heart, User, Activity, Gift, 
  Car, Truck, Shovel, Key, RefreshCw, Star, ShieldCheck, Wind,
  Users, Coffee, Trophy, Briefcase
} from 'lucide-react-native';

const FALLBACK_ICONS = {
  'Electrical Services': { component: Zap, bg: '#FEF3C7', color: '#D97706' },
  'Electrician': { component: Zap, bg: '#FEF3C7', color: '#D97706' },
  'Plumbing Services': { component: Droplet, bg: '#DBEAFE', color: '#2563EB' },
  'Plumber': { component: Droplet, bg: '#DBEAFE', color: '#2563EB' },
  'Carpentry': { component: Hammer, bg: '#FFEDD5', color: '#EA580C' },
  'Carpenter': { component: Hammer, bg: '#FFEDD5', color: '#EA580C' },
  'Painting & Wall Services': { component: Paintbrush, bg: '#E0E7FF', color: '#4F46E5' },
  'Painter': { component: Paintbrush, bg: '#E0E7FF', color: '#4F46E5' },
  'Pest Control': { component: Bug, bg: '#FFE4E6', color: '#E11D48' },
  'Home Maintenance': { component: Wrench, bg: '#F1F5F9', color: '#475569' },
  'Handyman': { component: Wrench, bg: '#F1F5F9', color: '#475569' },
  'Smart Home & Security': { component: ShieldCheck, bg: '#ECFDF5', color: '#059669' },
  'Beauty at Home': { component: Scissors, bg: '#FCE7F3', color: '#DB2777' },
  'Spa & Wellness at Home': { component: Heart, bg: '#F3E8FF', color: '#9333EA' },
  'Baby & Elder Care': { component: User, bg: '#D1FAE5', color: '#059669' },
  'Home Cleaning': { component: Sparkles, bg: '#E0F2FE', color: '#0284C7' },
  'Appliance Repair & Installation': { component: Tv, bg: '#E0F2FE', color: '#0284C7' },
  'Laundry Services': { component: Wind, bg: '#F5F3FF', color: '#7C3AED' },
  'Pet Care': { component: Heart, bg: '#FFE4E6', color: '#DC2626' },
  'Automobile at Home': { component: Car, bg: '#EFF6FF', color: '#1D4ED8' },
  'Home Shifting': { component: Truck, bg: '#FEF3C7', color: '#B45309' },
  'Event Services at Home': { component: Gift, bg: '#FEF9C3', color: '#CA8A04' },
  'Gardening': { component: Shovel, bg: '#DCFCE7', color: '#15803D' },
  'Healthcare at Home': { component: Activity, bg: '#FFE4E6', color: '#DC2626' },
  'Meet Locals': { component: Users, bg: '#FFE4E6', color: '#E11D48' },
  'Meet Neighbors': { component: Users, bg: '#FFE4E6', color: '#E11D48' },
  'Cricket Buddies': { component: Trophy, bg: '#FEF3C7', color: '#D97706' },
  'Gym Partners': { component: Dumbbell, bg: '#E0E7FF', color: '#4F46E5' },
  'Book Club Members': { component: BookOpen, bg: '#D1FAE5', color: '#059669' },
  'Startup Networking': { component: Briefcase, bg: '#EFF6FF', color: '#1D4ED8' }
};

export const ServiceIcon3D = ({ name, size = 'md', showLabel = false, style }) => {
  const fallback = FALLBACK_ICONS[name] || { component: Wrench, bg: '#F9FAFB', color: '#4B5563' };
  const IconComponent = fallback.component;

  let sizeNum = 48;
  let iconSize = 24;
  if (size === 'sm') {
    sizeNum = 36;
    iconSize = 18;
  } else if (size === 'lg') {
    sizeNum = 56;
    iconSize = 28;
  } else if (size === 'xl') {
    sizeNum = 80;
    iconSize = 40;
  }

  return (
    <View style={styles.outerContainer}>
      <View style={[
        styles.iconBox, 
        { 
          width: sizeNum, 
          height: sizeNum, 
          borderRadius: sizeNum * 0.35, 
          backgroundColor: fallback.bg 
        }, 
        style
      ]}>
        <IconComponent size={iconSize} color={fallback.color} />
      </View>
      {showLabel && (
        <Text style={styles.label} numberOfLines={1}>
          {name}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4B5563',
    marginTop: 4,
    textAlign: 'center',
    width: '100%',
  }
});
