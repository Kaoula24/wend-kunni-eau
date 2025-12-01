import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import * as Location from 'expo-location';
import { addWaterPoint } from '../storage/waterStorage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

const AddWaterPoint = ({ route, navigation }) => {
  const { userLocation } = route.params || {};

  const [name, setName] = useState('');
  const [district, setDistrict] = useState('');
  const [price, setPrice] = useState('25');
  const [status, setStatus] = useState('functional');
  const [location, setLocation] = useState(null);

  useEffect(() => {
    if (userLocation) {
      setLocation(userLocation);
    } else {
      getCurrentLocation();
    }
  }, []);

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission refusée', 'La localisation est nécessaire.');
        return;
      }
      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de récupérer la localisation.');
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !district.trim() || !price.trim()) {
      Alert.alert('Champs requis', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }
    const priceValue = parseInt(price);
    if (isNaN(priceValue) || priceValue <= 0) {
      Alert.alert('Prix invalide', 'Veuillez entrer un prix numérique valide.');
      return;
    }
    if (!location) {
      Alert.alert('Localisation requise', 'La localisation GPS est nécessaire.');
      return;
    }

    const newWaterPoint = {
      id: uuidv4(),
      name: name.trim(),
      district: district.trim(),
      price: priceValue,
      status,
      rating: 0,
      ratings: [],
      reports: [],
      location,
      lastUpdate: new Date().toISOString(),
    };

    const success = await addWaterPoint(newWaterPoint);

    if (success) {
      Alert.alert('Succès', 'Le point d\'eau a été ajouté.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('Erreur', 'Une erreur est survenue lors de la sauvegarde.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Nom du point d'eau *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Borne Fontaine Dassasgo"
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Quartier *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Dassasgo"
          value={district}
          onChangeText={setDistrict}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Prix (FCFA) *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 25"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />
      </View>

      {/* Statut */}
      <View style={styles.statusContainer}>
        <Text style={styles.label}>Statut *</Text>
        {/* Ici tu peux ajouter un sélecteur ou des boutons */}
      </View>

      {/* Boutons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButtonText}>Annuler</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Enregistrer</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
// Ajoutez ceci à la fin de votre AddWaterPoint.js, juste avant export default

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  statusContainer: {
    marginBottom: 20,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 40,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default AddWaterPoint;