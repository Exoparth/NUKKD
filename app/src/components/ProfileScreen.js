import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Image, 
  Alert 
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
  Building
} from 'lucide-react-native';

export const ProfileScreen = ({
  onBack,
  onScreenChange,
  userData,
  setUserData,
  onLogout
}) => {
  const [nameInput, setNameInput] = useState(userData.fullName || 'Chandra');
  const [emailInput, setEmailInput] = useState(userData.email || 'chandrapsingh009@gmail.com');
  const [isBusinessOwner, setIsBusinessOwner] = useState(false);

  const handleUpdateProfile = () => {
    setUserData({
      ...userData,
      fullName: nameInput,
      email: emailInput
    });
    Alert.alert('Profile Updated', 'Profile updated successfully!');
  };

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
        <TouchableOpacity onPress={handleUpdateProfile} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card Summary */}
        <View style={styles.profileSummaryCard}>
          <View style={{ position: 'relative' }}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }} 
              style={styles.avatarImg} 
            />
            <View style={styles.onlineDot} />
          </View>
          <View style={{ alignItems: 'flex-start' }}>
            <Text style={styles.summaryName}>{userData.fullName || 'Chandra'}</Text>
            <Text style={styles.summaryDesc}>Verified Resident • Noida West</Text>
            <View style={styles.tierBadge}>
              <ShieldCheck size={10} color="#2563EB" />
              <Text style={styles.tierBadgeText}>Gold Tier Member</Text>
            </View>
          </View>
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
                Alert.alert(
                  'Merchant Registration',
                  nextStatus 
                    ? 'Congratulations! Your business is pending verification on NUKKD.' 
                    : 'Business Mode disabled!'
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
  }
});
