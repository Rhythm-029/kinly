import React from 'react';
import {
  View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GRADIENT } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function ProfileDetailScreen({ navigation, route }) {
  const { profile } = route.params;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Full image top */}
      <View style={styles.imageWrap}>
        <Image source={{ uri: profile.image }} style={styles.image} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.imageOverlay} />
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.imageBottom}>
          <Text style={styles.name}>{profile.name}, {profile.age}</Text>
          <Text style={styles.bio}>{profile.bio}</Text>
        </View>
      </View>

      {/* Details Card */}
      <View style={styles.detailCard}>

        {/* Compatibility */}
        <View style={styles.compatRow}>
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.compatBar}>
            <Text style={styles.compatText}>✨ {profile.compatibility}% Compatibility Match</Text>
          </LinearGradient>
        </View>

        {/* Quick Info */}
        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>📍</Text>
            <Text style={styles.infoLabel}>Distance</Text>
            <Text style={styles.infoValue}>{profile.distance}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>🎂</Text>
            <Text style={styles.infoLabel}>Age</Text>
            <Text style={styles.infoValue}>{profile.age}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>💜</Text>
            <Text style={styles.infoLabel}>Match</Text>
            <Text style={styles.infoValue}>{profile.compatibility}%</Text>
          </View>
        </View>

        {/* Interests */}
        <Text style={styles.sectionTitle}>Interests</Text>
        <View style={styles.chips}>
          {profile.interests.map(interest => (
            <View key={interest} style={styles.chipWrap}>
              <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.chip}>
                <Text style={styles.chipText}>{interest}</Text>
              </LinearGradient>
            </View>
          ))}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.skipBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.skipText}>✕  Skip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.friendWrap} onPress={() => navigation.goBack()}>
            <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.friendBtn}>
              <Text style={styles.friendText}>♡  Add Friend</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF4ED' },
  imageWrap: { width: '100%', height: 420, position: 'relative' },
  image: { width: '100%', height: '100%' },
  imageOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%' },
  backBtn: {
    position: 'absolute', top: 52, left: 20,
    backgroundColor: 'rgba(0,0,0,0.4)', width: 40, height: 40,
    borderRadius: 20, justifyContent: 'center', alignItems: 'center',
  },
  backText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  imageBottom: { position: 'absolute', bottom: 20, left: 20, right: 20 },
  name: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 4 },
  bio: { fontSize: 15, color: 'rgba(255,255,255,0.88)' },
  detailCard: {
    backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28,
    marginTop: -24, padding: 24,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, elevation: 4,
  },
  compatRow: { marginBottom: 20, borderRadius: 14, overflow: 'hidden' },
  compatBar: { paddingVertical: 13, alignItems: 'center' },
  compatText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 24 },
  infoBox: { alignItems: 'center', gap: 4 },
  infoIcon: { fontSize: 22 },
  infoLabel: { fontSize: 11, color: '#B0B0B0', fontWeight: '600', textTransform: 'uppercase' },
  infoValue: { fontSize: 15, fontWeight: '800', color: '#2D2D2D' },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#2D2D2D', marginBottom: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 28 },
  chipWrap: { borderRadius: 20, overflow: 'hidden' },
  chip: { paddingHorizontal: 14, paddingVertical: 7 },
  chipText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  actionRow: { flexDirection: 'row', gap: 12 },
  skipBtn: {
    flex: 1, paddingVertical: 15, borderRadius: 16,
    borderWidth: 1.5, borderColor: '#EAEAEA', alignItems: 'center',
  },
  skipText: { color: '#6B6B6B', fontWeight: '700', fontSize: 15 },
  friendWrap: { flex: 2, borderRadius: 16, overflow: 'hidden' },
  friendBtn: { paddingVertical: 15, alignItems: 'center' },
  friendText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});