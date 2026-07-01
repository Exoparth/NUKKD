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
  ArrowLeft, 
  Send, 
  Plus, 
  Megaphone, 
  Users, 
  BarChart2, 
  Image as ImageIcon,
  Mic,
  X
} from 'lucide-react-native';

export const ChatView = ({
  activity,
  onBack
}) => {
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      senderName: activity.category === 'Sports' ? 'Rahul Sharma' : 'Priyana Das',
      senderAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80',
      senderRole: 'organizer',
      text: 'Hey everyone! Thanks for joining this weekend. I have confirmed the booking slots and arranged refreshing energy drinks.',
      time: '09:30 AM',
      type: 'text'
    },
    {
      id: 'm2',
      senderName: 'Amit Verma',
      senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      senderRole: 'attendee',
      text: 'Awesome, thanks host! Is there a backup ground in case it rains?',
      time: '09:42 AM',
      type: 'text'
    },
    {
      id: 'm3',
      senderName: activity.category === 'Sports' ? 'Rahul Sharma' : 'Priyana Das',
      senderAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80',
      senderRole: 'organizer',
      text: 'Yes! We have access to the covered indoor pavilion in case of unexpected rain. No worries at all!',
      time: '09:50 AM',
      type: 'text'
    },
    {
      id: 'm4',
      senderName: activity.category === 'Sports' ? 'Rahul Sharma' : 'Priyana Das',
      senderAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80',
      senderRole: 'organizer',
      text: 'Please cast your vote on when we should meet at the entry gates!',
      time: '10:02 AM',
      type: 'poll',
      poll: {
        id: 'p1',
        question: 'What time should we gather at the main entrance gate?',
        options: [
          { text: '7:45 AM (Recommended for warm-ups)', votes: 12, voted: false },
          { text: '8:00 AM (Sharp start)', votes: 8, voted: false }
        ]
      }
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isPollCreatorOpen, setIsPollCreatorOpen] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOption1, setPollOption1] = useState('');
  const [pollOption2, setPollOption2] = useState('');

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const newMsg = {
      id: `m_${Date.now()}`,
      senderName: 'Chandra (You)',
      senderAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
      senderRole: 'attendee',
      text: inputText,
      time: 'Just now',
      type: 'text'
    };
    setMessages([...messages, newMsg]);
    setInputText('');
  };

  const handleVote = (messageId, optionIdx) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId && msg.poll) {
        const options = msg.poll.options.map((opt, idx) => {
          if (idx === optionIdx) {
            return {
              ...opt,
              voted: !opt.voted,
              votes: opt.voted ? opt.votes - 1 : opt.votes + 1
            };
          }
          return opt;
        });
        return {
          ...msg,
          poll: {
            ...msg.poll,
            options
          }
        };
      }
      return msg;
    }));
  };

  const handleCreatePoll = () => {
    if (!pollQuestion.trim() || !pollOption1.trim() || !pollOption2.trim()) {
      Alert.alert('Incomplete Poll', 'Please fill out the poll question and both options!');
      return;
    }

    const newPollMsg = {
      id: `m_${Date.now()}`,
      senderName: 'Chandra (You)',
      senderAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
      senderRole: 'attendee',
      text: 'Created a new interactive poll:',
      time: 'Just now',
      type: 'poll',
      poll: {
        id: `p_${Date.now()}`,
        question: pollQuestion,
        options: [
          { text: pollOption1, votes: 0, voted: false },
          { text: pollOption2, votes: 0, voted: false }
        ]
      }
    };

    setMessages([...messages, newPollMsg]);
    setPollQuestion('');
    setPollOption1('');
    setPollOption2('');
    setIsPollCreatorOpen(false);
  };

  const handleVoiceRecord = () => {
    Alert.alert('Microphone', 'Recording voice note...');
  };

  return (
    <View style={styles.mainContainer}>
      
      {/* CHAT HEADER BAR */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <ArrowLeft size={20} color="#374151" />
          </TouchableOpacity>
          <View style={{ alignItems: 'flex-start' }}>
            <Text style={styles.headerTitle} numberOfLines={1}>{activity.title}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <View style={styles.onlinePing} />
              <Text style={styles.headerSubtitle}>{activity.joinedCount} Neighbors Online</Text>
            </View>
          </View>
        </View>
        <View style={styles.groupBadge}>
          <Users size={14} color="#6B7280" />
          <Text style={styles.groupBadgeText}>Group</Text>
        </View>
      </View>

      {/* PINNED ANNOUNCEMENT */}
      <View style={styles.announcementBar}>
        <Megaphone size={16} color="#D97706" style={{ marginRight: 8, marginTop: 2 }} />
        <View style={{ flex: 1, alignItems: 'flex-start' }}>
          <Text style={styles.announcementLabel}>Host Announcement</Text>
          <Text style={styles.announcementText}>
            Wear sport shoes. Reporting location is inside sector gate 3. Bring change of clothes!
          </Text>
        </View>
      </View>

      {/* CHAT STREAM PANEL */}
      <ScrollView 
        style={styles.chatStream}
        contentContainerStyle={{ paddingBottom: 80, paddingHorizontal: 12, paddingVertical: 12 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.todayLabel}>Today</Text>

        {messages.map((msg) => {
          const isMe = msg.senderName.includes('Chandra');
          return (
            <View 
              key={msg.id} 
              style={[
                styles.bubbleWrapper,
                isMe ? styles.bubbleMeWrapper : styles.bubbleOtherWrapper
              ]}
            >
              <Image source={{ uri: msg.senderAvatar }} style={styles.avatar} />
              
              <View style={{ flex: 1, alignItems: isMe ? 'flex-end' : 'flex-start' }}>
                <View style={styles.msgHeaderRow}>
                  <Text style={styles.senderNameText}>{msg.senderName}</Text>
                  {msg.senderRole === 'organizer' && (
                    <View style={styles.hostRoleBadge}><Text style={styles.hostRoleText}>Host</Text></View>
                  )}
                  <Text style={styles.msgTimeText}>{msg.time}</Text>
                </View>

                {/* TEXT BUBBLE */}
                {msg.type === 'text' && (
                  <View style={[
                    styles.msgTextBubble,
                    isMe ? styles.bubbleMeColor : styles.bubbleOtherColor
                  ]}>
                    <Text style={[styles.msgText, isMe ? styles.msgTextMe : styles.msgTextOther]}>{msg.text}</Text>
                  </View>
                )}

                {/* POLL INTERACTIVE BUBBLE */}
                {msg.type === 'poll' && msg.poll && (
                  <View style={styles.pollCard}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                      <BarChart2 size={14} color="#2563EB" />
                      <Text style={styles.pollBadgeText}>Interactive Poll</Text>
                    </View>
                    <Text style={styles.pollQuestionText}>{msg.poll.question}</Text>
                    
                    <View style={{ gap: 8, marginTop: 10, width: '100%' }}>
                      {msg.poll.options.map((opt, oIdx) => {
                        const totalVotes = msg.poll.options.reduce((sum, o) => sum + o.votes, 0) || 1;
                        const percentage = Math.round((opt.votes / totalVotes) * 100);
                        return (
                          <TouchableOpacity 
                            key={oIdx}
                            onPress={() => handleVote(msg.id, oIdx)}
                            style={[
                              styles.pollOptionBox,
                              opt.voted ? styles.pollOptionBoxActive : null
                            ]}
                          >
                            {/* Fill slider bar representation */}
                            <View 
                              style={[
                                styles.pollOptionFill, 
                                { width: `${percentage}%` }
                              ]} 
                            />
                            <View style={styles.pollOptionContent}>
                              <Text style={styles.pollOptionLabelText} numberOfLines={1}>{opt.text}</Text>
                              <Text style={styles.pollOptionVotesText}>{percentage}% ({opt.votes})</Text>
                            </View>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>
                )}

              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* POLL CREATOR DRAWER BOTTOM OVERLAY */}
      {isPollCreatorOpen && (
        <View style={styles.overlaySheet}>
          <TouchableOpacity onPress={() => setIsPollCreatorOpen(false)} style={styles.sheetBackdrop} />
          
          <View style={styles.sheetContent}>
            <View style={styles.grabHandle} />

            <View style={styles.sheetHeader}>
              <View style={{ alignItems: 'flex-start' }}>
                <Text style={styles.sheetTitle}>Create Dynamic Poll</Text>
                <Text style={styles.sheetSubtitle}>Cast and count neighbor votes instantly</Text>
              </View>
              <TouchableOpacity onPress={() => setIsPollCreatorOpen(false)} style={styles.sheetCancelBtn}>
                <X size={16} color="#4B5563" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputTitleLabel}>Poll Question</Text>
              <TextInput
                value={pollQuestion}
                onChangeText={setPollQuestion}
                placeholder="e.g. Which team jersey colour should we pick?"
                placeholderTextColor="#9CA3AF"
                style={styles.sheetTextInput}
              />
            </View>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputTitleLabel}>Option 1</Text>
                <TextInput
                  value={pollOption1}
                  onChangeText={setPollOption1}
                  placeholder="e.g. Red/White"
                  placeholderTextColor="#9CA3AF"
                  style={styles.sheetTextInput}
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputTitleLabel}>Option 2</Text>
                <TextInput
                  value={pollOption2}
                  onChangeText={setPollOption2}
                  placeholder="e.g. Blue/Black"
                  placeholderTextColor="#9CA3AF"
                  style={styles.sheetTextInput}
                />
              </View>
            </View>

            <TouchableOpacity onPress={handleCreatePoll} style={styles.confirmBtn}>
              <Text style={styles.confirmBtnText}>Publish Poll to Group</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* CHAT INPUT BAR WITH MICRO ACTIONS */}
      <View style={styles.composerBar}>
        {/* Actions Button */}
        <TouchableOpacity 
          onPress={() => setIsPollCreatorOpen(true)}
          style={styles.composerActionBtn}
        >
          <BarChart2 size={18} color="#2563EB" />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => {
            const photoMsg = {
              id: `m_${Date.now()}`,
              senderName: 'Chandra (You)',
              senderAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
              senderRole: 'attendee',
              text: 'Uploaded a photo asset',
              time: 'Just now',
              type: 'text'
            };
            setMessages([...messages, photoMsg]);
          }}
          style={styles.composerActionBtn}
        >
          <ImageIcon size={18} color="#9CA3AF" />
        </TouchableOpacity>

        {/* Text Input Box */}
        <View style={styles.inputBoxContainer}>
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type message to group..."
            placeholderTextColor="#9CA3AF"
            style={styles.inputField}
            onSubmitEditing={handleSendMessage}
          />
          <TouchableOpacity onPress={handleSendMessage} style={styles.innerSendBtn}>
            <Send size={14} color="#2563EB" />
          </TouchableOpacity>
        </View>

        {/* Voice Note trigger */}
        <TouchableOpacity 
          onPress={handleVoiceRecord}
          style={styles.micBtn}
        >
          <Mic size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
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
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
    maxWidth: 160,
  },
  onlinePing: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  headerSubtitle: {
    fontSize: 8,
    color: '#10B981',
    fontWeight: 'bold',
    marginLeft: 2,
    textTransform: 'uppercase',
  },
  groupBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 3,
  },
  groupBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  announcementBar: {
    backgroundColor: '#FEF3C7',
    borderBottomWidth: 1,
    borderBottomColor: '#FDE68A',
    padding: 12,
    flexDirection: 'row',
  },
  announcementLabel: {
    fontSize: 8,
    fontWeight: '900',
    color: '#B45309',
    textTransform: 'uppercase',
  },
  announcementText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#78350F',
    marginTop: 2,
    lineHeight: 13,
  },
  chatStream: {
    flex: 1,
  },
  todayLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    alignSelf: 'center',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginVertical: 12,
  },
  bubbleWrapper: {
    flexDirection: 'row',
    marginVertical: 8,
    width: '85%',
    gap: 8,
  },
  bubbleMeWrapper: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  bubbleOtherWrapper: {
    alignSelf: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
  },
  msgHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  senderNameText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#374151',
  },
  hostRoleBadge: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 3,
  },
  hostRoleText: {
    fontSize: 7,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  msgTimeText: {
    fontSize: 8,
    color: '#9CA3AF',
  },
  msgTextBubble: {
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
  pollCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    width: '100%',
    minWidth: 220,
    alignItems: 'flex-start',
  },
  pollBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#2563EB',
    textTransform: 'uppercase',
  },
  pollQuestionText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'left',
  },
  pollOptionBox: {
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'center',
    width: '100%',
  },
  pollOptionBoxActive: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  pollOptionFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(37,99,235,0.08)',
  },
  pollOptionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  pollOptionLabelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#374151',
    flex: 1,
    textAlign: 'left',
  },
  pollOptionVotesText: {
    fontSize: 10,
    color: '#2563EB',
    fontWeight: '900',
  },
  overlaySheet: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    justifyContent: 'flex-end',
  },
  sheetBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sheetContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 20,
    gap: 14,
  },
  grabHandle: {
    width: 44,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    alignSelf: 'center',
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 8,
  },
  sheetTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#111827',
  },
  sheetSubtitle: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  sheetCancelBtn: {
    padding: 4,
  },
  inputGroup: {
    alignItems: 'flex-start',
  },
  inputTitleLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  sheetTextInput: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 40,
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  confirmBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  confirmBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  composerBar: {
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  composerActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputBoxContainer: {
    flex: 1,
    height: 40,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputField: {
    flex: 1,
    fontSize: 12,
    color: '#374151',
  },
  innerSendBtn: {
    padding: 4,
  },
  micBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
