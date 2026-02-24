import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Animated,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GRADIENT } from '../theme/colors';

export default function LoginScreen({ navigation }) {
  const [name, setName] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={['#FFF4ED', '#FAD4E8', '#EDD6FA']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.kav}
      >
        <View style={styles.inner}>

          {/* Logo */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
              alignItems: 'center',
            }}
          >
            <Image
              source={require('../../assets/logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
            
            {/* Kinly Text - Just White, Handwriting Style, No Box */}
            <Text style={styles.appName}>Kinly</Text>
            
            <Text style={styles.tagline}>Find your kind ♡</Text>
          </Animated.View>

          {/* Input Section */}
          <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
            <TextInput
              style={styles.input}
              placeholder="What's your name?"
              placeholderTextColor="#B0B0B0"
              value={name}
              onChangeText={setName}
            />
            <TouchableOpacity
              disabled={!name.trim()}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('ProfileSetup', { name })}
              style={[styles.btnWrap, !name.trim() && { opacity: 0.5 }]}
            >
              <LinearGradient
                colors={GRADIENT}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.btn}
              >
                <Text style={styles.btnText}>Continue →</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  kav: {
    flex: 1,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    gap: 24,
  },
  logoImage: {
    width: 110,
    height: 110,
    marginBottom: 16,
    elevation: 10,
  },
  appName: {
    fontSize: 52,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 2,
    textAlign: 'center',
    fontFamily: 'System',
    fontStyle: 'italic',
  },
  tagline: {
    fontSize: 15,
    color: '#6B6B6B',
    marginTop: 6,
    fontStyle: 'italic',
    fontWeight: '400',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#2D2D2D',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  btnWrap: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  btn: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});