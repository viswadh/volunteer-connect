// Location services functionality with accurate reverse geocoding

// API base URL
const API_BASE_URL = 'http://localhost:5000/api';

// Get precise location with different methods
async function getPreciseLocation() {
  try {
    if (navigator.geolocation) {
      // Try GPS first (most accurate)
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        });
      });

      return {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy,
        method: 'GPS'
      };
    } else {
      throw new Error('Geolocation not supported');
    }
  } catch (error) {
    console.warn('High accuracy location failed, falling back to IP:', error);

    // Fallback to IP-based location
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();

      return {
        lat: data.latitude,
        lng: data.longitude,
        accuracy: 5000, // IP-based location is much less accurate
        method: 'IP',
        city: data.city,
        region: data.region,
        country: data.country_name
      };
    } catch (ipError) {
      console.error('IP-based location also failed:', ipError);
      throw new Error('Could not determine location');
    }
  }
}

// Reverse geocode coordinates to get location name
async function reverseGeocode(latitude, longitude) {
  try {
    const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
    const data = await response.json();

    return {
      city: data.city,
      locality: data.locality,
      countryName: data.countryName,
      countryCode: data.countryCode
    };
  } catch (error) {
    console.error('Reverse geocoding failed:', error);
    return null;
  }
}

// Get location with accuracy information
async function getLocationWithAccuracy() {
  try {
    const location = await getPreciseLocation();

    // If we have coordinates, reverse geocode them
    if (location.lat && location.lng) {
      const geoData = await reverseGeocode(location.lat, location.lng);
      if (geoData) {
        location.city = geoData.city;
        location.locality = geoData.locality;
        location.countryName = geoData.countryName;
      }
    }

    // Determine accuracy level
    let accuracyLevel;
    if (location.accuracy < 50) {
      accuracyLevel = 'high';
    } else if (location.accuracy < 1000) {
      accuracyLevel = 'medium';
    } else {
      accuracyLevel = 'low';
    }

    return {
      ...location,
      accuracyLevel
    };
  } catch (error) {
    console.error('Location detection failed:', error);
    return null;
  }
}

// Show accuracy information to user
function showAccuracyInfo(accuracy, method) {
  let message;
  let icon;

  switch (accuracy) {
    case 'high':
      message = 'High accuracy (within 50 meters) - GPS signal strong';
      icon = '🎯';
      break;
    case 'medium':
      message = 'Medium accuracy (within 1 km) - Using Wi-Fi/Cell towers';
      icon = '📍';
      break;
    case 'low':
      message = 'Lower accuracy (using IP address approximation)';
      icon = '🌐';
      break;
    default:
      message = 'Unable to determine accurate location';
      icon = '❓';
  }

  // Add method info
  message += ` (via ${method})`;

  // Create or update accuracy indicator
  let accuracyIndicator = document.getElementById('accuracy-indicator');
  if (!accuracyIndicator) {
    accuracyIndicator = document.createElement('div');
    accuracyIndicator.id = 'accuracy-indicator';
    accuracyIndicator.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: white;
      padding: 10px 15px;
      border-radius: 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      z-index: 1000;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    `;
    document.body.appendChild(accuracyIndicator);
  }

  accuracyIndicator.innerHTML = `${icon} ${message}`;

  // Auto-hide after 5 seconds
  setTimeout(() => {
    accuracyIndicator.style.opacity = '0';
    setTimeout(() => accuracyIndicator.remove(), 1000);
  }, 5000);
}


// Enhanced location detection with accuracy reporting
async function detectLocationWithAccuracy() {
  const button = document.getElementById('detect-location');
  if (button) button.textContent = 'Detecting location...';

  try {
    const location = await getLocationWithAccuracy();

    if (location) {
      // Use city name from location data or reverse geocode
      let locationName = location.city || location.locality || 'Your Location';
      if (location.countryName) {
        locationName += `, ${location.countryName}`;
      }

      // Update location input
      const locationInput = document.getElementById('location');
      if (locationInput) locationInput.value = locationName;

      // Show accuracy information
      showAccuracyInfo(location.accuracyLevel, location.method);

      // Save to volunteer preferences via API
      if (isAuthenticated()) {
        try {
          await apiCall('profile/update-location', {
            method: 'POST',
            body: JSON.stringify({
              location: locationName,
              latitude: location.lat,
              longitude: location.lng
            })
          });
        } catch (error) {
          console.error('Failed to save location to profile:', error);
        }
      }

      // Re-run matching algorithm
      if (typeof runMatchingAlgorithm === 'function') {
        runMatchingAlgorithm();
      }
    }
  } catch (error) {
    alert('Unable to retrieve your location. Please enter it manually.');
  } finally {
    if (button) button.textContent = '📍 Detect My Location';
  }
}

// Save location to user profile
function saveLocationToProfile(locationData) {
  if (!isAuthenticated()) return;

  return apiCall('profile/update-location', {
    method: 'POST',
    body: JSON.stringify(locationData)
  })
    .then(data => {
      console.log('Location saved to profile:', data);
      return data;
    })
    .catch(error => {
      console.error('Error saving location to profile:', error);
    });
}

// Initialize location services
function initLocationServices() {
  // Replace the basic detectLocation with the enhanced version
  const detectButton = document.getElementById('detect-location');
  if (detectButton) {
    detectButton.addEventListener('click', detectLocationWithAccuracy);
  }

  // Try to get location automatically on page load for authenticated users
  if (isAuthenticated()) {
    const locationInput = document.getElementById('location');
    if (locationInput && !locationInput.value) {
      // Small delay to let the page load first
      setTimeout(() => {
        detectLocationWithAccuracy();
      }, 1000);
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initLocationServices);