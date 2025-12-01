// Import des briques de base de React et React Native
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView
} from 'react-native';
// Import des modules natifs via Expo
import * as Location from 'expo-location';
// Import de nos propres modules
import { getWaterPoints } from '../storage/waterStorage';
import WaterPointItem from '../../src/components/waterPointItem';
import { calculateDistance } from '../utils/ratingUtils';

// Composant principal
const HomeScreen = ({ navigation }) => {
  const [waterPoints, setWaterPoints] = useState([]);
  const [filteredPoints, setFilteredPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    loadData();
    requestLocationPermission();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadData();
    });
    return unsubscribe;
  }, [navigation]);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        setUserLocation(location.coords);
      } else {
        Alert.alert('Permission refusée', 'Impossible d\'accéder à la localisation');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const points = await getWaterPoints();
      setWaterPoints(points);
      applyFilter(points, activeFilter);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les points d\'eau');
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = (points, filter) => {
    let filtered = [...points];
    switch (filter) {
      case 'nearby':
        if (userLocation) {
          filtered.sort(
            (a, b) =>
              calculateDistance(a.location, userLocation) -
              calculateDistance(b.location, userLocation)
          );
        }
        break;
      case 'cheap':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'functional':
        filtered = filtered.filter(point => point.status === 'functional');
        break;
    }
    setFilteredPoints(filtered);
    setActiveFilter(filter);
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.loadingText}>Chargement...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Points d'eau</Text>
      </View>

      {/* Filtres horizontaux */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterBar}>
        {/* Exemple de filtre : tu peux en ajouter d'autres */}
        <TouchableOpacity
          style={[styles.filterButton, activeFilter === 'all' && styles.activeFilter]}
          onPress={() => applyFilter(waterPoints, 'all')}
        >
          <Text style={styles.filterText}>Tous</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, activeFilter === 'nearby' && styles.activeFilter]}
          onPress={() => applyFilter(waterPoints, 'nearby')}
        >
          <Text style={styles.filterText}>Proches</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, activeFilter === 'cheap' && styles.activeFilter]}
          onPress={() => applyFilter(waterPoints, 'cheap')}
        >
          <Text style={styles.filterText}>Prix</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Liste des points d'eau */}
      {filteredPoints.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Aucun point d'eau disponible.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredPoints}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <WaterPointItem
              waterPoint={item}
              userLocation={userLocation}
              onPress={() => navigation.navigate('WaterPointDetail', { waterPoint: item })}
            />
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      {/* Bouton flottant */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddWaterPoint', { userLocation })}
      >
        <Text style={styles.addButtonText}>+ Ajouter</Text>
      </TouchableOpacity>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    paddingTop: 40,
    paddingHorizontal: 15,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
  },
  header: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: '#2196F3',
    borderRadius: 8,
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  filterBar: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  filterButton: {
    backgroundColor: '#ddd',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
  },
  activeFilter: {
    backgroundColor: '#2196F3',
  },
  filterText: {
    color: '#000',
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default HomeScreen;
