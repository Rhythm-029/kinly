import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { demoMatches, likedYouProfiles } from '../data/demoData';
import { GRADIENT } from '../theme/colors';

function MatchCard({ item, navigation, index }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1, duration: 400, delay: index * 100, useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={{ opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
      <TouchableOpacity
        style={styles.matchCard}
        activeOpacity={0.9}
        onPress={() => navigation.navigate('Chat', { match: item })}
      >
        <Image source={{ uri: item.image }} style={styles.avatar} />
        <View style={styles.info}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={styles.name}>{item.name}</Text>
            <View style={styles.compatPill}>
              <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.compatGrad}>
                <Text style={styles.compatText}>{item.compatibility}%</Text>
              </LinearGradient>
            </View>
          </View>
          <Text style={styles.lastMsg} numberOfLines={1}>{item.lastMessage}</Text>
          {item.delivered && <Text style={styles.delivered}>Delivered ✓</Text>}
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function MatchesScreen({ navigation }) {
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
        <Text style={styles.headerTitle}>Matches 💬</Text>
      </View>

      <FlatList
        data={demoMatches}
        keyExtractor={i => i.id}
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <Text style={styles.sectionLabel}>New Matches</Text>
          </>
        }
        renderItem={({ item, index }) => <MatchCard item={item} navigation={navigation} index={index} />}
        ListFooterComponent={
          <View style={{ marginTop: 24 }}>
            <Text style={styles.sectionLabel}>Liked You 👀</Text>
            {likedYouProfiles.map((p) => (
              <TouchableOpacity key={p.id} style={[styles.matchCard, { opacity: 0.7 }]} activeOpacity={0.9}>
                <View style={styles.blurredAvatar}>
                  <Text style={{ fontSize: 28 }}>🔒</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.name}>{p.name}</Text>
                  <Text style={{ color: '#B084F5', fontSize: 13, fontWeight: '600' }}>{p.compatibility}% match · Upgrade to see</Text>
                </View>
                <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.unlockBtn}>
                  <Text style={styles.unlockText}>👑 Unlock</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        }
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
  sectionLabel: { fontSize: 13, fontWeight: '800', color: '#B084F5', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  matchCard: {
    backgroundColor: '#fff', borderRadius: 18, padding: 14,
    flexDirection: 'row', alignItems: 'center', marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 10, elevation: 3,
  },
  avatar: { width: 58, height: 58, borderRadius: 29, marginRight: 14 },
  blurredAvatar: {
    width: 58, height: 58, borderRadius: 29, backgroundColor: '#F0E6FA',
    justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '700', color: '#2D2D2D' },
  compatPill: { borderRadius: 10, overflow: 'hidden' },
  compatGrad: { paddingHorizontal: 8, paddingVertical: 3 },
  compatText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  lastMsg: { fontSize: 13, color: '#6B6B6B', marginTop: 3 },
  delivered: { fontSize: 11, color: '#B0B0B0', marginTop: 2 },
  arrow: { fontSize: 22, color: '#CCCCCC', marginLeft: 8 },
  unlockBtn: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: 12 },
  unlockText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});