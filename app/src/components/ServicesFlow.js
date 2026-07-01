import React, { useState, useEffect } from 'react';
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
  Star, 
  MapPin, 
  MessageSquare, 
  Clock, 
  Calendar, 
  ShieldCheck, 
  Check, 
  Sparkles, 
  Award, 
  ArrowRight,
  User,
  Activity,
  Zap,
  Droplet,
  Hammer,
  Tv,
  Scissors,
  Wrench,
  Gift,
  Heart,
  Grid,
  Plus,
  Minus
} from 'lucide-react-native';
import { SERVICE_EXPERTS, HOME_SERVICES_CATALOG } from '../data';
import { ServiceIcon3D } from './ServiceIcon3D';

export const ServicesFlow = ({
  currentScreen,
  selectedExpert,
  onScreenChange,
  onBack,
  onSelectExpert,
  userData,
  setUserData,
  initialCategory = 'Home Cleaning'
}) => {
  const defaultCat = initialCategory === 'All' ? 'Home Cleaning' : initialCategory;
  const [selectedCategory, setSelectedCategory] = useState(defaultCat);
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' | 'directory'
  const [serviceCart, setServiceCart] = useState({});
  const [bookingDate, setBookingDate] = useState('2026-07-02');
  const [bookingTime, setBookingTime] = useState('11:30 AM');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const categories = [
    'Home Cleaning',
    'Appliance Repair & Installation',
    'Electrical Services',
    'Plumbing Services',
    'Carpentry',
    'Painting & Wall Services',
    'Pest Control',
    'Home Maintenance',
    'Smart Home & Security',
    'Beauty at Home',
    'Spa & Wellness at Home',
    'Baby & Elder Care',
    'Healthcare at Home',
    'Laundry Services',
    'Pet Care',
    'Automobile at Home',
    'Home Shifting',
    'Event Services at Home',
    'Gardening',
    'Miscellaneous'
  ];

  useEffect(() => {
    if (initialCategory && initialCategory !== 'All') {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const expert = selectedExpert || SERVICE_EXPERTS.find(exp => exp.category === selectedCategory) || SERVICE_EXPERTS[0];

  const addToCart = (serviceName) => {
    setServiceCart(prev => ({
      ...prev,
      [serviceName]: (prev[serviceName] || 0) + 1
    }));
  };

  const removeFromCart = (serviceName) => {
    setServiceCart(prev => {
      const copy = { ...prev };
      if (copy[serviceName] <= 1) {
        delete copy[serviceName];
      } else {
        copy[serviceName] -= 1;
      }
      return copy;
    });
  };

  const clearCart = () => {
    setServiceCart({});
  };

  const getCartTotal = () => {
    const catalog = HOME_SERVICES_CATALOG[selectedCategory];
    if (!catalog) return 0;
    return Object.entries(serviceCart).reduce((sum, [name, qty]) => {
      const item = catalog.items.find(i => i.name === name);
      return sum + (item ? item.price * qty : 0);
    }, 0);
  };

  const getCartItemCount = () => {
    return Object.values(serviceCart).reduce((sum, qty) => sum + qty, 0);
  };

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'NUKKDSAVE') {
      setDiscount(100);
      Alert.alert('Promo Code', 'Promo code NUKKDSAVE applied! ₹100 discount credited.');
    } else {
      Alert.alert('Promo Code', 'Invalid coupon. Try "NUKKDSAVE"!');
    }
  };

  const handleBookingConfirm = () => {
    Alert.alert('Booking Success', `Success! Your home visit with ${expert.name} is successfully scheduled.`);
    onScreenChange('booking_success');
  };

  const upcomingDays = [
    { label: 'Wed', num: '1', dateStr: '2026-07-01' },
    { label: 'Thu', num: '2', dateStr: '2026-07-02' },
    { label: 'Fri', num: '3', dateStr: '2026-07-03' },
    { label: 'Sat', num: '4', dateStr: '2026-07-04' },
    { label: 'Sun', num: '5', dateStr: '2026-07-05' },
    { label: 'Mon', num: '6', dateStr: '2026-07-06' }
  ];

  const currentCatalog = HOME_SERVICES_CATALOG[selectedCategory];

  return (
    <View style={styles.mainContainer}>
      
      {/* 1. SERVICES DIRECTORY SCREEN */}
      {currentScreen === 'services' && (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={onBack} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Home Services</Text>
            </View>
            <View style={styles.doorstepBadge}>
              <ShieldCheck size={12} color="#2563EB" />
              <Text style={styles.doorstepText}>Doorstep Delivery</Text>
            </View>
          </View>

          {/* Horizontal scroll of 20 categories */}
          <View style={styles.catScrollBox}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => {
                    setSelectedCategory(cat);
                    clearCart();
                  }}
                  style={[
                    styles.catScrollBtn,
                    selectedCategory === cat ? styles.catScrollBtnActive : null
                  ]}
                >
                  <ServiceIcon3D name={cat} size="sm" style={styles.miniIcon} />
                  <Text style={[styles.catScrollText, selectedCategory === cat ? styles.catScrollTextActive : null]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Segment Toggle */}
          <View style={styles.toggleRow}>
            <TouchableOpacity
              onPress={() => setActiveTab('catalog')}
              style={[styles.toggleBtn, activeTab === 'catalog' ? styles.toggleBtnActive : null]}
            >
              <Text style={[styles.toggleBtnText, activeTab === 'catalog' ? styles.toggleBtnTextActive : null]}>
                1. Select Services
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveTab('directory')}
              style={[styles.toggleBtn, activeTab === 'directory' ? styles.toggleBtnActive : null]}
            >
              <Text style={[styles.toggleBtnText, activeTab === 'directory' ? styles.toggleBtnTextActive : null]}>
                2. Available Experts
              </Text>
            </TouchableOpacity>
          </View>

          {/* Scrollable catalog / directory */}
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            {/* Trust Banner */}
            <View style={styles.trustBanner}>
              <ShieldCheck size={28} color="#2563EB" style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.trustTitle}>Standardized Home Services</Text>
                <Text style={styles.trustDesc}>Every task is completed with premium safety kits, uniform IDs, and absolute transparency.</Text>
              </View>
            </View>

            {/* Catalog list */}
            {activeTab === 'catalog' && (
              <View style={{ gap: 12 }}>
                {currentCatalog ? (
                  <>
                    <View style={styles.catalogIntro}>
                      <Text style={styles.introHeading}>Category Catalog</Text>
                      <Text style={styles.introDesc}>{currentCatalog.description}</Text>
                    </View>

                    {currentCatalog.items.map((item) => {
                      const qty = serviceCart[item.name] || 0;
                      return (
                        <View key={item.name} style={styles.itemCard}>
                          <View style={styles.itemCardLeft}>
                            <ServiceIcon3D name={item.name} size="sm" />
                            <View style={{ marginLeft: 10, flex: 1 }}>
                              <Text style={styles.itemName}>{item.name}</Text>
                              <View style={styles.itemMetaRow}>
                                <Text style={styles.itemPrice}>₹{item.price} / {item.unit}</Text>
                                <Text style={styles.itemDot}>•</Text>
                                <Text style={styles.itemDuration}><Clock size={10} color="#6B7280" /> {item.timeMinutes} Mins</Text>
                              </View>
                            </View>
                          </View>

                          {qty === 0 ? (
                            <TouchableOpacity onPress={() => addToCart(item.name)} style={styles.addBtn}>
                              <Text style={styles.addBtnText}>+ Add</Text>
                            </TouchableOpacity>
                          ) : (
                            <View style={styles.qtyBox}>
                              <TouchableOpacity onPress={() => removeFromCart(item.name)} style={styles.qtyBtn}>
                                <Minus size={12} color="#FFFFFF" strokeWidth={3} />
                              </TouchableOpacity>
                              <Text style={styles.qtyText}>{qty}</Text>
                              <TouchableOpacity onPress={() => addToCart(item.name)} style={styles.qtyBtn}>
                                <Plus size={12} color="#FFFFFF" strokeWidth={3} />
                              </TouchableOpacity>
                            </View>
                          )}
                        </View>
                      );
                    })}
                  </>
                ) : (
                  <Text style={styles.comingSoonText}>Catalog for {selectedCategory} is coming soon!</Text>
                )}
              </View>
            )}

            {/* Directory of experts */}
            {activeTab === 'directory' && (
              <View style={{ gap: 12 }}>
                <View style={styles.catalogIntro}>
                  <Text style={styles.introHeading}>Verified Experts Nearby</Text>
                  <Text style={styles.introDesc}>Contact certified specialists directly for customized quotes.</Text>
                </View>

                {SERVICE_EXPERTS.filter(exp => exp.category === selectedCategory).map((exp) => (
                  <TouchableOpacity
                    key={exp.id}
                    onPress={() => {
                      onSelectExpert(exp);
                      onScreenChange('expert_profile');
                    }}
                    style={styles.expertCard}
                  >
                    <View style={styles.expertCardContent}>
                      <Image source={{ uri: exp.avatar }} style={styles.expertImg} />
                      <View style={styles.expertDetails}>
                        <View style={styles.expertNameRow}>
                          <Text style={styles.expertNameText}>{exp.name}</Text>
                          <View style={styles.expertRatingBox}>
                            <Star size={10} color="#FBBF24" fill="#FBBF24" />
                            <Text style={styles.expertRatingText}>{exp.rating}</Text>
                          </View>
                        </View>
                        <Text style={styles.expertExp}>{exp.experience} Years Experience</Text>
                        <Text style={styles.expertBioText} numberOfLines={1}>{exp.bio}</Text>
                        
                        <View style={styles.expertFooterRow}>
                          <Text style={styles.expertPriceText}>₹{exp.pricePerHour}<Text style={styles.hrDetailText}>/hr standard</Text></Text>
                          <TouchableOpacity
                            onPress={() => {
                              onSelectExpert(exp);
                              onScreenChange('booking_flow');
                            }}
                            style={styles.bookNowBtn}
                          >
                            <Text style={styles.bookNowBtnText}>Book Now</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}

                {SERVICE_EXPERTS.filter(exp => exp.category === selectedCategory).length === 0 && (
                  <Text style={styles.comingSoonText}>All slots filled up for {selectedCategory} experts today. Booking services directly remains fully active!</Text>
                )}
              </View>
            )}

          </ScrollView>

          {/* Sticky Bottom Summary (Catalog Tab) */}
          {activeTab === 'catalog' && getCartItemCount() > 0 && (
            <View style={styles.bottomStickyCard}>
              <View>
                <Text style={styles.bottomCardQty}>{getCartItemCount()} Service{getCartItemCount() > 1 ? 's' : ''} Selected</Text>
                <Text style={styles.bottomCardTotal}>Total: ₹{getCartTotal()}</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  const matchedExpert = SERVICE_EXPERTS.find(exp => exp.category === selectedCategory) || SERVICE_EXPERTS[0];
                  onSelectExpert(matchedExpert);
                  onScreenChange('booking_flow');
                }}
                style={styles.bottomStickyBtn}
              >
                <Text style={styles.bottomStickyBtnText}>Schedule Booking</Text>
                <ArrowRight size={14} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* 2. PROFESSIONAL PROFILE */}
      {currentScreen === 'expert_profile' && (
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={() => onScreenChange('services')} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Professional Profile</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.profileHeaderBox}>
              <Image source={{ uri: expert.avatar }} style={styles.profileBigAvatar} />
              <Text style={styles.profileName}>{expert.name}</Text>
              <View style={styles.profileCatBadge}><Text style={styles.profileCatText}>{expert.category}</Text></View>

              <View style={styles.statsRow}>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Rating</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 4 }}>
                    <Star size={12} color="#2563EB" fill="#2563EB" />
                    <Text style={styles.statValBlue}>{expert.rating}</Text>
                  </View>
                </View>
                <View style={[styles.statBox, { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#F3F4F6' }]}>
                  <Text style={styles.statLabel}>Jobs Done</Text>
                  <Text style={styles.statVal}>{expert.reviewsCount}+</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Experience</Text>
                  <Text style={styles.statVal}>{expert.experience} Yrs</Text>
                </View>
              </View>
            </View>

            <View style={styles.profileDetailsContainer}>
              <Text style={styles.sectionHeading}>About Me</Text>
              <View style={styles.cardDetailsBox}>
                <Text style={styles.bodyDetailsText}>{expert.bio}</Text>
              </View>

              <Text style={styles.sectionHeading}>Certificates & Badges</Text>
              <View style={{ gap: 8 }}>
                {expert.certificates.map((cert, idx) => (
                  <View key={idx} style={styles.certCard}>
                    <Award size={18} color="#2563EB" style={{ marginRight: 8 }} />
                    <Text style={styles.certText}>{cert}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.sectionHeading}>Work Gallery</Text>
              <View style={styles.galleryGrid}>
                {expert.gallery.map((imgUrl, idx) => (
                  <View key={idx} style={styles.galleryImgBox}>
                    <Image source={{ uri: imgUrl }} style={styles.galleryImg} />
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>

          {/* Sticky Profile Footer */}
          <View style={styles.stickyFooterRow}>
            <TouchableOpacity onPress={() => onScreenChange('chat')} style={styles.footerChatBtn}>
              <MessageSquare size={16} color="#4B5563" />
              <Text style={styles.footerChatBtnText}>Chat Now</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onScreenChange('booking_flow')} style={styles.footerBookBtn}>
              <Calendar size={16} color="#FFFFFF" />
              <Text style={styles.footerBookBtnText}>Book Expert</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 3. BOOKING FLOW & CHECKOUT */}
      {currentScreen === 'booking_flow' && (
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={() => onScreenChange('services')} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Schedule Booking</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            {/* Expert Summary */}
            <View style={styles.expertSummaryBox}>
              <Image source={{ uri: expert.avatar }} style={styles.summaryAvatar} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.summaryName}>{expert.name}</Text>
                <Text style={styles.summaryCat}>{expert.category} Professional</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 }}>
                  <Star size={10} color="#10B981" fill="#10B981" />
                  <Text style={styles.summaryRating}>{expert.rating} Rated</Text>
                </View>
              </View>
            </View>

            {/* Date Selection */}
            <Text style={styles.sectionHeading}>Choose Date</Text>
            <View style={styles.cardDetailsBox}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {upcomingDays.map((day, i) => {
                  const isSelected = bookingDate === day.dateStr;
                  return (
                    <TouchableOpacity
                      key={i}
                      onPress={() => setBookingDate(day.dateStr)}
                      style={[styles.dayCardBtn, isSelected ? styles.dayCardBtnActive : null]}
                    >
                      <Text style={[styles.dayLabel, isSelected ? styles.dayLabelActive : null]}>{day.label}</Text>
                      <Text style={[styles.dayNum, isSelected ? styles.dayNumActive : null]}>{day.num}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Time slot list */}
            <Text style={styles.sectionHeading}>Available Time Slots</Text>
            <View style={styles.slotsGrid}>
              {expert.availableSlots.map((slot, i) => {
                const isSelected = bookingTime === slot;
                return (
                  <TouchableOpacity
                    key={i}
                    onPress={() => setBookingTime(slot)}
                    style={[styles.slotBtn, isSelected ? styles.slotBtnActive : null]}
                  >
                    <Text style={[styles.slotBtnText, isSelected ? styles.slotBtnTextActive : null]}>{slot}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Cart item breakdown */}
            {getCartItemCount() > 0 && (
              <View>
                <Text style={styles.sectionHeading}>Services Scheduled</Text>
                <View style={styles.cardDetailsBox}>
                  {Object.entries(serviceCart).map(([name, qty]) => {
                    const item = currentCatalog?.items.find(i => i.name === name);
                    return (
                      <View key={name} style={styles.breakdownItemRow}>
                        <Text style={styles.breakdownItemName}>{name} (x{qty})</Text>
                        <Text style={styles.breakdownItemPrice}>₹{item ? item.price * qty : 0}</Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            )}

            {/* Location address */}
            <Text style={styles.sectionHeading}>Service Location</Text>
            <View style={styles.cardDetailsBox}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                <MapPin size={16} color="#2563EB" style={{ marginRight: 8, marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.addressTitle}>Home (Noida West)</Text>
                  <Text style={styles.addressDesc}>Apartment 402, Block C, Noida West Sector, 201306</Text>
                </View>
              </View>
            </View>

            {/* Promo Code Coupon */}
            <Text style={styles.sectionHeading}>Coupon Code</Text>
            <View style={styles.cardDetailsBox}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TextInput
                  id="input-services-promo"
                  value={couponCode}
                  onChangeText={setCouponCode}
                  placeholder="Enter NUKKDSAVE"
                  placeholderTextColor="#9CA3AF"
                  style={styles.promoInput}
                />
                <TouchableOpacity onPress={applyCoupon} style={styles.promoApplyBtn}>
                  <Text style={styles.promoApplyText}>Apply</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.promoHelperText}>Apply coupon <Text style={{ color: '#2563EB', fontWeight: 'bold' }}>NUKKDSAVE</Text> for flat ₹100 cash discount.</Text>
            </View>

            {/* Receipt calculation */}
            <Text style={styles.sectionHeading}>Billing Summary</Text>
            <View style={styles.billingSummaryBox}>
              <View style={styles.billingItemRow}>
                <Text style={styles.billingItemLabel}>
                  {getCartItemCount() > 0 ? 'Services Subtotal:' : 'Hourly visiting rate:'}
                </Text>
                <Text style={styles.billingItemVal}>
                  ₹{getCartItemCount() > 0 ? getCartTotal() : expert.pricePerHour}
                </Text>
              </View>
              <View style={styles.billingItemRow}>
                <Text style={styles.billingItemLabel}>Safety Kits & Convenience Fee:</Text>
                <Text style={styles.billingItemVal}>₹49</Text>
              </View>
              {discount > 0 && (
                <View style={styles.billingItemRow}>
                  <Text style={[styles.billingItemLabel, { color: '#059669' }]}>Coupon Discount:</Text>
                  <Text style={[styles.billingItemVal, { color: '#059669' }]}>-₹{discount}</Text>
                </View>
              )}
              <View style={styles.billingDivider} />
              <View style={styles.billingTotalRow}>
                <Text style={styles.billingTotalLabel}>Total Payable Price:</Text>
                <Text style={styles.billingTotalVal}>
                  ₹{getCartItemCount() > 0 ? (getCartTotal() + 49 - discount) : (expert.pricePerHour + 49 - discount)}
                </Text>
              </View>
            </View>

          </ScrollView>

          {/* Sticky Book Confirmation Button */}
          <View style={styles.singleStickyConfirmBtnBox}>
            <TouchableOpacity
              id="btn-confirm-booking"
              onPress={handleBookingConfirm}
              style={styles.singleStickyBtn}
            >
              <Text style={styles.singleStickyBtnText}>Confirm Scheduling & Book</Text>
              <ArrowRight size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 4. BOOKING SUCCESS */}
      {currentScreen === 'booking_success' && (
        <View style={styles.successScreenContainer}>
          <ScrollView contentContainerStyle={styles.successScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.successIconCircle}>
              <Check size={32} color="#2563EB" strokeWidth={3} />
            </View>
            <Text style={styles.successTitle}>Expert Scheduled!</Text>
            <Text style={styles.successDesc}>Your home visit with <Text style={{ fontWeight: 'bold', color: '#374151' }}>{expert.name}</Text> is successfully scheduled.</Text>

            {/* Visit Details Ticket */}
            <View style={styles.ticketBox}>
              <View style={styles.ticketHeader}>
                <Text style={styles.ticketSubText}>Booking ID: #NKB-4859</Text>
                <Text style={styles.ticketSubText}>Status: Confirmed</Text>
              </View>
              <View style={styles.ticketDivider} />

              <View style={styles.ticketSection}>
                <Text style={styles.ticketSectionLabel}>Expert Assigned</Text>
                <Text style={styles.ticketSectionVal}>{expert.name} ({expert.category})</Text>
              </View>

              <View style={styles.ticketGrid}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ticketGridLabel}>Date Slot</Text>
                  <Text style={styles.ticketGridVal}>{bookingDate}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ticketGridLabel}>Scheduled Time</Text>
                  <Text style={styles.ticketGridVal}>{bookingTime}</Text>
                </View>
              </View>

              <View style={styles.ticketDivider} />

              <View style={styles.ticketTotalRow}>
                <Text style={styles.ticketTotalLabel}>Total Charge:</Text>
                <Text style={styles.ticketTotalVal}>
                  ₹{getCartItemCount() > 0 ? (getCartTotal() + 49 - discount) : (expert.pricePerHour + 49 - discount)}
                </Text>
              </View>
            </View>

            {/* Visit Protocols Notice */}
            <View style={styles.protocolsBox}>
              <ShieldCheck size={18} color="#2563EB" style={{ marginRight: 8, marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.protocolsHeadline}>Safe Home Visit Protocols</Text>
                <Text style={styles.protocolsDesc}>Expert will show unified NUKKD ID card and use safety boot covers at entry.</Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.successFooterRow}>
            <TouchableOpacity
              id="btn-track-booking"
              onPress={() => onScreenChange('orders')}
              style={styles.successTrackBtn}
            >
              <Text style={styles.successTrackBtnText}>Track My Bookings</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onScreenChange('home')}
              style={styles.successHomeBtn}
            >
              <Text style={styles.successHomeBtnText}>Return to Dashboard</Text>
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
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 110,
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
  doorstepBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 3,
  },
  doorstepText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  catScrollBox: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  catScrollBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    marginRight: 8,
    gap: 6,
  },
  catScrollBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  catScrollText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  catScrollTextActive: {
    color: '#FFFFFF',
  },
  miniIcon: {
    width: 20,
    height: 20,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  toggleRow: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  toggleBtnActive: {
    borderBottomColor: '#2563EB',
  },
  toggleBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#9CA3AF',
  },
  toggleBtnTextActive: {
    color: '#2563EB',
  },
  trustBanner: {
    backgroundColor: 'rgba(239,246,255,0.7)',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 24,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  trustTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#1E3A8A',
  },
  trustDesc: {
    fontSize: 10,
    color: '#1D4ED8',
    marginTop: 2,
    lineHeight: 14,
  },
  catalogIntro: {
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  introHeading: {
    fontSize: 11,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  introDesc: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  itemMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 6,
  },
  itemPrice: {
    fontSize: 10,
    fontWeight: '900',
    color: '#2563EB',
  },
  itemDot: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  itemDuration: {
    fontSize: 10,
    color: '#6B7280',
  },
  addBtn: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  addBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 10,
    overflow: 'hidden',
  },
  qtyBtn: {
    padding: 8,
  },
  qtyText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
    paddingHorizontal: 8,
  },
  comingSoonText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    paddingVertical: 24,
  },
  expertCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
  },
  expertCardContent: {
    flexDirection: 'row',
    gap: 12,
  },
  expertImg: {
    width: 72,
    height: 84,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
  },
  expertDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  expertNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expertNameText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  expertRatingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  expertRatingText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  expertExp: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  expertBioText: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
  expertFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  expertPriceText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  hrDetailText: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'normal',
  },
  bookNowBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  bookNowBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  bottomStickyCard: {
    position: 'absolute',
    bottom: 0,
    insetX: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomCardQty: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  bottomCardTotal: {
    fontSize: 14,
    fontWeight: '900',
    color: '#2563EB',
    marginTop: 2,
  },
  bottomStickyBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bottomStickyBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileHeaderBox: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 20,
    alignItems: 'center',
  },
  profileBigAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  profileName: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
    marginTop: 10,
  },
  profileCatBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 6,
  },
  profileCatText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  statsRow: {
    flexDirection: 'row',
    width: '80%',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statValBlue: {
    fontSize: 13,
    fontWeight: '900',
    color: '#2563EB',
  },
  statVal: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
    marginTop: 4,
  },
  profileDetailsContainer: {
    marginTop: 8,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '950',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginTop: 16,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  cardDetailsBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 14,
    width: '100%',
  },
  bodyDetailsText: {
    fontSize: 12,
    color: '#4B5563',
    lineHeight: 18,
    textAlign: 'left',
  },
  certCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  certText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  galleryImgBox: {
    width: '48%',
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  galleryImg: {
    width: '100%',
    height: '100%',
  },
  stickyFooterRow: {
    position: 'absolute',
    bottom: 0,
    insetX: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
    flexDirection: 'row',
    gap: 8,
  },
  footerChatBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  footerChatBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  footerBookBtn: {
    flex: 1.5,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  footerBookBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  expertSummaryBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  summaryName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  summaryCat: {
    fontSize: 9,
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 1,
  },
  summaryRating: {
    fontSize: 9,
    color: '#10B981',
    fontWeight: 'bold',
  },
  dayCardBtn: {
    width: 52,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  dayCardBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  dayLabel: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#6B7280',
    textTransform: 'uppercase',
  },
  dayLabelActive: {
    color: '#DBEAFE',
  },
  dayNum: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1F2937',
    marginTop: 4,
  },
  dayNumActive: {
    color: '#FFFFFF',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  slotBtn: {
    width: '31%',
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  slotBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  slotBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  slotBtnTextActive: {
    color: '#FFFFFF',
  },
  breakdownItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  breakdownItemName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  breakdownItemPrice: {
    fontSize: 11,
    color: '#111827',
  },
  addressTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'left',
  },
  addressDesc: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'left',
  },
  promoInput: {
    flex: 1,
    height: 40,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
    paddingHorizontal: 12,
  },
  promoApplyBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 10,
  },
  promoApplyText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  promoHelperText: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 4,
    textAlign: 'left',
  },
  billingSummaryBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 14,
    gap: 8,
  },
  billingItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  billingItemLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  billingItemVal: {
    fontSize: 11,
    color: '#111827',
    fontWeight: 'bold',
  },
  billingDivider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 4,
  },
  billingTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  billingTotalLabel: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  billingTotalVal: {
    fontSize: 14,
    fontWeight: '900',
    color: '#111827',
  },
  singleStickyConfirmBtnBox: {
    position: 'absolute',
    bottom: 0,
    insetX: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
  },
  singleStickyBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  singleStickyBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  successScreenContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 36,
  },
  successScroll: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  successIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#111827',
  },
  successDesc: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 6,
    lineHeight: 16,
  },
  ticketBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 16,
    marginTop: 24,
    gap: 12,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketSubText: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  ticketDivider: {
    height: 1,
    borderWidth: 0.5,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  ticketSection: {
    alignItems: 'flex-start',
  },
  ticketSectionLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#2563EB',
    textTransform: 'uppercase',
  },
  ticketSectionVal: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 2,
  },
  ticketGrid: {
    flexDirection: 'row',
  },
  ticketGridLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  ticketGridVal: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 2,
  },
  ticketTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketTotalLabel: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  ticketTotalVal: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  protocolsBox: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    marginTop: 16,
    width: '100%',
  },
  protocolsHeadline: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1E3A8A',
    textAlign: 'left',
  },
  protocolsDesc: {
    fontSize: 9,
    color: '#1D4ED8',
    marginTop: 2,
    textAlign: 'left',
    lineHeight: 13,
  },
  successFooterRow: {
    width: '100%',
    gap: 10,
  },
  successTrackBtn: {
    height: 48,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTrackBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  successHomeBtn: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successHomeBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
  }
});
