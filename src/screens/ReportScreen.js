import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { addReport, updateRating } from '../storage/waterStorage';

const ReportScreen = ({ route, navigation }) => {
  const { waterPoint, type } = route.params;

  const [selectedType, setSelectedType] = useState('panne');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(0);

  const handleSubmitReport = async () => {
    if (!description.trim()) {
      Alert.alert('Description requise', 'Veuillez décrire le problème.');
      return;
    }
    const report = { type: selectedType, description: description.trim() };
    const success = await addReport(waterPoint.id, report);
    if (success) {
      Alert.alert('Merci !', 'Votre rapport a bien été envoyé.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('Erreur', 'Impossible d\'envoyer le rapport.');
    }
  };

  const handleSubmitRating = async () => {
    if (rating === 0) {
      Alert.alert('Note requise', 'Veuillez sélectionner une note de 1 à 5.');
      return;
    }
    const success = await updateRating(waterPoint.id, rating);
    if (success) {
      Alert.alert('Merci !', 'Votre note a été enregistrée.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('Erreur', 'Impossible d\'enregistrer la note.');
    }
  };

  if (type === 'rating') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Noter ce point d'eau</Text>
        <View style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map((value) => (
            <TouchableOpacity key={value} onPress={() => setRating(value)}>
              <Text style={styles.starText}>{rating >= value ? '⭐' : '☆'}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelButtonText}>Annuler</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton} onPress={handleSubmitRating}>
            <Text style={styles.saveButtonText}>Valider</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Signaler un problème</Text>
      {/* Sélecteur de type de problème */}
      <View style={styles.selectorContainer}>
        {['panne', 'qualité', 'prix'].map((typeOption) => (
          <TouchableOpacity
            key={typeOption}
            style={[
              styles.selectorButton,
              selectedType === typeOption && styles.selectorButtonActive,
            ]}
            onPress={() => setSelectedType(typeOption)}
          >
            <Text
              style={[
                styles.selectorText,
                selectedType === typeOption && styles.selectorTextActive,
              ]}
            >
              {typeOption}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.textArea}
        placeholder="Décrivez le problème en détail..."
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButtonText}>Annuler</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton} onPress={handleSubmitReport}>
          <Text style={styles.saveButtonText}>Envoyer</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#fff',
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  selectorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  selectorButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#eee',
  },
  selectorButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  selectorText: {
    fontSize: 14,
    color: '#333',
  },
  selectorTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
  starText: {
    fontSize: 32,
    marginHorizontal: 6,
    color: '#FFD700',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#e0e0e0',
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#333',
    fontSize: 15,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default ReportScreen;
