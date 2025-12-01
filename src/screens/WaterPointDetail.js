import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Linking, Platform
} from 'react-native';
import { getWaterPoints } from '../storage/waterStorage';
import {
  getStatusColor, getStatusText, getRatingStars, formatDate
} from '../utils/ratingUtils';

const WaterPointDetail = ({ route, navigation }) => {
  const { waterPoint: initialWaterPoint } = route.params;
  const [waterPoint, setWaterPoint] = useState(initialWaterPoint);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      const points = await getWaterPoints();
      const updatedPoint = points.find(p => p.id === waterPoint.id);
      if (updatedPoint) {
        setWaterPoint(updatedPoint);
      }
    });
    return unsubscribe;
  }, [navigation, waterPoint.id]);

  const openInGoogleMaps = () => {
    const { latitude, longitude } = waterPoint.location;
    const label = encodeURIComponent(waterPoint.name);
    const url = Platform.select({
      ios: `maps://app?daddr=${latitude},${longitude}&q=${label}`,
      android: `geo:${latitude},${longitude}?q=${latitude},${longitude}(${label})`
    });
    Linking.openURL(url).catch(() => {
      const webUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
      Linking.openURL(webUrl);
    });
  };

  const handleReport = () => {
    navigation.navigate('ReportScreen', { waterPoint, type: 'report' });
  };

  const handleRate = () => {
    navigation.navigate('ReportScreen', { waterPoint, type: 'rating' });
  };

  const statusColor = getStatusColor(waterPoint.status);
  const statusText = getStatusText(waterPoint.status);
  const stars = getRatingStars(waterPoint.rating || 0);

  return (
    <ScrollView style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.title}>{waterPoint.name}</Text>
        <Text style={[styles.status, { color: statusColor }]}>{statusText}</Text>
        <Text style={styles.stars}>{stars}</Text>
      </View>

      {/* Section infos principales */}
      <View style={styles.section}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Prix du bidon (20L)</Text>
          <Text style={styles.priceValue}>{waterPoint.price} FCFA</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Quartier</Text>
          <Text style={styles.value}>{waterPoint.district}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Dernière mise à jour</Text>
          <Text style={styles.value}>{formatDate(waterPoint.lastUpdate)}</Text>
        </View>
      </View>

      {/* Rapports récents */}
      {waterPoint.reports && waterPoint.reports.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rapports récents</Text>
          {waterPoint.reports.slice(-3).reverse().map((report, index) => (
            <View key={index} style={styles.reportItem}>
              <Text style={styles.reportType}>• {report.type}</Text>
              <Text style={styles.reportDescription}>{report.description}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Boutons d’action */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={[styles.actionButton, styles.reportButton]} onPress={handleReport}>
          <Text style={styles.actionButtonText}>🚨 Signaler un problème</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.rateButton]} onPress={handleRate}>
          <Text style={styles.actionButtonText}>⭐ Noter ce point</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.mapButton]} onPress={openInGoogleMaps}>
          <Text style={styles.actionButtonText}>🗺️ Voir sur la carte</Text>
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
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
    textAlign: 'center',
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  stars: {
    fontSize: 18,
    color: '#FFD700',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#007AFF',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#555',
  },
  value: {
    fontSize: 14,
    color: '#333',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#007AFF',
  },
  reportItem: {
    marginBottom: 10,
  },
  reportType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  reportDescription: {
    fontSize: 13,
    color: '#555',
    marginLeft: 8,
  },
  actionsContainer: {
    marginTop: 20,
  },
  actionButton: {
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  reportButton: {
    backgroundColor: '#FF3B30',
  },
  rateButton: {
    backgroundColor: '#FFD700',
  },
  mapButton: {
    backgroundColor: '#007AFF',
  },
});

export default WaterPointDetail;
