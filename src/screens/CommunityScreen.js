import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { roommateData, activitiesData } from '../data/demoData';
import { GRADIENT } from '../theme/colors';

export default function CommunityScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Roommate');
  const underlineAnim = useRef(new Animated.Value(0)).current;

  const switchTab = (tab) => {
    setActiveTab(tab);
    Animated.spring(underlineAnim, {
      toValue: tab === 'Roommate' ? 0 : 1,
      useNativeDriver: false, tension: 80, friction: 12,
    }).start();
  };

  const underlineLeft = underlineAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '50%'] });

  const renderRoommate = ({ item }) => (
    <View style={styles.card}>
      <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.cardStrip} />
      <View style={styles.cardBody}>
        <View style={styles.cardTop}>
          <Image source={{ uri: item.image }} style={styles.avatar} />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.cardName}>{item.name}</Text>
            <Text style={styles.cardMeta}>📍 {item.area}</Text>
            <Text style={styles.cardMeta}>💰 {item.budget}</Text>
            <Text style={styles.cardMeta}>📅 Move-in: {item.moveIn}</Text>
          </View>
        </View>
        <View style={styles.tags}>
          {item.lifestyle.map(tag => <View key={tag} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>)}
        </View>
        <Text style={styles.desc}>{item.description}</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Chat', {
            match: { id: item.id, name: item.name, image: item.image, lastMessage: 'Hey! Saw your roommate listing 👋' }
          })}
          style={styles.connectWrap}
        >
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.connectBtn}>
            <Text style={styles.connectText}>Connect 💬</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderActivity = ({ item }) => (
    <View style={styles.card}>
      <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.cardStrip} />
      <View style={styles.cardBody}>
        <View style={styles.cardTop}>
          <View style={styles.emojiCircle}>
            <Text style={styles.emoji}>{item.emoji}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.cardName}>{item.title}</Text>
            <Text style={styles.cardMeta}>📍 {item.area}</Text>
            <Text style={styles.cardMeta}>🕐 {item.time}</Text>
            <Text style={[styles.cardMeta, { color: '#E26BC6', fontWeight: '700' }]}>🔥 {item.spots}</Text>
          </View>
        </View>
        <View style={styles.tags}>
          {item.tags.map(tag => <View key={tag} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>)}
        </View>
        <Text style={styles.desc}>{item.description}</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Chat', {
            match: { id: item.id, name: item.host, image: 'https://randomuser.me/api/portraits/men/11.jpg', lastMessage: `Hey! Interested in joining ${item.title}?` }
          })}
          style={styles.connectWrap}
        >
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.connectBtn}>
            <Text style={styles.connectText}>Join Activity 🎯</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient colors={['#FFF4ED', '#F5DEEF', '#EDD6FA']} style={styles.container}>
      {/* Top Gradient Rectangle */}
      <LinearGradient
        colors={['#FFF4ED', '#F5DEEF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.topGradient}
      />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Community 🏘</Text>
      </View>

      <View style={styles.toggleWrap}>
        <Animated.View style={[styles.underline, { left: underlineLeft }]} />
        {['Roommate', 'Activities'].map(tab => (
          <TouchableOpacity key={tab} style={styles.tabBtn} onPress={() => switchTab(tab)}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        key={activeTab}
        data={activeTab === 'Roommate' ? roommateData : activitiesData}
        keyExtractor={i => i.id}
        contentContainerStyle={{ padding: 20, gap: 16 }}
        renderItem={activeTab === 'Roommate' ? renderRoommate : renderActivity}
        showsVerticalScrollIndicator={false}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topGradient: {
    height: 28,
    width: '100%',
  },
  header: { 
    paddingTop: 16, 
    paddingBottom: 14, 
    paddingHorizontal: 24 
  },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#2D2D2D' },
  toggleWrap: {
    flexDirection: 'row', backgroundColor: '#fff',
    marginHorizontal: 20, marginVertical: 12, borderRadius: 14,
    overflow: 'hidden', borderWidth: 1, borderColor: '#EAEAEA',
    position: 'relative',
  },
  underline: {
    position: 'absolute', bottom: 0, width: '50%', height: 3,
    backgroundColor: '#E26BC6', borderRadius: 2, zIndex: 10,
  },
  tabBtn: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#6B6B6B' },
  tabTextActive: { color: '#E26BC6', fontWeight: '800' },
  card: {
    backgroundColor: '#fff', borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 12, elevation: 4,
  },
  cardStrip: { height: 5 },
  cardBody: { padding: 16 },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { width: 60, height: 60, borderRadius: 30 },
  emojiCircle: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: '#F0E6FA',
    justifyContent: 'center', alignItems: 'center',
  },
  emoji: { fontSize: 28 },
  cardName: { fontSize: 17, fontWeight: '800', color: '#2D2D2D', marginBottom: 3 },
  cardMeta: { fontSize: 13, color: '#6B6B6B', marginBottom: 2 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  tag: { backgroundColor: '#F0E6FA', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  tagText: { color: '#B084F5', fontSize: 12, fontWeight: '600' },
  desc: { fontSize: 13, color: '#6B6B6B', marginBottom: 14, lineHeight: 19 },
  connectWrap: { borderRadius: 14, overflow: 'hidden' },
  connectBtn: { paddingVertical: 13, alignItems: 'center' },
  connectText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});