// API base URL - update this according to your setup
const API_BASE_URL = 'http://localhost:5000/api';

// Common function for API calls
function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    }
  };

  const finalOptions = { ...defaultOptions, ...options };

  return fetch(`${API_BASE_URL}/${endpoint}`, finalOptions)
    .then(response => {
      if (!response.ok) {
        return response.json().then(err => {
          throw new Error(err.message || `HTTP error! status: ${response.status}`);
        });
      }
      return response.json();
    })
    .then(data => {
      if (data.status >= 400) {
        throw new Error(data.message);
      }
      return data;
    });
}


// Enhanced logout function
function logout() {
  // Clear all stored data
  localStorage.removeItem('token');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userId');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('profileId');

  // Redirect to login page
  window.location.href = 'login.html';
}

// Check authentication status
function checkAuth() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// Get user info from token
function getUserInfo() {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    // Simple JWT decoding (without verification)
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload;
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
}

// Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  const btn = document.getElementById('dark-mode-btn');
  if (btn) {
    btn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
  }
  localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load Dark Mode preference
function loadDarkMode() {
  if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    const btn = document.getElementById('dark-mode-btn');
    if (btn) {
      btn.textContent = '☀️';
    }
  }
}

// Check if user is authenticated
function isAuthenticated() {
  return !!localStorage.getItem('token');
}

// Get user role
function getRole() {
  return localStorage.getItem('userRole');
}

// Update UI based on authentication status
function updateUI() {
  const isAuth = isAuthenticated();
  const guestLinks = document.getElementById('guest-links');
  const authLinks = document.getElementById('auth-links');

  if (guestLinks) guestLinks.style.display = isAuth ? 'none' : 'flex';
  if (authLinks) authLinks.style.display = isAuth ? 'flex' : 'none';

  // Elements that might be present on homepage
  const loginPrompt = document.getElementById('login-prompt');
  const latestEvents = document.getElementById('latest-events');
  if (loginPrompt) loginPrompt.style.display = isAuth ? 'none' : 'block';
  if (latestEvents) latestEvents.style.display = isAuth ? 'block' : 'none';
}

// Initialize the application
function initApp() {
  loadDarkMode();
  updateUI();

  // Set up API error handling globally if needed
  window.addEventListener('unhandledrejection', function (event) {
    // Only log, avoid blocking UI with alerts unless critical
    console.warn('Unhandled promise rejection:', event.reason);
  });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);