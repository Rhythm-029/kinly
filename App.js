import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, Dimensions } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import LoginScreen from './src/screens/LoginScreen';
import ProfileSetupScreen from './src/screens/ProfileSetupScreen';
import DiscoverScreen from './src/screens/DiscoverScreen';
import MatchesScreen from './src/screens/MatchesScreen';
import ChatScreen from './src/screens/ChatScreen';
import CommunityScreen from './src/screens/CommunityScreen';
import PremiumScreen from './src/screens/PremiumScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ProfileDetailScreen from './src/screens/ProfileDetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const screenWidth = Dimensions.get('window').width;
const tabWidth = screenWidth / 4;

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#EAEAEA',
          height: 64,
          paddingBottom: 2,
          paddingTop: 6,
        },
        tabBarIcon: ({ focused }) => (
          <View style={{ 
            alignItems: 'center', 
            justifyContent: 'center',
            width: tabWidth,
          }}>
            <Text style={{
              fontSize: 8.5,
              fontWeight: focused ? '800' : '600',
              color: focused ? '#E26BC6' : '#999',
              letterSpacing: 0,
              textAlign: 'center',
              paddingHorizontal: 2,
            }}>
              {route.name}
            </Text>
            {focused && (
              <View style={{
                width: 6, height: 1.5, borderRadius: 1,
                backgroundColor: '#E26BC6', marginTop: 3,
              }} />
            )}
          </View>
        ),
      })}
    >
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="Community" component={CommunityScreen} />
      <Tab.Screen name="Matches" component={MatchesScreen} />
      <Tab.Screen name="Premium" component={PremiumScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Chat" component={ChatScreen} />
          <Stack.Screen name="ProfileDetail" component={ProfileDetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}