import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import all the screens/stacks for the tabs
import HomeStack from './HomeStack'; 
import NotificationsScreen from '../screens/NotificationsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabNav() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline'; // House
          } else if (route.name === 'Notifications') {
            iconName = focused ? 'notifications' : 'notifications-outline'; // Bell
          } else if (route.name === 'Settings') {
            iconName = focused ? 'cog' : 'cog-outline'; // Gear
          } else if (route.name === 'Menu') {
            iconName = focused ? 'menu' : 'menu-outline'; // 3 Bars
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF', 
        tabBarInactiveTintColor: 'gray', 
        tabBarShowLabel: false, 
        headerShown: false, // Hide header for ALL tab screens
      })}
    >
      {/* Tab 1: Home (House) */}
      {/* This component is now the entire HomeStack */}
      <Tab.Screen name="Home" component={HomeStack} /> 
      
      {/* Tab 2: Notifications (Bell) */}
      <Tab.Screen name="Notifications" component={NotificationsScreen} />

      {/* Tab 3: Settings (Gear) */}
      <Tab.Screen name="Settings" component={SettingsScreen} />
      
      {/* Tab 4: Menu (3 Bars) */}
      <Tab.Screen name="Menu" component={ProfileScreen} />

    </Tab.Navigator>
  );
}