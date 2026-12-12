import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { BooksProvider } from './src/context/BooksContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <BooksProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </BooksProvider>
  );
}
