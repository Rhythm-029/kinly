import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, StyleSheet, ScrollView,
  TouchableOpacity, Animated, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, GRADIENT } from '../theme/colors';
import { saveProfile } from '../utils/storage';

const INTERESTS = ['Reading', 'Coffee', 'Gym', 'Gaming', 'Travel', 'Music', 'Art', 'Coding', 'Dancing', 'Cooking', 'Yoga', 'Movies', 'Hiking', 'Photography', 'Anime'];

export default function ProfileSetupScreen({ navigation, route }) {
  const initialName = route.params?.name || '';
  const [name] = useState(initialName);
  const [age, setAge] = useState('');
  const [bio, setBio] = useState('');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [area, setArea] = useState('');
  const [distance, setDistance] = useState(15);
  const chipScales = useRef(INTERESTS.map(() => new Animated.Value(1))).current;

  const toggleInterest = (interest, idx) => {
    Animated.sequence([
      Animated.spring(chipScales[idx], { toValue: 1.18, useNativeDriver: true, tension: 200 }),
      Animated.spring(chipScales[idx], { toValue: 1, useNativeDriver: true }),
    ]).start();
    setSelectedInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleSave = async () => {
    if (!age || !bio || selectedInterests.length === 0 || !area) {
      Alert.alert('Please fill all fields');
      return;
    }
    const profile = { name, age, bio, interests: selectedInterests, area, distance };
    await saveProfile(profile);
    navigation.replace('MainTabs');
  };

  const isValid = age && bio && selectedInterests.length > 0 && area;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.header}>
        <Text style={styles.headerTitle}>Set Up Profile</Text>
        <Text style={styles.headerSub}>Let's find your kind ♡</Text>
      </LinearGradient>

      <View style={styles.form}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>📷</Text>
          <Text style={styles.avatarLabel}>Add Photo</Text>
        </View>

        <Label>Your Name</Label>
        <View style={styles.staticInput}><Text style={styles.staticText}>{name}</Text></View>

        <Label>Age</Label>
        <TextInput style={styles.input} placeholder="e.g. 21" keyboardType="numeric" value={age} onChangeText={setAge} placeholderTextColor="#B0B0B0" />

        <Label>Bio</Label>
        <TextInput style={[styles.input, { height: 80 }]} placeholder="Tell people a bit about you..." multiline value={bio} onChangeText={setBio} placeholderTextColor="#B0B0B0" />

        <Label>Interests</Label>
        <View style={styles.chips}>
          {INTERESTS.map((interest, idx) => {
            const selected = selectedInterests.includes(interest);
            return (
              <Animated.View key={interest} style={{ transform: [{ scale: chipScales[idx] }] }}>
                <TouchableOpacity
                  onPress={() => toggleInterest(interest, idx)}
                  style={[styles.chip, selected && styles.chipSelected]}
                  activeOpacity={0.8}
                >
                  {selected ? (
                    <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.chipGrad}>
                      <Text style={styles.chipTextSelected}>{interest}</Text>
                    </LinearGradient>
                  ) : (
                    <Text style={styles.chipText}>{interest}</Text>
                  )}
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>

        <Label>Area / City</Label>
        <TextInput style={styles.input} placeholder="e.g. Koramangala, Bangalore" value={area} onChangeText={setArea} placeholderTextColor="#B0B0B0" />

        <Label>Discovery Distance: {distance} km</Label>
        <View style={styles.sliderWrap}>
          {[5, 10, 15, 20, 30, 50].map(d => (
            <TouchableOpacity key={d} onPress={() => setDistance(d)} style={[styles.distBtn, distance === d && styles.distBtnActive]}>
              <Text style={[styles.distText, distance === d && styles.distTextActive]}>{d}km</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={handleSave}
          disabled={!isValid}
          activeOpacity={0.85}
          style={[styles.saveWrap, !isValid && { opacity: 0.5 }]}
        >
          <LinearGradient colors={GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save & Continue ✨</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function Label({ children }) {
  return <Text style={{ fontSize: 13, fontWeight: '700', color: '#6B6B6B', marginBottom: 6, marginTop: 16, textTransform: 'uppercase', letterSpacing: 0.8 }}>{children}</Text>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF4ED' },
  content: { paddingBottom: 48 },
  header: { paddingTop: 60, paddingBottom: 28, paddingHorizontal: 24 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#fff' },
  headerSub: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  form: { padding: 24 },
  avatarCircle: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: '#F0E6FA', alignSelf: 'center',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 8, borderWidth: 2, borderColor: '#E26BC6',
    borderStyle: 'dashed',
  },
  avatarText: { fontSize: 28 },
  avatarLabel: { fontSize: 11, color: '#B084F5', fontWeight: '600' },
  staticInput: {
    backgroundColor: '#F5F5F5', borderRadius: 14, paddingVertical: 13,
    paddingHorizontal: 16, borderWidth: 1, borderColor: '#EAEAEA',
  },
  staticText: { fontSize: 16, color: '#2D2D2D' },
  input: {
    backgroundColor: '#fff', borderRadius: 14, paddingVertical: 13,
    paddingHorizontal: 16, fontSize: 15, color: '#2D2D2D',
    borderWidth: 1, borderColor: '#EAEAEA', elevation: 1,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderRadius: 20, borderWidth: 1.5, borderColor: '#EAEAEA',
    backgroundColor: '#fff', overflow: 'hidden',
  },
  chipSelected: { borderColor: 'transparent' },
  chipGrad: { paddingHorizontal: 14, paddingVertical: 7 },
  chipText: { paddingHorizontal: 14, paddingVertical: 7, color: '#6B6B6B', fontSize: 13, fontWeight: '600' },
  chipTextSelected: { color: '#fff', fontSize: 13, fontWeight: '700' },
  sliderWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  distBtn: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    borderWidth: 1.5, borderColor: '#EAEAEA', backgroundColor: '#fff',
  },
  distBtnActive: { borderColor: '#E26BC6', backgroundColor: '#FAE8F8' },
  distText: { fontSize: 13, color: '#6B6B6B', fontWeight: '600' },
  distTextActive: { color: '#E26BC6' },
  saveWrap: { marginTop: 28, borderRadius: 16, overflow: 'hidden' },
  saveBtn: { paddingVertical: 16, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
});