import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@water_points';

/**
 * Récupère tous les points d'eau
 */
export const getWaterPoints = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erreur lors de la récupération des points d\'eau:', error);
    return [];
  }
};

/**
 * Ajoute un nouveau point d'eau
 */
export const addWaterPoint = async (waterPoint) => {
  try {
    const existingPoints = await getWaterPoints();
    const updatedPoints = [...existingPoints, waterPoint];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPoints));
    return true;
  } catch (error) {
    console.error('Erreur lors de l\'ajout du point d\'eau:', error);
    return false;
  }
};

/**
 * Met à jour un point d'eau existant
 */
export const updateWaterPoint = async (id, updatedData) => {
  try {
    const existingPoints = await getWaterPoints();
    const index = existingPoints.findIndex(point => point.id === id);
    
    if (index === -1) {
      return false;
    }

    existingPoints[index] = { ...existingPoints[index], ...updatedData };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(existingPoints));
    return true;
  } catch (error) {
    console.error('Erreur lors de la mise à jour du point d\'eau:', error);
    return false;
  }
};

/**
 * Supprime un point d'eau
 */
export const deleteWaterPoint = async (id) => {
  try {
    const existingPoints = await getWaterPoints();
    const filteredPoints = existingPoints.filter(point => point.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredPoints));
    return true;
  } catch (error) {
    console.error('Erreur lors de la suppression du point d\'eau:', error);
    return false;
  }
};

/**
 * Ajoute une note à un point d'eau
 */
export const addRating = async (waterPointId, rating, userId) => {
  try {
    const existingPoints = await getWaterPoints();
    const index = existingPoints.findIndex(point => point.id === waterPointId);
    
    if (index === -1) {
      return false;
    }

    const waterPoint = existingPoints[index];
    
    // Initialiser le tableau de ratings s'il n'existe pas
    if (!waterPoint.ratings) {
      waterPoint.ratings = [];
    }

    // Ajouter la nouvelle note
    waterPoint.ratings.push({
      userId,
      rating,
      date: new Date().toISOString(),
    });

    // Calculer la moyenne
    const totalRating = waterPoint.ratings.reduce((sum, r) => sum + r.rating, 0);
    waterPoint.rating = totalRating / waterPoint.ratings.length;

    existingPoints[index] = waterPoint;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(existingPoints));
    return true;
  } catch (error) {
    console.error('Erreur lors de l\'ajout de la note:', error);
    return false;
  }
};

/**
 * Ajoute un signalement à un point d'eau
 */
export const addReport = async (waterPointId, report) => {
  try {
    const existingPoints = await getWaterPoints();
    const index = existingPoints.findIndex(point => point.id === waterPointId);
    
    if (index === -1) {
      return false;
    }

    const waterPoint = existingPoints[index];
    
    // Initialiser le tableau de reports s'il n'existe pas
    if (!waterPoint.reports) {
      waterPoint.reports = [];
    }

    waterPoint.reports.push({
      ...report,
      date: new Date().toISOString(),
    });

    existingPoints[index] = waterPoint;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(existingPoints));
    return true;
  } catch (error) {
    console.error('Erreur lors de l\'ajout du signalement:', error);
    return false;
  }
};