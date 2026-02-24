import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GRADIENT } from '../theme/colors';

const freeFeatures = [
  '5 swipes per day',
  'Basic visibility',
  'Limited community browsing',
  'Standard matching',
];

const premiumFeatures = [
  '✨ Unlimited swipes daily',
  '👑 Verified badge on profile',
  '🔥 Priority visibility in discover',
  '💫 Profile highlight effect',
  '🏘 Exclusive community access',
  '🎯 Advanced interest filters',
  '👀 See who viewed your profile',
  '💜 Undo last swipe',
];

export default function PremiumScreen() {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(shimmerAnim, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const shimmerOpacity = shimmerAnim.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] });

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
        <Text style={styles.headerTitle}>Premium 👑</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: shimmerOpacity }}>
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroBanner}>
            <Text style={styles.heroEmoji}>👑</Text>
            <Text style={styles.heroTitle}>Go Premium</Text>
            <Text style={styles.heroSub}>Unlock the full Kinly experience and find your kind faster</Text>
          </LinearGradient>
        </Animated.View>

        <View style={styles.plansRow}>
          <View style={[styles.planCard, styles.planFree]}>
            <Text style={styles.planTitle}>Free</Text>
            <Text style={styles.planPrice}>₹0/mo</Text>
            {freeFeatures.map(f => (
              <View key={f} style={styles.featureRow}>
                <Text style={styles.featureIcon}>○</Text>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>

          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={[styles.planCard, styles.planPremium]}>
            <View style={styles.popularBadge}><Text style={styles.popularText}>POPULAR</Text></View>
            <Text style={[styles.planTitle, { color: '#fff' }]}>Premium</Text>
            <Text style={[styles.planPrice, { color: '#fff' }]}>₹199/mo</Text>
            {premiumFeatures.map(f => (
              <View key={f} style={styles.featureRow}>
                <Text style={[styles.featureIcon, { color: '#fff' }]}>✓</Text>
                <Text style={[styles.featureText, { color: 'rgba(255,255,255,0.9)' }]}>{f}</Text>
              </View>
            ))}
          </LinearGradient>
        </View>

        <TouchableOpacity activeOpacity={0.9} style={styles.upgradeWrap}>
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.upgradeBtn}>
            <Text style={styles.upgradeBtnText}>👑 Upgrade Now — ₹199/mo</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>Cancel anytime. No hidden charges.</Text>

        <View style={styles.perksSection}>
          <Text style={styles.perksTitle}>Why Premium members love Kinly</Text>
          {[
            { emoji: '⚡', title: '3x More Matches', sub: 'Premium users match 3x faster on average' },
            { emoji: '🎯', title: 'Better Compatibility', sub: 'Advanced filters for truly aligned friendships' },
            { emoji: '💎', title: 'Stand Out', sub: 'Priority placement in everyone\'s Discover feed' },
          ].map(perk => (
            <View key={perk.title} style={styles.perkCard}>
              <Text style={styles.perkEmoji}>{perk.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.perkTitle}>{perk.title}</Text>
                <Text style={styles.perkSub}>{perk.sub}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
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
  content: { paddingBottom: 48 },
  heroBanner: {
    paddingTop: 40, paddingBottom: 36, paddingHorizontal: 28,
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 12,
    borderRadius: 16,
    marginBottom: 24,
  },
  heroEmoji: { fontSize: 48, marginBottom: 10 },
  heroTitle: { fontSize: 30, fontWeight: '900', color: '#fff', marginBottom: 8 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 21 },
  plansRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 12, marginTop: 12 },
  planCard: {
    flex: 1, borderRadius: 20, padding: 18,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, elevation: 4,
  },
  planFree: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#EAEAEA' },
  planPremium: { position: 'relative', overflow: 'hidden' },
  popularBadge: {
    position: 'absolute', top: 12, right: 12,
    backgroundColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
  },
  popularText: { color: '#fff', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  planTitle: { fontSize: 16, fontWeight: '800', color: '#2D2D2D', marginBottom: 4 },
  planPrice: { fontSize: 20, fontWeight: '900', color: '#2D2D2D', marginBottom: 14 },
  featureRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8, gap: 8 },
  featureIcon: { fontSize: 13, color: '#B084F5', marginTop: 1 },
  featureText: { fontSize: 12, color: '#6B6B6B', flex: 1, lineHeight: 18 },
  upgradeWrap: { marginHorizontal: 20, marginTop: 24, borderRadius: 18, overflow: 'hidden' },
  upgradeBtn: { paddingVertical: 18, alignItems: 'center' },
  upgradeBtnText: { color: '#fff', fontSize: 17, fontWeight: '800', letterSpacing: 0.5 },
  disclaimer: { textAlign: 'center', fontSize: 12, color: '#B0B0B0', marginTop: 10 },
  perksSection: { marginTop: 28, paddingHorizontal: 20 },
  perksTitle: { fontSize: 16, fontWeight: '800', color: '#2D2D2D', marginBottom: 14 },
  perkCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  perkEmoji: { fontSize: 28 },
  perkTitle: { fontSize: 15, fontWeight: '700', color: '#2D2D2D' },
  perkSub: { fontSize: 12, color: '#6B6B6B', marginTop: 2 },
});