import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getStatusColor, getStatusText, getRatingStars, formatDistance, calculateDistance } from '../utils/ratingUtils';

/**
 * @param {object} waterPoint - L'objet complet du point d'eau à afficher.
 * @param {function} onPress - La fonction à appeler quand on clique sur l'item.
 * @param {object} userLocation - La localisation de l'utilisateur pour calculer la distance.
 */
const WaterPointItem = ({ waterPoint, onPress, userLocation }) => {
  const statusColor = getStatusColor(waterPoint.status);
  const statusText = getStatusText(waterPoint.status);
  // FIX: Convertir explicitement en string
  const stars = String(getRatingStars(waterPoint.rating || 0));

  // Calcul de la distance (uniquement si on a la localisation de l'utilisateur)
  let distanceText = '';
  if (userLocation && waterPoint.location) {
    const distance = calculateDistance(
      waterPoint.location,
      userLocation
    );
    distanceText = formatDistance(distance);
  }

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.name}>{waterPoint.name}</Text>
        {distanceText ? <Text style={styles.distance}>{distanceText}</Text> : null}
      </View>

      <View style={styles.footer}>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{statusText}</Text>
        </View>
        {/* FIX: Afficher les étoiles seulement si rating > 0 */}
        {waterPoint.rating > 0 && (
          <Text style={styles.rating}>{stars}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  distance: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  rating: {
    fontSize: 16,
    color: '#FFD700',
  },
});

export default WaterPointItem;