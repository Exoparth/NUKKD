import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Modal,
  Image,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Eye, EyeOff, AlertCircle, ArrowRight, Mail } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';
import NukkdLogo from './NukkdLogo';

export default function AuthForm({ onSuccess, userEmailFromMetadata = 'chandrapsingh009@gmail.com' }) {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  
  // OTP State
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSubmit = async () => {
    setError('');
    setSuccessMsg('');

    if (!email || !password || (!isLogin && !fullName)) {
      setError('Please fill in all fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      let response;
      if (isLogin) {
        response = await apiClient.post('/auth/login', { email, password });
      } else {
        response = await apiClient.post('/auth/register', { fullName, email, password });
        setShowOtp(true);
        setSuccessMsg(response.data.message || 'OTP sent successfully.');
        setLoading(false);
        return; 
      }
      
      const { token, ...userData } = response.data;
      await AsyncStorage.setItem('userToken', token);
      
      onSuccess(userData);
    } catch (err) {
      if (err.response?.data?.unverified) {
        setShowOtp(true);
        setError('Please verify your email first. A new OTP has been sent.');
      } else {
        const message = err.response?.data?.message || 'Authentication failed. Please try again.';
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError('');
    setSuccessMsg('');
    
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP.');
      return;
    }

    setLoading(true);
    try {
      const response = await apiClient.post('/auth/verify-otp', { email, otp });
      const { token, ...userData } = response.data;
      await AsyncStorage.setItem('userToken', token);
      onSuccess(userData);
    } catch (err) {
      const message = err.response?.data?.message || 'Verification failed.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const response = await apiClient.post('/auth/resend-otp', { email });
      setSuccessMsg(response.data.message || 'A new OTP has been sent to your email.');
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to resend OTP.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSelect = (selectedEmail, name, picUrl) => {
    setLoading(true);
    setShowGoogleModal(false);
    setTimeout(() => {
      setLoading(false);
      onSuccess({
        email: selectedEmail,
        fullName: name,
        profilePicUrl: picUrl,
      });
    }, 1000);
  };

  const metadataName = userEmailFromMetadata
    .split('@')[0]
    .split(/[\._]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        {/* Brand Header */}
        <View style={styles.header}>
          <NukkdLogo size="md" layout="vertical" />
          <Text style={styles.headerTitle}>
            {showOtp ? 'Verify Your Email' : isLogin ? 'Welcome Back' : 'Create an Account'}
          </Text>
          <Text style={styles.headerSubtitle}>
            {showOtp ? `We sent an OTP to ${email}` : isLogin
              ? 'Rejoin your neighborhood community'
              : 'Join your local area and meet your people'}
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {error ? (
            <View style={styles.errorBanner}>
              <AlertCircle size={14} color="#DC2626" style={styles.errorIcon} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
          
          {successMsg ? (
            <View style={[styles.errorBanner, { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' }]}>
              <Mail size={14} color="#059669" style={styles.errorIcon} />
              <Text style={[styles.errorText, { color: '#059669' }]}>{successMsg}</Text>
            </View>
          ) : null}

          {showOtp ? (
            /* OTP Verification UI */
            <>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>6-Digit OTP</Text>
                <TextInput
                  value={otp}
                  onChangeText={setOtp}
                  placeholder="123456"
                  placeholderTextColor="#12121240"
                  keyboardType="numeric"
                  maxLength={6}
                  style={styles.input}
                  editable={!loading}
                />
              </View>

              <TouchableOpacity
                onPress={handleVerifyOtp}
                disabled={loading}
                style={styles.submitButton}
              >
                {loading ? (
                  <ActivityIndicator color="#FDFCFB" />
                ) : (
                  <View style={styles.submitButtonContent}>
                    <Text style={styles.submitButtonText}>VERIFY & CONTINUE</Text>
                    <ArrowRight size={14} color="#FDFCFB" />
                  </View>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleResendOtp}
                disabled={loading}
                style={[styles.submitButton, styles.resendButton]}
              >
                <Text style={[styles.submitButtonText, { color: '#121212' }]}>RESEND OTP</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setShowOtp(false)} style={{ alignItems: 'center', marginTop: 16 }}>
                <Text style={styles.footerToggleText}>GO BACK</Text>
              </TouchableOpacity>
            </>
          ) : (
            /* Login/Registration UI */
            <>
              {/* Full Name */}
              {!isLogin && (
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Full Name</Text>
                  <TextInput
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Alex Rivera"
                    placeholderTextColor="#12121240"
                    style={styles.input}
                    editable={!loading}
                  />
                </View>
              )}

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="hello@example.com"
                  placeholderTextColor="#12121240"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                  editable={!loading}
                />
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <View style={styles.passwordLabelRow}>
                  <Text style={styles.label}>Password</Text>
                  {isLogin && (
                    <TouchableOpacity onPress={() => alert('Demo Feature: Password reset simulated!')}>
                      <Text style={styles.forgotText}>FORGOT?</Text>
                    </TouchableOpacity>
                  )}
                </View>
                <View style={styles.passwordInputContainer}>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="••••••••"
                    placeholderTextColor="#12121240"
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    style={[styles.input, styles.passwordInput]}
                    editable={!loading}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                  >
                    {showPassword ? (
                      <EyeOff size={16} color="#12121280" />
                    ) : (
                      <Eye size={16} color="#12121280" />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Submit button */}
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={loading}
                style={styles.submitButton}
              >
                {loading ? (
                  <ActivityIndicator color="#FDFCFB" />
                ) : (
                  <View style={styles.submitButtonContent}>
                    <Text style={styles.submitButtonText}>
                      {isLogin ? 'LOG IN' : 'CREATE ACCOUNT'}
                    </Text>
                    <ArrowRight size={14} color="#FDFCFB" />
                  </View>
                )}
              </TouchableOpacity>

              {/* Divider */}
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR USE THIRD-PARTY</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Google SSO Button */}
              <TouchableOpacity
                onPress={() => setShowGoogleModal(true)}
                style={styles.googleButton}
              >
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&q=80&w=64&h=64' }}
                  style={styles.googleIcon}
                />
                <Text style={styles.googleButtonText}>CONTINUE WITH GOOGLE</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Auth Mode Toggle */}
        {!showOtp && (
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {isLogin ? "Don't have an account yet?" : 'Already have an account?'}
            </Text>
            <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.footerToggle}>
              <Text style={styles.footerToggleText}>
                {isLogin ? 'SIGN UP' : 'LOG IN'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Simulated Google Accounts Dialog */}
      <Modal
        visible={showGoogleModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowGoogleModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Sign in with Google</Text>
            <Text style={styles.modalSubtitle}>to continue to nukkd</Text>

            <View style={styles.accountsList}>
              {/* Account 1 */}
              <TouchableOpacity
                onPress={() =>
                  handleGoogleSelect(
                    userEmailFromMetadata,
                    metadataName,
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuBrRFjVddBM-nlo8J-KcQ3dJLTWiNQi7EkZGO5Lyg4gpWhv-eRULQgYqpAZuz4xiOU_tlPcZTbCw-OC_iiisgTQyCCS9VCflESI3W4pXzBTmIE1dn7hAfdH42k2cuTdeZoGNV0s8dwFWUxrEluTxDdeT-0-gvpCxoX75OfyTEE0VNCWp9ZvJtNd_ozLPxPc5frcc9xsvPQ7UFT7xbmHzocy4RDfPq42sfLgdXbu9p8lJM75cjdy-ylf9HLPAGAx-PqMQymbzJjUaN0'
                  )
                }
                style={styles.accountItem}
              >
                <Image
                  source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrRFjVddBM-nlo8J-KcQ3dJLTWiNQi7EkZGO5Lyg4gpWhv-eRULQgYqpAZuz4xiOU_tlPcZTbCw-OC_iiisgTQyCCS9VCflESI3W4pXzBTmIE1dn7hAfdH42k2cuTdeZoGNV0s8dwFWUxrEluTxDdeT-0-gvpCxoX75OfyTEE0VNCWp9ZvJtNd_ozLPxPc5frcc9xsvPQ7UFT7xbmHzocy4RDfPq42sfLgdXbu9p8lJM75cjdy-ylf9HLPAGAx-PqMQymbzJjUaN0' }}
                  style={styles.avatar}
                />
                <View style={styles.accountInfo}>
                  <Text style={styles.accountName}>{metadataName}</Text>
                  <Text style={styles.accountEmail}>{userEmailFromMetadata}</Text>
                </View>
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>Active</Text>
                </View>
              </TouchableOpacity>

              {/* Account 2 */}
              <TouchableOpacity
                onPress={() =>
                  handleGoogleSelect(
                    'alex.rivera@gmail.com',
                    'Alex Rivera',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200'
                  )
                }
                style={styles.accountItem}
              >
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarPlaceholderText}>AR</Text>
                </View>
                <View style={styles.accountInfo}>
                  <Text style={styles.accountName}>Alex Rivera</Text>
                  <Text style={styles.accountEmail}>alex.rivera@gmail.com</Text>
                </View>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => setShowGoogleModal(false)}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Georgia',
    color: '#121212',
    marginTop: 24,
  },
  headerSubtitle: {
    fontSize: 10,
    color: '#4A5D4E',
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginTop: 4,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  formCard: {
    backgroundColor: '#FDFCFB',
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
    marginBottom: 24,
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
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#12121230',
    color: '#121212',
    fontSize: 13,
    paddingVertical: 8,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotText: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#4A5D4E',
  },
  passwordInputContainer: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 40,
  },
  eyeButton: {
    position: 'absolute',
    right: 8,
    bottom: 8,
  },
  submitButton: {
    height: 52,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  resendButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#121212',
    marginTop: 12,
  },
  submitButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  submitButtonText: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#FDFCFB',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#12121215',
  },
  dividerText: {
    fontSize: 9,
    color: '#12121240',
    marginHorizontal: 12,
    fontStyle: 'italic',
    fontFamily: 'Georgia',
  },
  googleButton: {
    height: 52,
    borderWidth: 1,
    borderColor: '#121212',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FDFCFB',
  },
  googleIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
    resizeMode: 'contain',
  },
  googleButtonText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#121212',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#12121208',
    paddingTop: 16,
    marginTop: 8,
  },
  footerText: {
    fontSize: 11,
    color: '#12121260',
  },
  footerToggle: {
    marginLeft: 8,
  },
  footerToggleText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#4A5D4E',
    borderBottomWidth: 1,
    borderBottomColor: '#4A5D4E',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 18, 18, 0.4)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#121212',
    textAlign: 'center',
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#76937B',
    textAlign: 'center',
    marginBottom: 20,
  },
  accountsList: {
    gap: 12,
  },
  accountItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#76937B30',
    borderRadius: 16,
    padding: 12,
    backgroundColor: '#FDFCFB',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#76937B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarPlaceholderText: {
    color: '#FDFCFB',
    fontSize: 12,
    fontWeight: 'bold',
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#121212',
  },
  accountEmail: {
    fontSize: 10,
    color: '#12121260',
    marginTop: 2,
  },
  activeBadge: {
    backgroundColor: '#E2ECE5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  activeBadgeText: {
    fontSize: 8,
    color: '#4A5D4E',
    fontWeight: 'bold',
  },
  cancelButton: {
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 10,
  },
  cancelButtonText: {
    fontSize: 12,
    color: '#12121260',
    fontWeight: 'bold',
  },
});
