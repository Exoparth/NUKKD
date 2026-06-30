import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
  Dimensions,
  Modal,
} from 'react-native';
import {
  Store,
  ChevronRight,
  ArrowLeft,
  Heart,
  Star,
  MapPin,
  Plus,
  Minus,
  MessageSquare,
  Search,
  Filter,
  X,
  Send,
  Trash2,
  Edit3,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const SELLERS = {
  'seller-1': {
    id: 'seller-1',
    name: 'Maria Flores',
    username: 'maria_bakes',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150',
    rating: 4.9,
    reviewsCount: 112,
    bio: 'Backyard bread artisan and fermentation lover. Living in Crescent Creek for 8 years. Everything organic, fresh, and handmade with 5-year starter.',
    joined: 'Jan 2019',
    location: 'Crescent Creek Central',
    verified: true,
  },
  'seller-2': {
    id: 'seller-2',
    name: 'James Thorne',
    username: 'woodland_crafts',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
    rating: 4.8,
    reviewsCount: 45,
    bio: 'Retired woodworker and wildlife enthusiast. I craft birdhouses, insect hotels, and rustic tables in my garage workshop using salvaged storm timber.',
    joined: 'Mar 2021',
    location: 'North Creek Ridge',
    verified: true,
  },
};

const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    title: 'Artisanal Fresh Sourdough Loaf',
    category: '🍞 Fresh Foods',
    price: 8.50,
    description: 'Baked fresh daily in Crescent Creek using an active 5-year-old starter. Soft, open wild crumb with a crisp, blistered mahogany crust. Contains organic unbleached wheat flour, mountain spring water, and sea salt. Best served warm with local cream butter.',
    condition: 'Brand New',
    stock: 5,
    images: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400&h=300'],
    sellerId: 'seller-1',
    rating: 4.9,
    created: '2 days ago',
    views: 142,
  },
  {
    id: 'prod-2',
    title: 'Hand-Carved Cedar Birdhouse',
    category: '🏡 Home & Garden',
    price: 42.00,
    description: 'Responsibly sourced aromatic cedar wood birdhouse with a polished copper roof accent. Sealed with weather-resistant natural linseed oil to shelter local songbirds safely from summer showers and winter frost.',
    condition: 'Brand New',
    stock: 2,
    images: ['https://images.unsplash.com/photo-1549474843-ed8336ec0415?auto=format&fit=crop&q=80&w=400&h=300'],
    sellerId: 'seller-2',
    rating: 4.8,
    created: '5 days ago',
    views: 89,
  },
];

export default function Marketplace({ user, onBackToFeed }) {
  const [activeScreen, setActiveScreen] = useState('home');
  const [products, setProducts] = useState(() => {
    const userSeedItem = {
      id: 'my-prod-seed',
      title: 'Restored Cast Iron Skillet (10-inch)',
      category: '🏡 Home & Garden',
      price: 28.00,
      description: 'Vintage cast iron skillet restored and seasoned 3 times with organic grape seed oil. Non-stick surface, ready for cooking immediately. Perfect for camping or baking cornbread.',
      condition: 'Like New',
      stock: 1,
      images: ['https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=400&h=300'],
      sellerId: 'user-self',
      rating: 5.0,
      created: 'Yesterday',
      views: 31,
      isCustom: true,
    };
    return [userSeedItem, ...INITIAL_PRODUCTS];
  });

  const [selectedProduct, setSelectedProduct] = useState(INITIAL_PRODUCTS[0]);
  const [selectedSeller, setSelectedSeller] = useState(SELLERS['seller-1']);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterCondition, setFilterCondition] = useState('All');

  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 'm1', sender: 'seller', text: 'Hello! Yes, the Artisanal Sourdough is baked fresh daily. Would you like a loaf from tomorrow morning\'s batch?', timestamp: 'Yesterday' },
    { id: 'm2', sender: 'buyer', text: 'That would be perfect! Can I pick it up around 9:00 AM?', timestamp: 'Yesterday' },
  ]);

  // Form Wizard State
  const [postCategory, setPostCategory] = useState('🍞 Fresh Foods');
  const [postTitle, setPostTitle] = useState('');
  const [postCondition, setPostCondition] = useState('Brand New');
  const [postDescription, setPostDescription] = useState('');
  const [postPrice, setPostPrice] = useState('12.50');
  const [postStock, setPostStock] = useState(1);

  // Edit State
  const [editingProductId, setEditingProductId] = useState(null);

  const handleSelectProduct = (p) => {
    setSelectedProduct(p);
    setActiveScreen('detail');
  };

  const handleSelectSeller = (sellerId) => {
    if (sellerId === 'user-self') {
      setActiveScreen('my_listings');
      return;
    }
    const s = SELLERS[sellerId] || SELLERS['seller-1'];
    setSelectedSeller(s);
    setActiveScreen('seller_profile');
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const newMsg = {
      id: `chat-${Date.now()}`,
      sender: 'buyer',
      text: chatInput,
      timestamp: 'Just now',
    };
    setChatMessages([...chatMessages, newMsg]);
    setChatInput('');

    setTimeout(() => {
      const autoResponse = {
        id: `chat-auto-${Date.now()}`,
        sender: 'seller',
        text: `Hey neighbor! Thanks for messaging. I am currently out, but I will be home by 5:00 PM for porch pickups. Let me know if that works!`,
        timestamp: 'Just now',
      };
      setChatMessages((prev) => [...prev, autoResponse]);
    }, 1500);
  };

  const handlePublishListing = () => {
    if (editingProductId) {
      setProducts(
        products.map((p) =>
          p.id === editingProductId
            ? {
                ...p,
                title: postTitle,
                category: postCategory,
                condition: postCondition,
                description: postDescription,
                price: parseFloat(postPrice) || 0,
                stock: postStock,
              }
            : p
        )
      );
      setEditingProductId(null);
    } else {
      const newProduct = {
        id: `prod-user-${Date.now()}`,
        title: postTitle || 'Handmade Kitchen Trivet',
        category: postCategory,
        price: parseFloat(postPrice) || 15.00,
        description: postDescription || 'Carefully constructed using local materials. Made with love for community trade.',
        condition: postCondition,
        stock: postStock,
        images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400&h=300'],
        sellerId: 'user-self',
        rating: 5.0,
        created: 'Just now',
        views: 1,
        isCustom: true,
      };
      setProducts([newProduct, ...products]);
    }

    setPostTitle('');
    setPostDescription('');
    setActiveScreen('listing_success');
  };

  const handleStartEditListing = (p) => {
    setEditingProductId(p.id);
    setPostTitle(p.title);
    setPostCategory(p.category);
    setPostCondition(p.condition);
    setPostDescription(p.description);
    setPostPrice(p.price.toString());
    setPostStock(p.stock);
    setActiveScreen('edit_listing');
  };

  const handleDeleteListing = (productId) => {
    setProducts(products.filter((p) => p.id !== productId));
    alert('Listing removed successfully.');
  };

  const getFilteredProducts = () => {
    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'All' || p.category === filterCategory;
      const matchesCondition = filterCondition === 'All' || p.condition === filterCondition;
      return matchesSearch && matchesCategory && matchesCondition;
    });
  };

  const filteredListings = getFilteredProducts();

  return (
    <View style={styles.container}>
      {/* Dev Control Rail */}
      <View style={styles.devControls}>
        <View style={styles.devHeader}>
          <Text style={styles.devTitle}>Module 6: Buy & Sell Flow</Text>
          <Text style={styles.devBadge}>13 BLUEPRINT PAGES</Text>
        </View>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.devButtonsScroll}>
          {[
            { id: 'home', label: 'Home' },
            { id: 'browse', label: 'Browse' },
            { id: 'detail', label: 'Detail' },
            { id: 'seller_profile', label: 'Seller' },
            { id: 'chat_seller', label: 'Chat' },
            { id: 'post_listing', label: 'Post' },
            { id: 'upload_photos', label: 'Upload' },
            { id: 'pricing', label: 'Pricing' },
            { id: 'preview_listing', label: 'Preview' },
            { id: 'listing_success', label: 'Success' },
            { id: 'my_listings', label: 'Mine' },
            { id: 'edit_listing', label: 'Edit' },
            { id: 'report_listing', label: 'Report' },
          ].map((screen) => (
            <TouchableOpacity
              key={screen.id}
              onPress={() => {
                setActiveScreen(screen.id);
                if (screen.id === 'edit_listing') {
                  const seed = products.find((p) => p.id === 'my-prod-seed') || products[0];
                  handleStartEditListing(seed);
                }
              }}
              style={[styles.devBtn, activeScreen === screen.id ? styles.devBtnActive : null]}
            >
              <Text style={styles.devBtnText}>{screen.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (activeScreen === 'home') onBackToFeed();
            else if (activeScreen === 'browse') setActiveScreen('home');
            else if (activeScreen === 'detail') setActiveScreen('browse');
            else setActiveScreen('home');
          }}
          style={styles.backBtn}
        >
          <ArrowLeft size={16} color="#121212" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>nukkd Buy & Sell</Text>
        <TouchableOpacity
          onPress={() => {
            setEditingProductId(null);
            setPostTitle('');
            setPostDescription('');
            setActiveScreen('post_listing');
          }}
          style={styles.sellBtn}
        >
          <Text style={styles.sellBtnText}>SELL</Text>
        </TouchableOpacity>
      </View>

      {/* Screens Router */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {activeScreen === 'home' && (
          <View style={styles.screen}>
            <View style={styles.promoCard}>
              <Text style={styles.promoLabel}>MARKETPLACE HOME</Text>
              <Text style={styles.promoTitle}>Crescent Creek Circular Market</Text>
              <Text style={styles.promoDesc}>
                Trade organically, sell leftover second-hand items, and coordinate offline cash porch pickups safely.
              </Text>
            </View>

            {/* Department categories */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Browse by Department</Text>
              <View style={styles.grid}>
                {['🍞 Fresh Foods', '🏡 Home & Garden', '📷 Collectibles', '🧵 Apparel & Textiles'].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => {
                      setFilterCategory(cat);
                      setActiveScreen('browse');
                    }}
                    style={styles.gridCard}
                  >
                    <Text style={styles.cardTitle}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Product Grid */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Fresh Neighbor Listings</Text>
              <View style={styles.productsGrid}>
                {products.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => handleSelectProduct(item)}
                    style={styles.productCard}
                  >
                    <Image source={{ uri: item.images[0] }} style={styles.productImg} />
                    <View style={styles.productInfo}>
                      <Text style={styles.productCategory}>{item.category.toUpperCase()}</Text>
                      <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
                      <Text style={styles.productPrice}>₹{item.price.toFixed(2)}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {activeScreen === 'browse' && (
          <View style={styles.screen}>
            <View style={styles.searchRow}>
              <SearchIcon size={14} color="#12121260" style={styles.searchIcon} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search active catalog..."
                placeholderTextColor="#12121240"
                style={styles.searchInput}
              />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Department: {filterCategory}</Text>
              <View style={styles.productsGrid}>
                {filteredListings.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => handleSelectProduct(item)}
                    style={styles.productCard}
                  >
                    <Image source={{ uri: item.images[0] }} style={styles.productImg} />
                    <View style={styles.productInfo}>
                      <Text style={styles.productCategory}>{item.category.toUpperCase()}</Text>
                      <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
                      <Text style={styles.productPrice}>₹{item.price.toFixed(2)}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {activeScreen === 'detail' && (
          <View style={styles.screen}>
            <Image source={{ uri: selectedProduct.images[0] }} style={styles.detailImg} />
            <View style={styles.detailContent}>
              <Text style={styles.detailCategory}>{selectedProduct.category.toUpperCase()}</Text>
              <Text style={styles.detailTitle}>{selectedProduct.title}</Text>
              <Text style={styles.detailPrice}>₹{selectedProduct.price.toFixed(2)}</Text>
              <Text style={styles.detailDesc}>{selectedProduct.description}</Text>

              {/* Seller details card */}
              <TouchableOpacity
                onPress={() => handleSelectSeller(selectedProduct.sellerId)}
                style={styles.sellerCard}
              >
                <View style={styles.sellerRow}>
                  <Text style={styles.sellerName}>Seller Profile</Text>
                  <ChevronRight size={14} color="#12121280" />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleStartChat(selectedProduct.sellerId)}
                style={styles.chatBtn}
              >
                <MessageSquare size={14} color="#FDFCFB" />
                <Text style={styles.chatBtnText}>CHAT WITH SELLER</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeScreen === 'seller_profile' && (
          <View style={styles.screen}>
            <View style={styles.sellerHeaderCard}>
              <Image source={{ uri: selectedSeller.avatar }} style={styles.sellerAvatar} />
              <Text style={styles.sellerHeaderName}>{selectedSeller.name}</Text>
              <Text style={styles.sellerHeaderUsername}>@{selectedSeller.username}</Text>
              <Text style={styles.sellerHeaderBio}>{selectedSeller.bio}</Text>
            </View>
          </View>
        )}

        {activeScreen === 'chat_seller' && (
          <View style={styles.screen}>
            <Text style={styles.chatTitle}>Chatting with {selectedSeller.name}</Text>
            <View style={styles.chatBox}>
              {chatMessages.map((msg) => (
                <View
                  key={msg.id}
                  style={[
                    styles.chatMessage,
                    msg.sender === 'buyer' ? styles.chatMsgBuyer : styles.chatMsgSeller,
                  ]}
                >
                  <Text style={msg.sender === 'buyer' ? styles.chatTextBuyer : styles.chatTextSeller}>
                    {msg.text}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.chatInputRow}>
              <TextInput
                value={chatInput}
                onChangeText={setChatInput}
                placeholder="Type message..."
                placeholderTextColor="#12121240"
                style={styles.chatInput}
              />
              <TouchableOpacity onPress={handleSendMessage} style={styles.chatSendBtn}>
                <Send size={14} color="#FDFCFB" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {(activeScreen === 'post_listing' || activeScreen === 'edit_listing') && (
          <View style={styles.screen}>
            <Text style={styles.formTitle}>
              {editingProductId ? 'Edit Product Details' : 'Post a New Listing'}
            </Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Product Title</Text>
              <TextInput
                value={postTitle}
                onChangeText={setPostTitle}
                placeholder="e.g. Fresh Garden Tomatoes"
                placeholderTextColor="#12121240"
                style={styles.input}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Category</Text>
              <TextInput
                value={postCategory}
                onChangeText={setPostCategory}
                placeholder="e.g. 🍞 Fresh Foods"
                placeholderTextColor="#12121240"
                style={styles.input}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Price (₹)</Text>
              <TextInput
                value={postPrice}
                onChangeText={setPostPrice}
                placeholder="e.g. 15.00"
                placeholderTextColor="#12121240"
                keyboardType="numeric"
                style={styles.input}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                value={postDescription}
                onChangeText={setPostDescription}
                placeholder="Write item details..."
                placeholderTextColor="#12121240"
                multiline={true}
                numberOfLines={3}
                style={[styles.input, styles.textarea]}
              />
            </View>

            <TouchableOpacity onPress={handlePublishListing} style={styles.publishBtn}>
              <Text style={styles.publishBtnText}>PUBLISH LISTING</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'listing_success' && (
          <View style={[styles.screen, styles.centerScreen]}>
            <Text style={styles.successEmoji}>🎉</Text>
            <Text style={styles.successTitle}>Listing Published!</Text>
            <Text style={styles.successDesc}>
              Your product has been shared with your neighborhood feed.
            </Text>
            <TouchableOpacity onPress={() => setActiveScreen('home')} style={styles.publishBtn}>
              <Text style={styles.publishBtnText}>BACK TO MARKET</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'my_listings' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>My active Listings</Text>
            {products
              .filter((p) => p.sellerId === 'user-self')
              .map((item) => (
                <View key={item.id} style={styles.myListingCard}>
                  <Image source={{ uri: item.images[0] }} style={styles.myListingImg} />
                  <View style={styles.myListingInfo}>
                    <Text style={styles.myListingTitle}>{item.title}</Text>
                    <Text style={styles.myListingPrice}>₹{item.price.toFixed(2)}</Text>
                    <View style={styles.myListingActions}>
                      <TouchableOpacity
                        onPress={() => handleStartEditListing(item)}
                        style={styles.actionLink}
                      >
                        <Edit3 size={12} color="#4A5D4E" />
                        <Text style={styles.actionText}>EDIT</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleDeleteListing(item.id)}
                        style={styles.actionLink}
                      >
                        <Trash2 size={12} color="#DC2626" />
                        <Text style={[styles.actionText, { color: '#DC2626' }]}>REMOVE</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
          </View>
        )}

        {activeScreen === 'report_listing' && (
          <View style={styles.screen}>
            <Text style={styles.formTitle}>Report Listing</Text>
            <Text style={styles.reportSubtitle}>Help us maintain a safe community marketplace.</Text>
            <TextInput
              placeholder="Tell us why this listing is inappropriate..."
              placeholderTextColor="#12121240"
              multiline={true}
              style={[styles.input, styles.textarea, { marginTop: 16 }]}
            />
            <TouchableOpacity onPress={() => { alert('Report submitted.'); setActiveScreen('home'); }} style={styles.publishBtn}>
              <Text style={styles.publishBtnText}>SUBMIT REPORT</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  devControls: {
    backgroundColor: '#121212',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#121212',
  },
  devHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  devTitle: {
    color: '#E2A980',
    fontSize: 9,
    fontWeight: 'bold',
  },
  devBadge: {
    color: '#FDFCFB50',
    fontSize: 8,
  },
  devButtonsScroll: {
    flexDirection: 'row',
  },
  devBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#FDFCFB20',
    marginRight: 4,
  },
  devBtnActive: {
    backgroundColor: '#E2A980',
    borderColor: '#E2A980',
  },
  devBtnText: {
    color: '#FDFCFB',
    fontSize: 8,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    height: 48,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  backBtn: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    fontFamily: 'Georgia',
    color: '#121212',
  },
  sellBtn: {
    backgroundColor: '#4A5D4E',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  sellBtnText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FDFCFB',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  screen: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  centerScreen: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  promoCard: {
    backgroundColor: '#4A5D4E08',
    borderWidth: 1,
    borderColor: '#4A5D4E12',
    padding: 16,
    marginBottom: 20,
  },
  promoLabel: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
  },
  promoTitle: {
    fontSize: 13,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 4,
  },
  promoDesc: {
    fontSize: 10,
    color: '#121212B0',
    lineHeight: 14,
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridCard: {
    width: (width - 48) / 2,
    backgroundColor: '#12121203',
    borderWidth: 1,
    borderColor: '#12121210',
    padding: 12,
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#121212',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  productCard: {
    width: (width - 52) / 2,
    borderWidth: 1,
    borderColor: '#12121210',
    backgroundColor: '#FDFCFB',
  },
  productImg: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  productInfo: {
    padding: 10,
  },
  productCategory: {
    fontSize: 7.5,
    color: '#12121250',
    fontWeight: 'bold',
  },
  productTitle: {
    fontSize: 10.5,
    fontWeight: 'bold',
    color: '#121212',
    marginTop: 2,
  },
  productPrice: {
    fontSize: 11,
    color: '#4A5D4E',
    fontWeight: 'bold',
    marginTop: 6,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    marginBottom: 16,
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },
  searchInput: {
    flex: 1,
    height: 38,
    backgroundColor: '#12121205',
    borderWidth: 1,
    borderColor: '#12121215',
    paddingLeft: 32,
    fontSize: 11,
    color: '#121212',
  },
  detailImg: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  detailContent: {
    marginTop: 16,
  },
  detailCategory: {
    fontSize: 9,
    color: '#4A5D4E',
    fontWeight: 'bold',
  },
  detailTitle: {
    fontSize: 18,
    fontFamily: 'Georgia',
    color: '#121212',
    marginTop: 4,
  },
  detailPrice: {
    fontSize: 16,
    color: '#121212',
    fontWeight: 'bold',
    marginTop: 8,
  },
  detailDesc: {
    fontSize: 11.5,
    color: '#121212CC',
    lineHeight: 16,
    marginTop: 12,
  },
  sellerCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 12,
    marginVertical: 18,
  },
  sellerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sellerName: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  chatBtn: {
    backgroundColor: '#121212',
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  chatBtnText: {
    color: '#FDFCFB',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  sellerHeaderCard: {
    alignItems: 'center',
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: '#12121215',
    backgroundColor: '#FDFCFB',
  },
  sellerAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 12,
  },
  sellerHeaderName: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  sellerHeaderUsername: {
    fontSize: 10,
    color: '#12121260',
    marginTop: 2,
  },
  sellerHeaderBio: {
    fontSize: 11,
    color: '#121212B0',
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
    lineHeight: 15,
  },
  chatTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4A5D4E',
    marginBottom: 8,
  },
  chatBox: {
    height: 240,
    borderWidth: 1,
    borderColor: '#12121215',
    backgroundColor: '#12121202',
    padding: 12,
    gap: 8,
  },
  chatMessage: {
    padding: 10,
    borderRadius: 12,
    maxWidth: '80%',
  },
  chatMsgBuyer: {
    backgroundColor: '#121212',
    alignSelf: 'flex-end',
  },
  chatMsgSeller: {
    backgroundColor: '#12121210',
    alignSelf: 'flex-start',
  },
  chatTextBuyer: {
    color: '#FDFCFB',
    fontSize: 11,
  },
  chatTextSeller: {
    color: '#121212',
    fontSize: 11,
  },
  chatInputRow: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  chatInput: {
    flex: 1,
    height: 38,
    borderWidth: 1,
    borderColor: '#12121215',
    paddingHorizontal: 12,
    fontSize: 11,
    backgroundColor: '#FDFCFB',
  },
  chatSendBtn: {
    width: 38,
    height: 38,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  formTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#121212',
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 8.5,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#12121280',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#12121220',
    paddingVertical: 6,
    fontSize: 12.5,
    color: '#121212',
  },
  textarea: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 8,
    height: 64,
    textAlignVertical: 'top',
  },
  publishBtn: {
    height: 48,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  publishBtnText: {
    color: '#FDFCFB',
    fontSize: 9.5,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  successEmoji: {
    fontSize: 32,
    marginBottom: 12,
  },
  successTitle: {
    fontSize: 15,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#121212',
  },
  successDesc: {
    fontSize: 11,
    color: '#12121280',
    textAlign: 'center',
    marginVertical: 12,
  },
  myListingCard: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 12,
    backgroundColor: '#FDFCFB',
    marginBottom: 12,
    alignItems: 'center',
  },
  myListingImg: {
    width: 64,
    height: 64,
    marginRight: 12,
  },
  myListingInfo: {
    flex: 1,
  },
  myListingTitle: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  myListingPrice: {
    fontSize: 11,
    color: '#4A5D4E',
    fontWeight: 'bold',
    marginTop: 2,
  },
  myListingActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  actionLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
  },
  reportSubtitle: {
    fontSize: 10,
    color: '#12121260',
  },
});
