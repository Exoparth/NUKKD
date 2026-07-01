import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Image, 
  Alert,
  Dimensions
} from 'react-native';
import { 
  ChevronLeft, 
  Heart, 
  Share2, 
  Star, 
  MapPin, 
  MessageSquare, 
  ShoppingBag, 
  Check, 
  CreditCard, 
  Truck, 
  ChevronRight,
  Sparkles,
  Clock,
  Zap
} from 'lucide-react-native';
import { MARKETPLACE_PRODUCTS } from '../data';

const { width } = Dimensions.get('window');

export const MarketplaceFlow = ({
  currentScreen,
  selectedProduct,
  onScreenChange,
  onBack,
  onSelectProduct,
  userData,
  setUserData
}) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [favorites, setFavorites] = useState(['prod2']);
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState('wallet'); // 'wallet' | 'upi' | 'cod'

  const categories = ['All', 'Electronics', 'Mobiles', 'Home & Living', 'Sports & Outdoors'];

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const applyPromo = () => {
    if (couponCode.toUpperCase() === 'NUKKD50') {
      setDiscountApplied(500); // Save ₹500
      Alert.alert('Promo Code', 'Congratulations! Coupon code NUKKD50 applied successfully. You saved ₹500!');
    } else {
      Alert.alert('Promo Code', 'Invalid Promo code. Try "NUKKD50" for ₹500 off!');
    }
  };

  const handleCheckoutSuccess = () => {
    onScreenChange('order_success');
  };

  const product = selectedProduct || MARKETPLACE_PRODUCTS[0];

  return (
    <View style={styles.mainContainer}>
      
      {/* 1. MARKETPLACE LANDING */}
      {currentScreen === 'marketplace' && (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={onBack} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>NUKKD Marketplace</Text>
            </View>
            <View style={styles.badgeLabel}>
              <Text style={styles.badgeLabelText}>Buy & Sell</Text>
            </View>
          </View>

          {/* Categories filter */}
          <View style={styles.catScrollBox}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setActiveCategory(cat)}
                  style={[
                    styles.catScrollBtn,
                    activeCategory === cat ? styles.catScrollBtnActive : null
                  ]}
                >
                  <Text style={[styles.catScrollText, activeCategory === cat ? styles.catScrollTextActive : null]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Products grid */}
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.promoBanner}>
              <Text style={styles.promoBannerTitle}>Garages, Clutter & Finds</Text>
              <Text style={styles.promoBannerDesc}>Directly deal with verified residents inside Greater Noida West. Safe & reliable transactions.</Text>
            </View>

            <View style={styles.productsGrid}>
              {MARKETPLACE_PRODUCTS.filter(p => activeCategory === 'All' || p.category === activeCategory).map((prod) => (
                <TouchableOpacity
                  key={prod.id}
                  onPress={() => {
                    onSelectProduct(prod);
                    onScreenChange('product_details');
                  }}
                  style={styles.productCard}
                >
                  <View style={styles.productImgContainer}>
                    <Image source={{ uri: prod.image }} style={styles.productImg} />
                    <TouchableOpacity
                      onPress={() => toggleFavorite(prod.id)}
                      style={styles.favHeartBtn}
                    >
                      <Heart size={14} color="#EF4444" fill={favorites.includes(prod.id) ? '#EF4444' : 'transparent'} />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.productCardInfo}>
                    <Text style={styles.productPriceText}>₹{prod.price.toLocaleString('en-IN')}</Text>
                    <Text style={styles.productTitleText} numberOfLines={1}>{prod.title}</Text>
                    <Text style={styles.productDistanceText}>{prod.distance}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      {/* 2. PRODUCT DETAILS */}
      {currentScreen === 'product_details' && (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => onScreenChange('marketplace')} style={styles.backButton}>
              <ChevronLeft size={20} color="#374151" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Product Details</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity onPress={() => Alert.alert('Share', 'Product link copied to clipboard!')} style={styles.iconActionBtn}>
                <Share2 size={16} color="#4B5563" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => toggleFavorite(product.id)} style={styles.iconActionBtn}>
                <Heart size={16} color="#EF4444" fill={favorites.includes(product.id) ? '#EF4444' : 'transparent'} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Details Scroll */}
          <ScrollView contentContainerStyle={styles.detailsScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.bigImgContainer}>
              <Image source={{ uri: product.image }} style={styles.bigImg} />
              <View style={styles.categoryTag}><Text style={styles.categoryTagText}>{product.category}</Text></View>
            </View>

            <View style={styles.detailsMeta}>
              <Text style={styles.bigPriceText}>₹{product.price.toLocaleString('en-IN')}</Text>
              <Text style={styles.bigTitleText}>{product.title}</Text>
              <View style={styles.locationMetaRow}>
                <MapPin size={12} color="#6B7280" />
                <Text style={styles.locationMetaText}>{product.location} • {product.distance}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Seller profile */}
            <View style={styles.sellerCard}>
              <Image source={{ uri: product.sellerAvatar }} style={styles.sellerAvatar} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.sellerName}>{product.sellerName}</Text>
                <Text style={styles.sellerDesc}>Verified Neighbor • Greater Noida West</Text>
              </View>
              <View style={styles.sellerRating}>
                <Star size={12} color="#FBBF24" fill="#FBBF24" style={{ marginRight: 3 }} />
                <Text style={styles.sellerRatingText}>{product.sellerRating}</Text>
              </View>
            </View>

            {/* Description */}
            <View style={styles.sectionMargin}>
              <Text style={styles.sectionHeading}>Description</Text>
              <View style={styles.cardDetailsBox}>
                <Text style={styles.bodyDetailsText}>{product.description}</Text>
              </View>
            </View>
          </ScrollView>

          {/* Sticky checkout button */}
          <View style={styles.stickyProfileFooter}>
            <TouchableOpacity onPress={() => onScreenChange('chat')} style={styles.footerChatBtn}>
              <MessageSquare size={16} color="#4B5563" />
              <Text style={styles.footerChatBtnText}>Chat with Seller</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              id="btn-buy-now"
              onPress={() => onScreenChange('checkout')} 
              style={styles.footerBookBtn}
            >
              <ShoppingBag size={16} color="#FFFFFF" />
              <Text style={styles.footerBookBtnText}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 3. SECURE CHECKOUT */}
      {currentScreen === 'checkout' && (
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={() => onScreenChange('product_details')} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Secure Checkout</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            {/* Product Summary */}
            <View style={styles.expertSummaryBox}>
              <Image source={{ uri: product.image }} style={styles.summaryAvatar} />
              <View style={{ flex: 1, marginLeft: 10, justifyContent: 'space-between' }}>
                <Text style={styles.summaryName} numberOfLines={1}>{product.title}</Text>
                <View style={{ flexDirection: 'row', justify: 'space-between', width: '100%' }}>
                  <Text style={styles.summaryPrice}>₹{product.price.toLocaleString('en-IN')}</Text>
                  <Text style={styles.summaryQty}>Qty: 1</Text>
                </View>
              </View>
            </View>

            {/* Address */}
            <Text style={styles.sectionHeading}>Pickup / Delivery Address</Text>
            <View style={styles.cardDetailsBox}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                <MapPin size={16} color="#2563EB" style={{ marginRight: 8, marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.addressTitle}>Home</Text>
                  <Text style={styles.addressDesc}>Apartment 402, Block C, Greater Noida West, UP, 201306</Text>
                </View>
              </View>
            </View>

            {/* Promo code */}
            <Text style={styles.sectionHeading}>Coupons & Promo Code</Text>
            <View style={styles.cardDetailsBox}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TextInput
                  id="input-coupon"
                  value={couponCode}
                  onChangeText={setCouponCode}
                  placeholder="Enter NUKKD50"
                  placeholderTextColor="#9CA3AF"
                  style={styles.promoInput}
                />
                <TouchableOpacity onPress={applyPromo} style={styles.promoApplyBtn}>
                  <Text style={styles.promoApplyText}>Apply</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.promoHelperText}>Try coupon code <Text style={{ color: '#2563EB', fontWeight: 'bold' }}>NUKKD50</Text> to get ₹500 off!</Text>
            </View>

            {/* Payment Method Selector */}
            <Text style={styles.sectionHeading}>Choose Payment Method</Text>
            <View style={{ gap: 8 }}>
              <TouchableOpacity
                onPress={() => setSelectedPayment('wallet')}
                style={[styles.paymentBtn, selectedPayment === 'wallet' ? styles.paymentBtnActive : null]}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <CreditCard size={18} color="#2563EB" />
                  <View>
                    <Text style={styles.paymentText}>Glass Wallet</Text>
                    <Text style={styles.paymentSubtext}>Balance: ₹1,500</Text>
                  </View>
                </View>
                {selectedPayment === 'wallet' && <View style={styles.selectCheck}><Text style={styles.selectCheckText}>✓</Text></View>}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setSelectedPayment('upi')}
                style={[styles.paymentBtn, selectedPayment === 'upi' ? styles.paymentBtnActive : null]}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Zap size={18} color="#D97706" fill="#D97706" />
                  <Text style={styles.paymentText}>Google Pay / PhonePe UPI</Text>
                </View>
                {selectedPayment === 'upi' && <View style={styles.selectCheck}><Text style={styles.selectCheckText}>✓</Text></View>}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setSelectedPayment('cod')}
                style={[styles.paymentBtn, selectedPayment === 'cod' ? styles.paymentBtnActive : null]}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Truck size={18} color="#EA580C" />
                  <Text style={styles.paymentText}>Cash on Pickup (COP)</Text>
                </View>
                {selectedPayment === 'cod' && <View style={styles.selectCheck}><Text style={styles.selectCheckText}>✓</Text></View>}
              </TouchableOpacity>
            </View>

            {/* Billing breakdown */}
            <Text style={styles.sectionHeading}>Order Price Summary</Text>
            <View style={styles.billingSummaryBox}>
              <View style={styles.billingItemRow}>
                <Text style={styles.billingItemLabel}>Subtotal Price:</Text>
                <Text style={styles.billingItemVal}>₹{product.price.toLocaleString('en-IN')}</Text>
              </View>
              <View style={styles.billingItemRow}>
                <Text style={styles.billingItemLabel}>Neighborhood Handling:</Text>
                <Text style={styles.billingItemVal}>₹60</Text>
              </View>
              {discountApplied > 0 && (
                <View style={styles.billingItemRow}>
                  <Text style={[styles.billingItemLabel, { color: '#059669' }]}>Coupon Discount:</Text>
                  <Text style={[styles.billingItemVal, { color: '#059669' }]}>-₹{discountApplied}</Text>
                </View>
              )}
              <View style={styles.billingDivider} />
              <View style={styles.billingTotalRow}>
                <Text style={styles.billingTotalLabel}>Total Payable:</Text>
                <Text style={styles.billingTotalVal}>₹{(product.price + 60 - discountApplied).toLocaleString('en-IN')}</Text>
              </View>
            </View>
          </ScrollView>

          {/* Sticky confirm pay btn */}
          <View style={styles.singleStickyConfirmBtnBox}>
            <TouchableOpacity
              id="btn-pay-confirm"
              onPress={handleCheckoutSuccess}
              style={styles.singleStickyBtn}
            >
              <Text style={styles.singleStickyBtnText}>Confirm Payment & Buy</Text>
              <Sparkles size={16} color="#FBBF24" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 4. ORDER SUCCESS */}
      {currentScreen === 'order_success' && (
        <View style={styles.successScreenContainer}>
          <ScrollView contentContainerStyle={styles.successScroll} showsVerticalScrollIndicator={false}>
            <View style={[styles.successIconCircle, { borderColor: '#10B981', backgroundColor: '#ECFDF5' }]}>
              <Check size={32} color="#10B981" strokeWidth={3} />
            </View>
            <Text style={styles.successTitle}>Order Placed!</Text>
            <Text style={styles.successDesc}>Your order has been successfully placed with <Text style={{ fontWeight: 'bold', color: '#374151' }}>{product.sellerName}</Text>.</Text>

            {/* Visit Details Ticket */}
            <View style={styles.ticketBox}>
              <View style={styles.ticketHeader}>
                <Text style={styles.ticketSubText}>Order ID: #NKD-985472</Text>
                <Text style={styles.ticketSubText}>Today, 06:05 AM</Text>
              </View>
              <View style={styles.ticketDivider} />

              <View style={styles.ticketSection}>
                <Text style={styles.ticketSectionLabel}>Item details</Text>
                <Text style={styles.ticketSectionVal} numberOfLines={1}>{product.title}</Text>
              </View>

              <View style={styles.ticketGrid}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ticketGridLabel}>Seller</Text>
                  <Text style={styles.ticketGridVal}>{product.sellerName}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ticketGridLabel}>Payment Method</Text>
                  <Text style={[styles.ticketGridVal, { textTransform: 'uppercase' }]}>{selectedPayment}</Text>
                </View>
              </View>

              <View style={styles.ticketDivider} />

              <View style={styles.ticketTotalRow}>
                <Text style={styles.ticketTotalLabel}>Total Paid:</Text>
                <Text style={styles.ticketTotalVal}>₹{(product.price + 60 - discountApplied).toLocaleString('en-IN')}</Text>
              </View>
            </View>

            {/* Visit Protocols Notice */}
            <View style={[styles.protocolsBox, { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' }]}>
              <Clock size={18} color="#10B981" style={{ marginRight: 8, marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.protocolsHeadline, { color: '#064E3B' }]}>Preparing for delivery / meetup</Text>
                <Text style={[styles.protocolsDesc, { color: '#047857' }]}>Chat with seller in the Messenger to arrange secure pickup time.</Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.successFooterRow}>
            <TouchableOpacity
              id="btn-track-order"
              onPress={() => onScreenChange('orders')}
              style={styles.successTrackBtn}
            >
              <Text style={styles.successTrackBtnText}>Track My Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onScreenChange('home')}
              style={styles.successHomeBtn}
            >
              <Text style={styles.successHomeBtnText}>Continue Shopping</Text>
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
  badgeLabel: {
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeLabelText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#9333EA',
  },
  catScrollBox: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  catScrollBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    marginRight: 8,
  },
  catScrollBtnActive: {
    backgroundColor: '#9333EA',
    borderColor: '#9333EA',
  },
  catScrollText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  catScrollTextActive: {
    color: '#FFFFFF',
  },
  promoBanner: {
    backgroundColor: '#8B5CF6',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  promoBannerTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  promoBannerDesc: {
    fontSize: 10,
    color: '#EDE9FE',
    marginTop: 4,
    lineHeight: 14,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  productCard: {
    width: (width - 32 - 12) / 2,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 10,
  },
  productImgContainer: {
    height: 110,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
    position: 'relative',
  },
  productImg: {
    width: '100%',
    height: '100%',
  },
  favHeartBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productCardInfo: {
    marginTop: 8,
    alignItems: 'flex-start',
  },
  productPriceText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  productTitleText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4B5563',
    marginTop: 2,
  },
  productDistanceText: {
    fontSize: 8,
    color: '#9CA3AF',
    marginTop: 1,
  },
  iconActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  detailsScroll: {
    paddingBottom: 110,
  },
  bigImgContainer: {
    height: 250,
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },
  bigImg: {
    width: '100%',
    height: '100%',
  },
  categoryTag: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    backgroundColor: 'rgba(17,24,39,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryTagText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  detailsMeta: {
    paddingHorizontal: 16,
    paddingTop: 16,
    alignItems: 'flex-start',
  },
  bigPriceText: {
    fontSize: 20,
    fontWeight: '900',
    color: '#111827',
  },
  bigTitleText: {
    fontSize: 15,
    fontWeight: 'extrabold',
    color: '#374151',
    marginTop: 4,
    textAlign: 'left',
  },
  locationMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
  },
  locationMetaText: {
    fontSize: 11,
    color: '#6B7280',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 12,
    marginHorizontal: 16,
  },
  sellerCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sellerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  sellerName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'left',
  },
  sellerDesc: {
    fontSize: 9,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'left',
  },
  sellerRating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  sellerRatingText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#D97706',
  },
  sectionMargin: {
    marginHorizontal: 16,
    marginTop: 16,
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
  stickyProfileFooter: {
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
    flex: 1.2,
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
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  summaryName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'left',
  },
  summaryPrice: {
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
    marginTop: 4,
  },
  summaryQty: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 6,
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
  paymentBtn: {
    width: '100%',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paymentBtnActive: {
    borderColor: '#2563EB',
    backgroundColor: 'rgba(239, 246, 255, 0.2)',
  },
  paymentText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  paymentSubtext: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 1,
    textAlign: 'left',
  },
  selectCheck: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectCheckText: {
    fontSize: 8,
    color: '#FFFFFF',
  },
  billingSummaryBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 14,
    gap: 8,
    marginBottom: 40,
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
