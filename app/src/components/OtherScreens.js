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
  Dimensions,
  Share,
  Clipboard
} from 'react-native';
import { 
  ChevronLeft, 
  MessageSquare, 
  Send, 
  Bell, 
  Coins, 
  Ticket, 
  Share2, 
  Copy, 
  Check, 
  Clock, 
  CreditCard, 
  ChevronRight,
  Calendar,
  Gift,
  Users,
  ShoppingBag
} from 'lucide-react-native';
import { INITIAL_CHATS, NOTIFICATIONS, TRANSACTIONS } from '../data';

const { width } = Dimensions.get('window');

export const OtherScreens = ({
  currentScreen,
  onScreenChange,
  onBack,
  userData,
  setUserData
}) => {
  // Chat Active state
  const [activeChatId, setActiveChatId] = useState(null);
  const [typedMessage, setTypedMessage] = useState('');
  const [chats, setChats] = useState(INITIAL_CHATS);

  // Referral states
  const [copiedCode, setCopiedCode] = useState(false);

  // Wallet State
  const [walletBalance, setWalletBalance] = useState(1500);
  const [claimStatus, setClaimStatus] = useState(null);

  const handleSendMessage = () => {
    if (typedMessage.trim() === '' || !activeChatId) return;

    setChats(prev => prev.map(c => {
      if (c.id === activeChatId) {
        return {
          ...c,
          messages: [
            ...c.messages,
            { id: `msg-${Date.now()}`, sender: 'user', text: typedMessage, time: 'Just Now' }
          ]
        };
      }
      return c;
    }));

    setTypedMessage('');
  };

  const copyReferralCode = () => {
    Clipboard.setString('NUKKD_NID_987');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const claimReward = () => {
    setWalletBalance(prev => prev + 100);
    setClaimStatus('Claimed successfully! ₹100 added.');
    setTimeout(() => setClaimStatus(null), 3000);
  };

  const activeChat = chats.find(c => c.id === activeChatId);

  return (
    <View style={styles.mainContainer}>
      
      {/* 1. CHAT MESSENGER LIST & ACTIVE DIALOG */}
      {currentScreen === 'chat' && (
        <View style={{ flex: 1 }}>
          {activeChatId === null ? (
            // Conversations List
            <View style={{ flex: 1 }}>
              <View style={styles.header}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <ChevronLeft size={20} color="#374151" />
                  </TouchableOpacity>
                  <Text style={styles.headerTitle}>NUKKD Inbox</Text>
                </View>
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadBadgeText}>1 Unread</Text>
                </View>
              </View>

              <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                <View style={{ gap: 10 }}>
                  {chats.map((convo) => {
                    const lastMsg = convo.messages[convo.messages.length - 1];
                    return (
                      <TouchableOpacity
                        key={convo.id}
                        onPress={() => setActiveChatId(convo.id)}
                        style={styles.chatListItem}
                      >
                        <Image source={{ uri: convo.avatar }} style={styles.chatAvatar} />
                        <View style={styles.chatContent}>
                          <View style={styles.chatHeaderRow}>
                            <Text style={styles.chatName}>{convo.name}</Text>
                            <Text style={styles.chatTime}>{lastMsg.time}</Text>
                          </View>
                          <Text style={styles.chatSnippet} numberOfLines={1}>{lastMsg.text}</Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </ScrollView>
            </View>
          ) : (
            // Active Dialog Screen
            <View style={{ flex: 1 }}>
              <View style={styles.header}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <TouchableOpacity onPress={() => setActiveChatId(null)} style={styles.backButton}>
                    <ChevronLeft size={20} color="#374151" />
                  </TouchableOpacity>
                  <Image source={{ uri: activeChat?.avatar }} style={styles.dialogAvatar} />
                  <View style={{ alignItems: 'flex-start' }}>
                    <Text style={styles.dialogName}>{activeChat?.name}</Text>
                    <Text style={styles.dialogStatus}>Online • Greater Noida West</Text>
                  </View>
                </View>
              </View>

              {/* Messages scroll */}
              <ScrollView 
                style={styles.dialogMsgContainer} 
                contentContainerStyle={{ paddingVertical: 16 }}
                showsVerticalScrollIndicator={false}
              >
                {activeChat?.messages.map((m) => {
                  const isMe = m.sender === 'user';
                  return (
                    <View key={m.id} style={[styles.bubbleWrapper, isMe ? styles.bubbleRight : styles.bubbleLeft]}>
                      <View style={[styles.msgBubble, isMe ? styles.bubbleMeColor : styles.bubbleOtherColor]}>
                        <Text style={[styles.msgText, isMe ? styles.msgTextMe : styles.msgTextOther]}>{m.text}</Text>
                        <Text style={[styles.msgTime, isMe ? styles.msgTimeMe : styles.msgTimeOther]}>{m.time}</Text>
                      </View>
                    </View>
                  );
                })}
              </ScrollView>

              {/* Message composer input bar */}
              <View style={styles.composerBar}>
                <TextInput
                  id="input-chat-message"
                  value={typedMessage}
                  onChangeText={setTypedMessage}
                  placeholder="Type a secure message..."
                  placeholderTextColor="#9CA3AF"
                  style={styles.composerInput}
                  onSubmitEditing={handleSendMessage}
                />
                <TouchableOpacity onPress={handleSendMessage} style={styles.sendBtn}>
                  <Send size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      )}

      {/* 2. NOTIFICATIONS BOX */}
      {currentScreen === 'notifications' && (
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={onBack} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Notifications</Text>
            </View>
            <TouchableOpacity onPress={() => Alert.alert('Notifications', 'All marked as read')}>
              <Text style={styles.markReadBtn}>Mark all read</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={{ gap: 10 }}>
              {NOTIFICATIONS.map((notif) => {
                const getIcon = (category) => {
                  switch (category) {
                    case 'bookings':
                      return <Calendar size={18} color="#2563EB" />;
                    case 'offers':
                      return <Gift size={18} color="#059669" />;
                    case 'community':
                      return <Users size={18} color="#7C3AED" />;
                    case 'marketplace':
                      return <ShoppingBag size={18} color="#DB2777" />;
                    default:
                      return <Bell size={18} color="#4B5563" />;
                  }
                };

                return (
                  <View
                    key={notif.id}
                    style={[styles.notifCard, notif.unread ? styles.notifCardUnread : null]}
                  >
                    <View style={styles.notifIconBox}>{getIcon(notif.category)}</View>
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                      <Text style={styles.notifTitle}>{notif.title}</Text>
                      <Text style={styles.notifBody}>{notif.body}</Text>
                      <Text style={styles.notifTime}>{notif.time}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      )}

      {/* 3. GLASS WALLET */}
      {currentScreen === 'wallet' && (
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={onBack} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>NUKKD Wallet</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            {/* Glass Balance Card */}
            <View style={styles.balanceCard}>
              <Text style={styles.balanceLabel}>Total Balance</Text>
              <Text style={styles.balanceAmount}>₹{walletBalance.toLocaleString('en-IN')}</Text>

              <View style={styles.balanceGrid}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Coins size={16} color="#FBBF24" />
                  <View>
                    <Text style={styles.balanceGridLabel}>Earned Rewards</Text>
                    <Text style={styles.balanceGridVal}>200 Coins</Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Ticket size={16} color="#F97316" />
                  <View>
                    <Text style={styles.balanceGridLabel}>Active Coupons</Text>
                    <Text style={styles.balanceGridVal}>5 Coupons</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Quick Topup Refill */}
            <Text style={styles.sectionHeading}>Instant Funds Refill</Text>
            <View style={styles.cardDetailsBox}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {[500, 1000, 2000].map((amt) => (
                  <TouchableOpacity
                    key={amt}
                    onPress={() => {
                      setWalletBalance(prev => prev + amt);
                      Alert.alert('Wallet Recharge', `Refilled ₹${amt} successfully!`);
                    }}
                    style={styles.topupBtn}
                  >
                    <Text style={styles.topupBtnText}>+₹{amt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Transactions lists */}
            <Text style={styles.sectionHeading}>Transaction Ledger</Text>
            <View style={styles.cardDetailsBox}>
              <View style={{ gap: 12 }}>
                {TRANSACTIONS.map((tx) => (
                  <View key={tx.id} style={styles.txRow}>
                    <View style={{ alignItems: 'flex-start' }}>
                      <Text style={styles.txTitle}>{tx.title}</Text>
                      <Text style={styles.txMeta}>{tx.date} • {tx.category}</Text>
                    </View>
                    <Text style={[styles.txAmount, tx.type === 'credit' ? styles.txGreen : styles.txRed]}>
                      {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>
      )}

      {/* 4. REFERRAL & EARN */}
      {currentScreen === 'referral' && (
        <View style={styles.successScreenContainer}>
          <ScrollView contentContainerStyle={styles.successScroll} showsVerticalScrollIndicator={false}>
            <View style={[styles.successIconCircle, { borderColor: '#10B981', backgroundColor: '#ECFDF5' }]}>
              <Coins size={32} color="#10B981" />
            </View>
            <Text style={styles.successTitle}>Invite & Earn ₹100</Text>
            <Text style={styles.successDesc}>Earn ₹100 cash back instantly in your Glass Wallet when a neighbor verifies on NUKKD using your custom link.</Text>

            {/* Code Box */}
            <View style={styles.ticketBox}>
              <Text style={styles.ticketSectionLabel}>Your Referral Code</Text>
              <View style={styles.codeContainer}>
                <Text style={styles.codeText}>NUKKD_NID_987</Text>
                <TouchableOpacity onPress={copyReferralCode} style={styles.copyBtn}>
                  {copiedCode ? <Check size={16} color="#10B981" /> : <Copy size={16} color="#9CA3AF" />}
                </TouchableOpacity>
              </View>
              {copiedCode && <Text style={styles.copySuccessText}>Referral code copied successfully!</Text>}
            </View>

            {/* Claim Alert */}
            <View style={[styles.protocolsBox, { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0', justifyContent: 'space-between', alignItems: 'center' }]}>
              <View style={{ flex: 1, alignItems: 'flex-start' }}>
                <Text style={[styles.protocolsHeadline, { color: '#064E3B' }]}>Active Referral Pending!</Text>
                <Text style={[styles.protocolsDesc, { color: '#047857' }]}>Amit Sharma verified in Noida West yesterday.</Text>
              </View>
              <TouchableOpacity onPress={claimReward} style={styles.claimBtn}>
                <Text style={styles.claimBtnText}>Claim ₹100</Text>
              </TouchableOpacity>
            </View>

            {claimStatus && (
              <Text style={styles.claimStatusFeedback}>{claimStatus}</Text>
            )}
          </ScrollView>

          <View style={styles.successFooterRow}>
            <TouchableOpacity
              onPress={() => Share.share({ message: 'Join me on NUKKD app to connect with neighbors! Use my referral code: NUKKD_NID_987' })}
              style={styles.successTrackBtn}
            >
              <Share2 size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.successTrackBtnText}>Share Invitation Link</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onBack} style={styles.successHomeBtn}>
              <Text style={styles.successHomeBtnText}>Back to Dashboard</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 5. ORDERS TRACKER */}
      {currentScreen === 'orders' && (
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={onBack} style={styles.backButton}>
                <ChevronLeft size={20} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Your Bookings & Orders</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={{ gap: 16 }}>
              {/* Service booking track */}
              <View style={styles.orderTrackCard}>
                <View style={styles.orderTrackHeader}>
                  <View style={styles.visitBadge}><Text style={styles.visitBadgeText}>Confirmed Visit</Text></View>
                  <Text style={styles.orderId}>ID: #NKB-4859</Text>
                </View>

                <View style={styles.orderTrackBody}>
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80' }} style={styles.orderConvoAvatar} />
                  <View style={{ flex: 1, alignItems: 'flex-start' }}>
                    <Text style={styles.orderConvoName}>Rohan Sharma</Text>
                    <Text style={styles.orderConvoDesc}>Electrician Visit scheduled for tomorrow, 11:30 AM</Text>
                  </View>
                </View>

                <View style={styles.orderTrackFooter}>
                  <TouchableOpacity onPress={() => onScreenChange('chat')} style={styles.orderFooterActionBtn}>
                    <Text style={styles.orderFooterActionText}>Chat with Rohan</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => Alert.alert('Cancel Booking', 'Booking appointment canceled successfully.')} style={[styles.orderFooterActionBtn, { backgroundColor: '#FEE2E2' }]}>
                    <Text style={[styles.orderFooterActionText, { color: '#EF4444' }]}>Cancel Appointment</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Past Marketplace purchase */}
              <View style={[styles.orderTrackCard, { opacity: 0.8 }]}>
                <View style={styles.orderTrackHeader}>
                  <View style={[styles.visitBadge, { backgroundColor: '#ECFDF5' }]}><Text style={[styles.visitBadgeText, { color: '#10B981' }]}>Fulfilled</Text></View>
                  <Text style={styles.orderId}>ID: #NKD-985472</Text>
                </View>

                <View style={styles.orderTrackBody}>
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=120&auto=format&fit=crop&q=80' }} style={styles.orderProductImg} />
                  <View style={{ flex: 1, alignItems: 'flex-start' }}>
                    <Text style={styles.orderConvoName}>Apple MacBook Air M1</Text>
                    <Text style={styles.orderConvoDesc}>Purchased from Neha Saxena yesterday</Text>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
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
  unreadBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  unreadBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  chatListItem: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
  },
  chatContent: {
    flex: 1,
    marginLeft: 12,
  },
  chatHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  chatName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  chatTime: {
    fontSize: 9,
    color: '#9CA3AF',
  },
  chatSnippet: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'left',
  },
  dialogAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  dialogName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  dialogStatus: {
    fontSize: 8,
    color: '#10B981',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  dialogMsgContainer: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 14,
  },
  bubbleWrapper: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  bubbleLeft: {
    justifyContent: 'flex-start',
  },
  bubbleRight: {
    justifyContent: 'flex-end',
  },
  msgBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  bubbleMeColor: {
    backgroundColor: '#2563EB',
    borderTopRightRadius: 0,
  },
  bubbleOtherColor: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 0,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  msgText: {
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'left',
  },
  msgTextMe: {
    color: '#FFFFFF',
  },
  msgTextOther: {
    color: '#374151',
  },
  msgTime: {
    fontSize: 8,
    marginTop: 4,
    textAlign: 'right',
  },
  msgTimeMe: {
    color: '#93C5FD',
  },
  msgTimeOther: {
    color: '#9CA3AF',
  },
  composerBar: {
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  composerInput: {
    flex: 1,
    height: 40,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 12,
    color: '#111827',
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  markReadBtn: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  notifCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
  },
  notifCardUnread: {
    backgroundColor: 'rgba(239,246,255,0.4)',
    borderColor: '#DBEAFE',
  },
  notifIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  notifBody: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: 'bold',
    marginTop: 1,
    lineHeight: 14,
    textAlign: 'left',
  },
  notifTime: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    marginTop: 2,
  },
  balanceCard: {
    backgroundColor: '#1E3A8A',
    borderRadius: 28,
    padding: 20,
    alignItems: 'flex-start',
  },
  balanceLabel: {
    fontSize: 10,
    color: '#93C5FD',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '950',
    color: '#FFFFFF',
    marginTop: 2,
  },
  balanceGrid: {
    flexDirection: 'row',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 16,
    marginTop: 16,
    justifyContent: 'space-between',
  },
  balanceGridLabel: {
    fontSize: 8,
    color: '#93C5FD',
  },
  balanceGridVal: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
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
  cardDetailsBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    width: '100%',
  },
  topupBtn: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topupBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  txRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  txTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#374151',
  },
  txMeta: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    marginTop: 1,
  },
  txAmount: {
    fontSize: 12,
    fontWeight: '900',
  },
  txGreen: {
    color: '#059669',
  },
  txRed: {
    color: '#EF4444',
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
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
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
  ticketSectionLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    textAlign: 'left',
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  codeText: {
    fontSize: 14,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    color: '#1F2937',
  },
  copyBtn: {
    padding: 4,
  },
  copySuccessText: {
    fontSize: 9,
    color: '#059669',
    fontWeight: 'bold',
    textAlign: 'left',
  },
  protocolsBox: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    marginTop: 16,
    width: '100%',
  },
  protocolsHeadline: {
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  protocolsDesc: {
    fontSize: 9,
    marginTop: 2,
    textAlign: 'left',
    lineHeight: 13,
  },
  claimBtn: {
    backgroundColor: '#059669',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  claimBtnText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  claimStatusFeedback: {
    fontSize: 11,
    color: '#059669',
    fontWeight: 'bold',
    marginTop: 10,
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
    flexDirection: 'row',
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
  },
  orderTrackCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
  },
  orderTrackHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  visitBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  visitBadgeText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#2563EB',
    textTransform: 'uppercase',
  },
  orderId: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  orderTrackBody: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 12,
  },
  orderConvoAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  orderConvoName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
  },
  orderConvoDesc: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
    lineHeight: 14,
    textAlign: 'left',
  },
  orderTrackFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    gap: 8,
  },
  orderFooterActionBtn: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderFooterActionText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  orderProductImg: {
    width: 48,
    height: 48,
    borderRadius: 10,
  }
});
