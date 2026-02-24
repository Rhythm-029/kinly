import React, { useEffect, useRef } from 'react';
import {
  Modal, View, Text, StyleSheet, Animated, TouchableOpacity, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GRADIENT } from '../theme/colors';

export default function MatchPopup({ visible, profile, onClose }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 8 }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    } else {
      scaleAnim.setValue(0);
      opacityAnim.setValue(0);
    }
  }, [visible]);

  if (!profile) return null;

  return (
    <Modal transparent visible={visible} animationType="none">
      <Animated.View style={[styles.overlay, { opacity: opacityAnim }]}>
        <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradientBorder}>
            <View style={styles.inner}>
              <Text style={styles.emoji}>🎉</Text>
              <Text style={styles.title}>It's a Friend Match!</Text>
              <Image source={{ uri: profile.image }} style={styles.image} />
              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.sub}>You and {profile.name} liked each other!</Text>
              <TouchableOpacity onPress={onClose} style={styles.btn}>
                <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
                  <Text style={styles.btnText}>Start Chatting 💬</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose}>
                <Text style={styles.skip}>Maybe later</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '85%',
    borderRadius: 24,
    overflow: 'hidden',
  },
  gradientBorder: {
    padding: 3,
    borderRadius: 24,
  },
  inner: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 28,
    alignItems: 'center',
  },
  emoji: { fontSize: 36, marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '800', color: '#2D2D2D', marginBottom: 16 },
  image: { width: 90, height: 90, borderRadius: 45, marginBottom: 12 },
  name: { fontSize: 20, fontWeight: '700', color: '#2D2D2D' },
  sub: { fontSize: 14, color: '#6B6B6B', marginTop: 6, marginBottom: 20, textAlign: 'center' },
  btn: { width: '100%', borderRadius: 16, overflow: 'hidden', marginBottom: 12 },
  btnGrad: { paddingVertical: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  skip: { color: '#999', fontSize: 13 },
});