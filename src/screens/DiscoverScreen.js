import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity, Dimensions,
} from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { LinearGradient } from 'expo-linear-gradient';
import { demoProfiles } from '../data/demoData';
import { GRADIENT } from '../theme/colors';
import MatchPopup from '../components/MatchPopup';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = height * 0.56;

export default function DiscoverScreen({ navigation }) {
  const [matchProfile, setMatchProfile] = useState(null);
  const [matchVisible, setMatchVisible] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const swiperRef = useRef(null);

  const onSwipedRight = (index) => {
    const profile = demoProfiles[index];
    if (profile.triggerMatch) {
      setMatchProfile(profile);
      setMatchVisible(true);
    }
  };

  const onSwiped = (index) => {
    setCardIndex(index + 1);
  };

  const renderCard = (card) => {
    if (!card) return null;
    return (
      <TouchableOpacity
        activeOpacity={0.97}
        onPress={() => navigation.navigate('ProfileDetail', { profile: card })}
        style={styles.card}
      >
        <Image source={{ uri: card.image }} style={styles.cardImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.82)']}
          style={styles.cardOverlay}
        />

        <View style={styles.distancePill}>
          <Text style={styles.distanceText}>📍 {card.distance}</Text>
        </View>

        <View style={styles.compatBadge}>
          <LinearGradient colors={GRADIENT} style={styles.compatGrad}>
            <Text style={styles.compatText}>{card.compatibility}%</Text>
            <Text style={styles.compatLabel}>match</Text>
          </LinearGradient>
        </View>

        <View style={styles.tapHint}>
          <Text style={styles.tapHintText}>Tap to view profile</Text>
        </View>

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
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient colors={['#FFF4ED', '#F5DEEF', '#EDD6FA']} style={styles.container}>
      {/* BIG Gradient Rectangle at Top */}
      <LinearGradient
        colors={['#FFF4ED', '#F5DEEF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.topGradient}
      />

      {/* Header - MOVED DOWN MORE */}
      <View style={styles.topBar}>
        <Text style={styles.logo}>Kinly</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Swiper Container - NO BOTTOM PADDING */}
      <View style={styles.swiperContainer}>
        {cardIndex < demoProfiles.length ? (
          <Swiper
            ref={swiperRef}
            cards={demoProfiles}
            renderCard={renderCard}
            onSwipedRight={onSwipedRight}
            onSwiped={onSwiped}
            cardIndex={0}
            backgroundColor="transparent"
            stackSize={3}
            stackSeparation={12}
            animateOverlayLabelsOpacity
            cardVerticalMargin={0}
            cardHorizontalMargin={16}
            overlayLabels={{
              left: {
                title: 'SKIP',
                style: {
                  label: {
                    backgroundColor: 'rgba(255,100,100,0.85)',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: '800',
                    padding: 10,
                    borderRadius: 12,
                  },
                  wrapper: {
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    justifyContent: 'flex-start',
                    marginTop: 30,
                    marginLeft: -30,
                  },
                },
              },
              right: {
                title: 'FRIEND ♡',
                style: {
                  label: {
                    backgroundColor: 'rgba(80,200,120,0.85)',
                    color: '#fff',
                    fontSize: 22,
                    fontWeight: '800',
                    padding: 10,
                    borderRadius: 12,
                  },
                  wrapper: {
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    marginTop: 30,
                    marginLeft: 30,
                  },
                },
              },
            }}
            disableBottomSwipe
            disableTopSwipe
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🌟</Text>
            <Text style={styles.emptyTitle}>You've seen everyone!</Text>
            <Text style={styles.emptySub}>Check back later for new people nearby</Text>
          </View>
        )}
      </View>

      {/* Action Buttons - RIGHT BELOW CARD */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionBtnSkip} onPress={() => swiperRef.current?.swipeLeft()}>
          <Text style={{ fontSize: 26, color: '#FF6B6B' }}>✕</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => swiperRef.current?.swipeRight()} style={styles.actionBtnLike}>
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.likeGrad}>
            <Text style={{ fontSize: 28, color: '#fff' }}>♡</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <MatchPopup
        visible={matchVisible}
        profile={matchProfile}
        onClose={() => {
          setMatchVisible(false);
          navigation.navigate('Matches');
        }}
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
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 14,
    paddingHorizontal: 20,
  },
  logo: {
    fontSize: 26,
    fontWeight: '600',
    color: '#2D2D2D',
    letterSpacing: 1,
    fontStyle: 'italic',
  },
  profileIcon: {
    fontSize: 24,
  },
  swiperContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    paddingBottom: 2,
  },
  card: {
    width: width * 0.92,
    height: CARD_HEIGHT,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  cardImage: { width: '100%', height: '100%', position: 'absolute' },
  cardOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%' },
  distancePill: {
    position: 'absolute', top: 16, left: 16,
    backgroundColor: 'rgba(0,0,0,0.45)', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20,
  },
  distanceText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  compatBadge: { position: 'absolute', top: 16, right: 16, borderRadius: 24, overflow: 'hidden' },
  compatGrad: { paddingHorizontal: 12, paddingVertical: 8, alignItems: 'center' },
  compatText: { color: '#fff', fontWeight: '900', fontSize: 15 },
  compatLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 10, fontWeight: '600' },
  tapHint: {
    position: 'absolute', top: '45%', alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20,
  },
  tapHintText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  cardBottom: { position: 'absolute', bottom: 22, left: 20, right: 20 },
  cardName: { fontSize: 26, fontWeight: '800', color: '#fff', marginBottom: 4 },
  cardBio: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginBottom: 10 },
  cardTags: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  tag: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  tagText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  actionRow: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 28,
    paddingVertical: 0,
    paddingTop: 3,
    paddingBottom: 16,
  },
  actionBtnSkip: {
    width: 62, height: 62, borderRadius: 31,
    backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 4,
    borderWidth: 1.5, borderColor: '#EAEAEA',
  },
  actionBtnLike: { width: 72, height: 72, borderRadius: 36, overflow: 'hidden', elevation: 6 },
  likeGrad: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: '#2D2D2D', marginBottom: 8 },
  emptySub: { fontSize: 14, color: '#6B6B6B', textAlign: 'center' },
});