import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
} from 'react-native';
import { Users, ChevronRight, MessageSquare, ThumbsUp, Send } from 'lucide-react-native';

const INITIAL_COMMUNITIES = [
  {
    id: 'comm-1',
    name: 'Crescent Creek Gardeners',
    category: '🌱 Gardens & Soil',
    membersCount: 84,
    description: 'A community group dedicated to organic vegetable cultivation, heirloom seed swapping, zero-waste composting, and central community garden volunteer days.',
    isJoined: true,
  },
  {
    id: 'comm-2',
    name: 'Sourdough & Fermentation Crew',
    category: '🍞 Culinary Arts',
    membersCount: 42,
    description: 'Discussing lactobacillus cultures, wild yeast starter hydration ratios, long-ferment artisan crusts.',
    isJoined: false,
  },
];

const INITIAL_POSTS = [
  {
    id: 'post-1',
    communityId: 'comm-1',
    communityName: 'Crescent Creek Gardeners',
    author: 'James Thorne',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
    title: 'Autumn Composting Masterclass & Organic Soil Prep',
    body: 'Greetings gardeners! As we approach the cooler autumn months, the soil health is paramount. I am opening my backyard timber-compost bin this Saturday.',
    likes: 18,
    comments: [
      { id: 'c-1', author: 'Chloe Chen', comment: 'I will definitely be there with two wooden crates!' },
    ],
  },
];

export default function Communities({ user, onBackToFeed }) {
  const [activeScreen, setActiveScreen] = useState('home');
  const [communities, setCommunities] = useState(INITIAL_COMMUNITIES);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [selectedCommunity, setSelectedCommunity] = useState(INITIAL_COMMUNITIES[0]);

  // Comment input
  const [commentText, setCommentText] = useState('');

  // Post composer
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');

  const handleJoinCircle = (id) => {
    setCommunities(
      communities.map((c) =>
        c.id === id ? { ...c, isJoined: true, membersCount: c.membersCount + 1 } : c
      )
    );
    alert('Joined community circle successfully.');
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    const newComment = {
      id: `c-${Date.now()}`,
      author: user.fullName || 'Alex Rivera',
      comment: commentText,
    };

    setPosts(
      posts.map((p) =>
        p.id === 'post-1' ? { ...p, comments: [...p.comments, newComment] } : p
      )
    );
    setCommentText('');
  };

  const handlePublishPost = () => {
    if (!postTitle.trim() || !postBody.trim()) return;

    const newPost = {
      id: `p-${Date.now()}`,
      communityId: selectedCommunity.id,
      communityName: selectedCommunity.name,
      author: user.fullName || 'Alex Rivera',
      avatar: user.profilePicUrl,
      title: postTitle,
      body: postBody,
      likes: 0,
      comments: [],
    };

    setPosts([newPost, ...posts]);
    setPostTitle('');
    setPostBody('');
    setActiveScreen('detail');
  };

  return (
    <View style={styles.container}>
      {/* Dev Switcher */}
      <View style={styles.devControls}>
        <View style={styles.devHeader}>
          <Text style={styles.devTitle}>Neighbor Communities</Text>
          <Text style={styles.devBadge}>9 Blueprint Screens</Text>
        </View>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.devButtonsScroll}>
          {[
            { id: 'home', label: 'Home' },
            { id: 'feed', label: 'Feed' },
            { id: 'detail', label: 'Detail' },
            { id: 'create_post', label: 'Post' },
            { id: 'comments', label: 'Talk' },
            { id: 'poll', label: 'Poll' },
            { id: 'members', label: 'People' },
            { id: 'join', label: 'Join' },
            { id: 'search', label: 'Search' },
          ].map((screen) => (
            <TouchableOpacity
              key={screen.id}
              onPress={() => setActiveScreen(screen.id)}
              style={[styles.devBtn, activeScreen === screen.id ? styles.devBtnActive : null]}
            >
              <Text style={styles.devBtnText}>{screen.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackToFeed} style={styles.backBtn}>
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>nukkd Circles</Text>
      </View>

      {/* Screen Router */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {activeScreen === 'home' && (
          <View style={styles.screen}>
            <View style={styles.promoCard}>
              <Text style={styles.promoLabel}>COMMUNITIES HUB</Text>
              <Text style={styles.promoTitle}>Crescent Creek Circles</Text>
              <Text style={styles.promoDesc}>
                Gather around shared covenants. Discover, converse, answer polls, and swap seeds alongside verified neighbors.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Circles Catalog</Text>
              {communities.map((comm) => (
                <TouchableOpacity
                  key={comm.id}
                  onPress={() => {
                    setSelectedCommunity(comm);
                    setActiveScreen(comm.isJoined ? 'detail' : 'join');
                  }}
                  style={styles.circleItem}
                >
                  <View style={styles.circleItemLeft}>
                    <Users size={16} color="#4A5D4E" />
                    <View>
                      <Text style={styles.circleName}>{comm.name}</Text>
                      <Text style={styles.circleMeta}>{comm.membersCount} members active</Text>
                    </View>
                  </View>
                  <ChevronRight size={14} color="#12121240" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {activeScreen === 'feed' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Unified Circle Feed</Text>
            {posts.map((p) => (
              <View key={p.id} style={styles.postCard}>
                <Text style={styles.postCommName}>in {p.communityName}</Text>
                <Text style={styles.postTitle}>{p.title}</Text>
                <Text style={styles.postBody}>{p.body}</Text>
                <TouchableOpacity onPress={() => setActiveScreen('comments')} style={styles.commentLink}>
                  <MessageSquare size={12} color="#12121280" />
                  <Text style={styles.commentLinkText}>Talk ({p.comments.length})</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {activeScreen === 'detail' && (
          <View style={styles.screen}>
            <Text style={styles.circleDetailTitle}>{selectedCommunity.name}</Text>
            <Text style={styles.circleDetailDesc}>{selectedCommunity.description}</Text>

            <TouchableOpacity onPress={() => setActiveScreen('create_post')} style={styles.createPostBtn}>
              <Text style={styles.createPostBtnText}>CREATE A DISCUSSION POST</Text>
            </TouchableOpacity>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Active Threads</Text>
              {posts
                .filter((p) => p.communityId === selectedCommunity.id)
                .map((p) => (
                  <TouchableOpacity
                    key={p.id}
                    onPress={() => setActiveScreen('comments')}
                    style={styles.postCard}
                  >
                    <Text style={styles.postTitle}>{p.title}</Text>
                    <Text style={styles.postBody} numberOfLines={2}>{p.body}</Text>
                  </TouchableOpacity>
                ))}
            </View>
          </View>
        )}

        {activeScreen === 'create_post' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Create Circle Post</Text>
            <TextInput
              value={postTitle}
              onChangeText={setPostTitle}
              placeholder="Title..."
              placeholderTextColor="#12121240"
              style={styles.input}
            />
            <TextInput
              value={postBody}
              onChangeText={setPostBody}
              placeholder="Start typing your discussion body..."
              placeholderTextColor="#12121240"
              multiline={true}
              style={[styles.input, styles.textarea]}
            />
            <TouchableOpacity onPress={handlePublishPost} style={styles.submitBtn}>
              <Text style={styles.submitBtnText}>PUBLISH POST</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'comments' && (
          <View style={styles.screen}>
            <Text style={styles.threadTitle}>{posts[0].title}</Text>
            <Text style={styles.threadBody}>{posts[0].body}</Text>

            <View style={styles.commentsTimeline}>
              <Text style={styles.timelineLabel}>Comments Timeline</Text>
              {posts[0].comments.map((c) => (
                <View key={c.id} style={styles.commentCard}>
                  <Text style={styles.commentAuthor}>{c.author}</Text>
                  <Text style={styles.commentText}>{c.comment}</Text>
                </View>
              ))}
            </View>

            <View style={styles.commentInputRow}>
              <TextInput
                value={commentText}
                onChangeText={setCommentText}
                placeholder="Share your comment..."
                placeholderTextColor="#12121240"
                style={styles.commentInput}
              />
              <TouchableOpacity onPress={handleAddComment} style={styles.sendCommentBtn}>
                <Send size={12} color="#FDFCFB" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeScreen === 'poll' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Active Circles Poll</Text>
            <View style={styles.pollCard}>
              <Text style={styles.pollQuestion}>
                Which crops should we focus on during the Saturday community garden planting loop?
              </Text>
              {['Winter Kale & Spinach', 'Heirloom Autumn Garlic', 'Butternut Squash Vine'].map((opt) => (
                <TouchableOpacity key={opt} onPress={() => alert('Vote casted')} style={styles.pollOpt}>
                  <Text style={styles.pollOptText}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {activeScreen === 'members' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Circles Members</Text>
            {['James Thorne (Local Expert)', 'Maria Flores (Founding Neighbor)', 'Chloe Chen (Resident)'].map((m) => (
              <View key={m} style={styles.memberCard}>
                <Text style={styles.memberName}>{m}</Text>
              </View>
            ))}
          </View>
        )}

        {activeScreen === 'join' && (
          <View style={[styles.screen, styles.centerScreen]}>
            <Text style={styles.circleDetailTitle}>{selectedCommunity.name}</Text>
            <Text style={styles.circleDetailDesc}>{selectedCommunity.description}</Text>
            <TouchableOpacity onPress={() => handleJoinCircle(selectedCommunity.id)} style={styles.submitBtn}>
              <Text style={styles.submitBtnText}>SIGN CIRCLE COVENANT & JOIN</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === 'search' && (
          <View style={styles.screen}>
            <TextInput
              placeholder="Search active circles..."
              placeholderTextColor="#12121240"
              style={styles.input}
            />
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
    paddingBottom: 32,
  },
  screen: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  centerScreen: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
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
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  circleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  circleItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  circleName: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  circleMeta: {
    fontSize: 8.5,
    color: '#12121250',
    marginTop: 2.5,
  },
  postCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 14,
    backgroundColor: '#FDFCFB',
    marginBottom: 12,
  },
  postCommName: {
    fontSize: 8,
    color: '#4A5D4E',
    fontWeight: 'bold',
  },
  postTitle: {
    fontSize: 12.5,
    fontWeight: 'bold',
    marginTop: 4,
  },
  postBody: {
    fontSize: 10.5,
    color: '#121212CC',
    lineHeight: 14,
    marginTop: 6,
  },
  commentLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  commentLinkText: {
    fontSize: 9.5,
    color: '#12121280',
    fontWeight: 'bold',
  },
  circleDetailTitle: {
    fontSize: 15,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
  },
  circleDetailDesc: {
    fontSize: 10.5,
    color: '#12121290',
    lineHeight: 15,
    marginVertical: 12,
  },
  createPostBtn: {
    height: 48,
    borderWidth: 1,
    borderColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  createPostBtnText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#121212',
    letterSpacing: 1,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#12121220',
    paddingVertical: 6,
    fontSize: 12,
    color: '#121212',
    marginBottom: 14,
  },
  textarea: {
    borderWidth: 1,
    borderColor: '#12121215',
    height: 80,
    padding: 8,
    textAlignVertical: 'top',
  },
  submitBtn: {
    height: 48,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    width: '100%',
  },
  submitBtnText: {
    color: '#FDFCFB',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  threadTitle: {
    fontSize: 13.5,
    fontWeight: 'bold',
  },
  threadBody: {
    fontSize: 11,
    color: '#121212B0',
    lineHeight: 15,
    marginTop: 6,
  },
  commentsTimeline: {
    marginTop: 20,
  },
  timelineLabel: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  commentCard: {
    backgroundColor: '#12121203',
    padding: 10,
    borderWidth: 1,
    borderColor: '#1212120C',
    marginBottom: 8,
  },
  commentAuthor: {
    fontSize: 9.5,
    fontWeight: 'bold',
  },
  commentText: {
    fontSize: 10,
    color: '#121212CC',
    marginTop: 2,
  },
  commentInputRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  commentInput: {
    flex: 1,
    height: 38,
    borderWidth: 1,
    borderColor: '#12121215',
    paddingHorizontal: 12,
    fontSize: 11,
  },
  sendCommentBtn: {
    width: 38,
    height: 38,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pollCard: {
    borderWidth: 1,
    borderColor: '#12121215',
    padding: 14,
    backgroundColor: '#FAF9F5',
  },
  pollQuestion: {
    fontSize: 11.5,
    fontWeight: 'bold',
    lineHeight: 15,
  },
  pollOpt: {
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#12121215',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: '#FDFCFB',
  },
  pollOptText: {
    fontSize: 10,
  },
  memberCard: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  memberName: {
    fontSize: 11,
  },
});
