import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import AppNavigator from './src/navigation/AppNavigator';

import {
  LibraryProvider,
} from './src/context/LibraryContext';

export default function App() {
  return (
    <LibraryProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </LibraryProvider>
  );
}