import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import BookScreen from './src/screens/BookScreen';
import MyCarsScreen from './src/screens/MyCarsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const iconMap = {
  Home: 'home-circle',
  Book: 'calendar-check',
  'My Cars': 'car',
  Profile: 'account-circle',
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: '#00EFFF',
            tabBarInactiveTintColor: '#C4C4C4',
            tabBarStyle: {
              backgroundColor: '#071226',
              borderTopColor: '#00BFFF',
              borderTopWidth: 1,
              shadowColor: '#32F1FF',
              shadowOffset: { width: 0, height: -3 },
              shadowOpacity: 0.08,
              shadowRadius: 8,
              elevation: 6,
            },
            tabBarIcon: ({ focused, color, size = 24 }) => {
              const name = iconMap[route.name] || 'circle';
              return <MaterialCommunityIcons name={name} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Book" component={BookScreen} />
          <Tab.Screen name="My Cars" component={MyCarsScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}