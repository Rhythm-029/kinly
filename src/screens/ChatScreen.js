import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  FlatList, Animated, KeyboardAvoidingView, Platform, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GRADIENT } from '../theme/colors';

const autoReplies = [
  "Haha that's so true! 😄",
  "We should totally hang out sometime!",
  "Tell me more about yourself 😊",
  "Same! I feel like we have so much in common",
  "That sounds amazing, I'd love that ✨",
];

export default function ChatScreen({ navigation, route }) {
  const match = route.params?.match || { name: 'Friend', image: 'https://randomuser.me/api/portraits/women/44.jpg', id: 'default' };
  const [messages, setMessages] = useState([
    { id: '0', text: match.lastMessage || 'Hey! 👋', sender: 'other', delivered: true },
  ]);
  const [input, setInput] = useState('');
  const flatListRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg = { id: Date.now().toString(), text: input.trim(), sender: 'me', delivered: false };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, delivered: true } : m));
    }, 800);
    setTimeout(() => {
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      setMessages(prev => [...prev, { id: Date.now().toString() + 'r', text: reply, sender: 'other', delivered: true }]);
    }, 1600);
  };

  const renderMessage = ({ item }) => {
    const isMe = item.sender === 'me';
    return (
      <Animated.View style={{ opacity: fadeAnim, alignItems: isMe ? 'flex-end' : 'flex-start', marginBottom: 10 }}>
        {isMe ? (
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.bubble, styles.bubbleMe]}>
            <Text style={styles.bubbleTextMe}>{item.text}</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.bubble, styles.bubbleOther]}>
            <Text style={styles.bubbleTextOther}>{item.text}</Text>
          </View>
        )}
        {isMe && item.delivered && <Text style={styles.delivered}>Delivered ✓</Text>}
      </Animated.View>
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <LinearGradient colors={['#FFF4ED', '#FAD4E8']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Image source={{ uri: match.image }} style={styles.avatar} />
        <View>
          <Text style={styles.headerName}>{match.name}</Text>
          <Text style={styles.headerSub}>Friend Match ✨</Text>
        </View>
      </LinearGradient>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.messageList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        renderItem={renderMessage}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Say something nice..."
          placeholderTextColor="#B0B0B0"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendWrap}>
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.sendBtn}>
            <Text style={styles.sendIcon}>➤</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF4ED' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingTop: 52, paddingBottom: 16, paddingHorizontal: 16, gap: 12,
  },
  backBtn: { padding: 6 },
  backText: { fontSize: 24, color: '#2D2D2D' },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  headerName: { fontSize: 17, fontWeight: '800', color: '#2D2D2D' },
  headerSub: { fontSize: 12, color: '#B084F5', fontWeight: '600' },
  messageList: { padding: 20, paddingBottom: 8 },
  bubble: { maxWidth: '75%', paddingHorizontal: 16, paddingVertical: 11, borderRadius: 20 },
  bubbleMe: { borderBottomRightRadius: 4 },
  bubbleOther: { backgroundColor: '#F0E6FA', borderBottomLeftRadius: 4 },
  bubbleTextMe: { color: '#fff', fontSize: 15 },
  bubbleTextOther: { color: '#2D2D2D', fontSize: 15 },
  delivered: { fontSize: 10, color: '#B0B0B0', marginTop: 3, marginRight: 4 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#EAEAEA', gap: 10,
  },
  input: {
    flex: 1, backgroundColor: '#FAF7F5', borderRadius: 24,
    paddingHorizontal: 18, paddingVertical: 12, fontSize: 15, color: '#2D2D2D',
    borderWidth: 1, borderColor: '#EAEAEA',
  },
  sendWrap: { borderRadius: 24, overflow: 'hidden' },
  sendBtn: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
  sendIcon: { color: '#fff', fontSize: 18 },
});