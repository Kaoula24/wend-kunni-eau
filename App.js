// Import des bibliothèques nécessaires
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text } from 'react-native';

// Import de tous les écrans de l'application
import HomeScreen from './src/screens/HomeScreen';
import WaterPointDetail from './src/screens/WaterPointDetail';
import AddWaterPoint from './src/screens/AddWaterPoint';
import ReportScreen from './src/screens/ReportScreen';

// Crée une instance du navigateur de type "Stack"
const Stack = createNativeStackNavigator();

// Le composant principal de l'application
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: styles.header,       // Style du header
          headerTintColor: '#fff',          // Couleur du texte du header
          headerTitleStyle: styles.headerTitle,
          headerShown: true,                // On affiche le header avec style
          contentStyle: styles.content,     // Style global du contenu
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: '🏠 Accueil' }} />
        <Stack.Screen name="WaterPointDetail" component={WaterPointDetail} options={{ title: '💧 Détail du point d’eau' }} />
        <Stack.Screen name="AddWaterPoint" component={AddWaterPoint} options={{ title: '➕ Ajouter un point d’eau' }} />
        <Stack.Screen name="ReportScreen" component={ReportScreen} options={{ title: '🚨 Signaler / Noter' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Styles globaux
const styles = StyleSheet.create({
  header: {
    backgroundColor: '#007AFF', // Bleu principal
  },
  headerTitle: {
    fontWeight: '700',
    fontSize: 18,
  },
  content: {
    backgroundColor: '#f0f7fb', // Fond clair pour toutes les pages
  },
});
