import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveProfile = async (profile) => {
  try {
    await AsyncStorage.setItem('kinly_profile', JSON.stringify(profile));
  } catch (e) {
    console.log('Save error', e);
  }
};

export const getProfile = async () => {
  try {
    const data = await AsyncStorage.getItem('kinly_profile');
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
};

export const saveMatches = async (matches) => {
  try {
    await AsyncStorage.setItem('kinly_matches', JSON.stringify(matches));
  } catch (e) {}
};

export const getMatches = async () => {
  try {
    const data = await AsyncStorage.getItem('kinly_matches');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const saveMessages = async (matchId, messages) => {
  try {
    await AsyncStorage.setItem(`kinly_chat_${matchId}`, JSON.stringify(messages));
  } catch (e) {}
};

export const getMessages = async (matchId) => {
  try {
    const data = await AsyncStorage.getItem(`kinly_chat_${matchId}`);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};