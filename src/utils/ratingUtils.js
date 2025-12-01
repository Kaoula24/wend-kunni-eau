/**
 * Utilitaires pour la gestion des notes, distances et statuts
 */

/**
 * Retourne la couleur associée à un statut
 */
export const getStatusColor = (status) => {
  const colors = {
    functional: '#4CAF50',      // Vert
    maintenance: '#FF9800',     // Orange
    broken: '#F44336',          // Rouge
    'en service': '#4CAF50',
    'hors service': '#F44336',
    'en maintenance': '#FF9800',
  };
  return colors[status] || '#999999'; // Gris par défaut
};

/**
 * Retourne le texte lisible d'un statut
 */
export const getStatusText = (status) => {
  const texts = {
    functional: 'Fonctionnel',
    maintenance: 'En maintenance',
    broken: 'Hors service',
    'en service': 'En service',
    'hors service': 'Hors service',
    'en maintenance': 'En maintenance',
  };
  return texts[status] || 'Inconnu';
};

/**
 * Génère des étoiles en fonction de la note
 * @param {number} rating - Note entre 0 et 5
 * @returns {string} Chaîne d'étoiles
 */
export const getRatingStars = (rating) => {
  if (!rating || rating === 0) return 'Pas encore noté';
  
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  let stars = '⭐'.repeat(fullStars);
  if (hasHalfStar) {
    stars += '✨'; // Demi-étoile
  }
  
  return stars || 'Pas encore noté';
};

/**
 * Calcule la distance entre deux coordonnées GPS (formule de Haversine)
 * @param {object} location1 - {latitude, longitude}
 * @param {object} location2 - {latitude, longitude}
 * @returns {number} Distance en kilomètres
 */
export const calculateDistance = (location1, location2) => {
  if (!location1 || !location2) return 0;

  const lat1 = location1.latitude;
  const lon1 = location1.longitude;
  const lat2 = location2.latitude;
  const lon2 = location2.longitude;

  const R = 6371; // Rayon de la Terre en km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance;
};

/**
 * Convertit des degrés en radians
 */
const toRad = (degrees) => {
  return (degrees * Math.PI) / 180;
};

/**
 * Formate une distance pour l'affichage
 * @param {number} distance - Distance en kilomètres
 * @returns {string} Distance formatée
 */
export const formatDistance = (distance) => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)} m`;
  }
  return `${distance.toFixed(1)} km`;
};

/**
 * Calcule la note moyenne d'un point d'eau
 * @param {array} ratings - Tableau des notes
 * @returns {number} Moyenne des notes
 */
export const calculateAverageRating = (ratings) => {
  if (!ratings || ratings.length === 0) return 0;
  
  const sum = ratings.reduce((acc, rating) => acc + rating.rating, 0);
  return sum / ratings.length;
};

/**
 * Formate une date pour l'affichage
 * @param {string|Date} date - Date à formater
 * @returns {string} Date formatée
 */
export const formatDate = (date) => {
  if (!date) return 'Date inconnue';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  // Vérifier si la date est valide
  if (isNaN(dateObj.getTime())) return 'Date invalide';
  
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  
  return dateObj.toLocaleDateString('fr-FR', options);
};

/**
 * Formate une date relative (il y a X temps)
 * @param {string|Date} date - Date à formater
 * @returns {string} Date relative
 */
export const formatRelativeDate = (date) => {
  if (!date) return 'Date inconnue';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now - dateObj;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return 'À l\'instant';
  if (diffMins < 60) return `Il y a ${diffMins} min`;
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  if (diffDays < 7) return `Il y a ${diffDays}j`;
  if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaines`;
  if (diffDays < 365) return `Il y a ${Math.floor(diffDays / 30)} mois`;
  return `Il y a ${Math.floor(diffDays / 365)} ans`;
};