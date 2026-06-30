import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, TextInput } from 'react-native';
import { MessageCircle, Send, Paperclip, Mic, ArrowLeft, Volume2, FolderOpen } from 'lucide-react-native';

const CONVERSATIONS = [
  {
    id: 'chat-sarah',
    name: 'Sarah Jenkins (Greens & Grids)',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    lastMessage: 'Let me know if you can bring those organic tomato seeds to the swap!',
    time: '09:42 AM',
  },
  {
    id: 'chat-anirudh',
    name: 'Anirudh Roy (The Balcony Grower)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    lastMessage: 'That vertical garden setup looks amazing! Blueprint?',
    time: 'Yesterday',
  },
];

export default function LocalChat({ user, onBackToFeed }) {
  const [activeChat, setActiveChat] = useState(null);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello! Welcome to Nukkd’s community coordinator circle.', sender: 'them' },
    { id: '2', text: 'Hey Sarah! Excited to connect with regional gardening experts here.', sender: 'me' },
    { id: '3', text: 'Let me know if you can bring those organic tomato seeds to the swap!', sender: 'them' },
  ]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const newMsg = {
      id: `m-${Date.now()}`,
      text: chatInput,
      sender: 'me',
    };
    setMessages([...messages, newMsg]);
    setChatInput('');

    setTimeout(() => {
      const reply = {
        id: `m-reply-${Date.now()}`,
        text: 'That sounds perfect! Let\'s meet up at the Nukkd Hub deck.',
        sender: 'them',
      };
      setMessages((prev) => [...prev, reply]);
    }, 1500);
  };

  const activeDetails = CONVERSATIONS.find((c) => c.id === activeChat);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (activeChat) setActiveChat(null);
            else onBackToFeed();
          }}
          style={styles.backBtn}
        >
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {activeChat ? activeDetails.name : 'Community Chat'}
        </Text>
      </View>

      {!activeChat ? (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.sectionTitle}>Conversations List</Text>
          {CONVERSATIONS.map((chat) => (
            <TouchableOpacity
              key={chat.id}
              onPress={() => setActiveChat(chat.id)}
              style={styles.chatItem}
            >
              <Image source={{ uri: chat.avatar }} style={styles.avatar} />
              <View style={styles.chatInfo}>
                <Text style={styles.chatName}>{chat.name}</Text>
                <Text style={styles.chatLastMsg} numberOfLines={1}>{chat.lastMessage}</Text>
              </View>
              <Text style={styles.chatTime}>{chat.time}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.chatRoom}>
          <ScrollView contentContainerStyle={styles.chatMessagesScroll}>
            {messages.map((msg) => (
              <View
                key={msg.id}
                style={[
                  styles.messageBubble,
                  msg.sender === 'me' ? styles.bubbleMe : styles.bubbleThem,
                ]}
              >
                <Text style={msg.sender === 'me' ? styles.messageTextMe : styles.messageTextThem}>
                  {msg.text}
                </Text>
              </View>
            ))}
          </ScrollView>

          {/* Quick attachments options bar simulation */}
          <View style={styles.attachmentBar}>
            <TouchableOpacity onPress={() => alert('Demo Voice Note uploaded!')} style={styles.attachBtn}>
              <Mic size={14} color="#12121280" />
              <Text style={styles.attachBtnText}>VOICE NOTE</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => alert('Brew_Instructions.pdf attached successfully!')} style={styles.attachBtn}>
              <FolderOpen size={14} color="#12121280" />
              <Text style={styles.attachBtnText}>SHARE PDF</Text>
            </TouchableOpacity>
          </View>

          {/* Input row */}
          <View style={styles.inputRow}>
            <TextInput
              value={chatInput}
              onChangeText={setChatInput}
              placeholder="Type neighbor message..."
              placeholderTextColor="#12121240"
              style={styles.chatInput}
            />
            <TouchableOpacity onPress={handleSendMessage} style={styles.sendBtn}>
              <Send size={14} color="#FDFCFB" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  header: {
    flexDirection: 'row',
    height: 48,
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  backBtn: {
    padding: 6,
  },
  backBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    fontFamily: 'Georgia',
    color: '#121212',
    marginLeft: 12,
  },
  scrollContent: {
    paddingBottom: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  chatInfo: {
    flex: 1,
  },
  chatName: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  chatLastMsg: {
    fontSize: 9.5,
    color: '#12121260',
    marginTop: 2.5,
  },
  chatTime: {
    fontSize: 8,
    color: '#12121240',
    fontWeight: 'bold',
  },
  chatRoom: {
    flex: 1,
  },
  chatMessagesScroll: {
    flexGrow: 1,
    padding: 16,
    gap: 8,
  },
  messageBubble: {
    padding: 10,
    borderRadius: 14,
    maxWidth: '85%',
  },
  bubbleMe: {
    backgroundColor: '#121212',
    alignSelf: 'flex-end',
    borderTopRightRadius: 0,
  },
  bubbleThem: {
    backgroundColor: '#1212120C',
    alignSelf: 'flex-start',
    borderTopLeftRadius: 0,
  },
  messageTextMe: {
    color: '#FDFCFB',
    fontSize: 11.5,
  },
  messageTextThem: {
    color: '#121212',
    fontSize: 11.5,
  },
  attachmentBar: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#12121205',
    backgroundColor: '#FAF9F5',
  },
  attachBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#12121215',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#FDFCFB',
  },
  attachBtnText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#12121280',
  },
  inputRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#1212120C',
    gap: 8,
    backgroundColor: '#FDFCFB',
  },
  chatInput: {
    flex: 1,
    height: 38,
    borderWidth: 1,
    borderColor: '#12121215',
    paddingHorizontal: 12,
    fontSize: 11.5,
  },
  sendBtn: {
    width: 38,
    height: 38,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
