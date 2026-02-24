import React from 'react';
import {
  View, Text, StyleSheet, Image, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GRADIENT } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function ProfileCard({ card }) {
  if (!card) return null;

  return (
    <View style={styles.card}>
      <Image source={{ uri: card.image }} style={styles.cardImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.78)']}
        style={styles.overlay}
      />

      {/* Distance Pill */}
      <View style={styles.distancePill}>
        <Text style={styles.distanceText}>📍 {card.distance}</Text>
      </View>

      {/* Compatibility Badge */}
      <View style={styles.compatBadge}>
        <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.compatGrad}>
          <Text style={styles.compatText}>{card.compatibility}%</Text>
          <Text style={styles.compatLabel}>match</Text>
        </LinearGradient>
      </View>

      {/* Bottom Info */}
      <View style={styles.cardBottom}>
        <Text style={styles.cardName}>{card.name}, {card.age}</Text>
        <Text style={styles.cardBio} numberOfLines={1}>{card.bio}</Text>
        <View style={styles.cardTags}>
          {card.interests.slice(0, 3).map(tag => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: width * 0.92,
    height: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '55%',
  },
  distancePill: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  distanceText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  compatBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    borderRadius: 24,
    overflow: 'hidden',
  },
  compatGrad: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  compatText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 15,
  },
  compatLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 10,
    fontWeight: '600',
  },
  cardBottom: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
  },
  cardName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  cardBio: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 10,
  },
  cardTags: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  tagText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});