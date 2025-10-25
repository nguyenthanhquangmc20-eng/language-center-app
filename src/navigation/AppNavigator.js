import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainTabNav from './MainTabNav'; // Import the main tab navigator

export default function AppNavigator() {
  return (
    <NavigationContainer>
      {/* Always show the main app */}
      <MainTabNav />
    </NavigationContainer>
  );
}