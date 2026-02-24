import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { getProfile } from '../utils/storage';
import { GRADIENT } from '../theme/colors';

export default function ProfileScreen({ navigation }) {
  const [profile, setProfile] = useState(null);

  useFocusEffect(
    useCallback(() => {
      getProfile().then(p => {
        if (p) setProfile(p);
        else setProfile({ name: 'You', age: '', bio: 'No bio yet', interests: [], area: '' });
      });
    }, [])
  );

  if (!profile) return (
    <LinearGradient colors={['#FFF4ED', '#F5DEEF', '#EDD6FA']} style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: '#B0B0B0' }}>Loading...</Text>
    </LinearGradient>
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
      <View style={styles.headerTop}>
        <Text style={styles.headerTopTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerBg}>
          <View style={styles.avatarCircle}>
            <Text style={{ fontSize: 40 }}>👤</Text>
          </View>
          <Text style={styles.name}>{profile.name}{profile.age ? `, ${profile.age}` : ''}</Text>
          <Text style={styles.area}>📍 {profile.area || 'No area set'}</Text>
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumText}>Free Account</Text>
          </View>
        </LinearGradient>

        <View style={styles.statsRow}>
          {[
            { label: 'Matches', value: '2' },
            { label: 'Swipes', value: '4' },
            { label: 'Communities', value: '1' },
          ].map(stat => (
            <View key={stat.label} style={styles.statBox}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.bio}>{profile.bio}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <View style={styles.chips}>
            {(profile.interests || []).map(interest => (
              <View key={interest} style={styles.chip}>
                <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.chipGrad}>
                  <Text style={styles.chipText}>{interest}</Text>
                </LinearGradient>
              </View>
            ))}
            {profile.interests?.length === 0 && <Text style={styles.emptyText}>No interests added yet</Text>}
          </View>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('ProfileSetup', { name: profile.name })}
          style={styles.editWrap}
        >
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.editBtn}>
            <Text style={styles.editText}>✏️ Edit Profile</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.replace('Login')}
          style={styles.logoutBtn}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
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
  headerTop: {
    paddingTop: 16,
    paddingBottom: 14,
    paddingHorizontal: 24,
  },
  headerTopTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#2D2D2D',
  },
  content: { paddingBottom: 48 },
  headerBg: { paddingTop: 40, paddingBottom: 32, alignItems: 'center', marginHorizontal: 20, borderRadius: 16, marginVertical: 12 },
  avatarCircle: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center',
    marginBottom: 12, borderWidth: 3, borderColor: '#fff',
  },
  name: { fontSize: 24, fontWeight: '900', color: '#fff', marginBottom: 4 },
  area: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginBottom: 12 },
  premiumBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 14, paddingVertical: 5, borderRadius: 16,
  },
  premiumText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  statsRow: { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 20, marginTop: -20, borderRadius: 18, padding: 16, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 },
  statBox: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '900', color: '#2D2D2D' },
  statLabel: { fontSize: 12, color: '#6B6B6B', marginTop: 2 },
  section: { marginHorizontal: 20, marginTop: 24 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#2D2D2D', marginBottom: 10 },
  bio: { fontSize: 15, color: '#6B6B6B', lineHeight: 22 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderRadius: 20, overflow: 'hidden' },
  chipGrad: { paddingHorizontal: 14, paddingVertical: 7 },
  chipText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  emptyText: { color: '#B0B0B0', fontSize: 14 },
  editWrap: { marginHorizontal: 20, marginTop: 28, borderRadius: 16, overflow: 'hidden' },
  editBtn: { paddingVertical: 15, alignItems: 'center' },
  editText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  logoutBtn: { marginHorizontal: 20, marginTop: 12, paddingVertical: 15, alignItems: 'center', borderRadius: 16, borderWidth: 1.5, borderColor: '#EAEAEA' },
  logoutText: { color: '#6B6B6B', fontWeight: '600', fontSize: 15 },
});