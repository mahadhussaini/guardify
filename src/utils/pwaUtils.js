// PWA Utilities for Guardify

// Register service worker
export const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });

      console.log('[Guardify PWA] Service Worker registered successfully');

      // Handle updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New content is available, notify user
              showUpdateNotification();
            }
          });
        }
      });

      // Handle registration errors
      if (registration.active) {
        console.log('[Guardify PWA] Service Worker is active');
      }

      return registration;
    } catch (error) {
      console.error('[Guardify PWA] Service Worker registration failed:', error.message);
      // Don't throw error, just return null to allow app to continue
      return null;
    }
  } else {
    console.log('[Guardify PWA] Service Worker not supported in this browser');
    return null;
  }
};

// Check if app can be installed
export const canInstallPWA = () => {
  return (
    'serviceWorker' in navigator &&
    'BeforeInstallPromptEvent' in window &&
    window.matchMedia('(display-mode: browser)').matches
  );
};

// Get PWA install prompt (called from component)
export const getInstallPrompt = () => {
  return new Promise((resolve) => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      resolve(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Timeout after 10 seconds
    setTimeout(() => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      resolve(null);
    }, 10000);
  });
};

// Check if app is already installed
export const isPWAInstalled = () => {
  return window.matchMedia('(display-mode: standalone)').matches ||
         window.navigator.standalone === true;
};

// Request notification permission
export const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    try {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (error) {
      console.error('[Guardify PWA] Notification permission request failed:', error);
      return false;
    }
  }
  return false;
};

// Send notification (for testing or internal use)
export const sendNotification = (title, options = {}) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    return new Notification(title, {
      icon: '/src/assets/logo.svg',
      badge: '/src/assets/logo.svg',
      ...options
    });
  }
  return null;
};

// Show update notification
const showUpdateNotification = () => {
  if ('Notification' in window && Notification.permission === 'granted') {
    const notification = new Notification('Guardify Update Available', {
      body: 'A new version is available. Refresh to update.',
      icon: '/src/assets/logo.svg',
      badge: '/src/assets/logo.svg',
      tag: 'update',
      requireInteraction: true,
      actions: [
        {
          action: 'refresh',
          title: 'Refresh Now',
          icon: '/src/assets/logo.svg'
        },
        {
          action: 'dismiss',
          title: 'Later',
          icon: '/src/assets/logo.svg'
        }
      ]
    });

    notification.addEventListener('click', () => {
      window.location.reload();
    });
  }
};

// Handle PWA update
export const handlePWAUpdate = (registration) => {
  if (registration && registration.waiting) {
    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    window.location.reload();
  }
};

// Get device info for analytics
export const getDeviceInfo = () => {
  return {
    isPWA: isPWAInstalled(),
    platform: navigator.platform,
    userAgent: navigator.userAgent,
    language: navigator.language,
    online: navigator.onLine,
    cookieEnabled: navigator.cookieEnabled,
    screen: {
      width: screen.width,
      height: screen.height,
      colorDepth: screen.colorDepth
    }
  };
};

// Performance monitoring
export const initPerformanceMonitoring = () => {
  // Monitor Core Web Vitals
  if ('web-vitals' in window) {
    // This would typically use the web-vitals library
    console.log('[Guardify PWA] Performance monitoring initialized');
  }

  // Monitor page load performance
  window.addEventListener('load', () => {
    const perfData = performance.getEntriesByType('navigation')[0];
    if (perfData) {
      console.log('[Guardify PWA] Page load performance:', {
        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
        loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
        totalTime: perfData.loadEventEnd - perfData.fetchStart
      });
    }
  });
};

// Offline detection
export const initOfflineDetection = (onOnline, onOffline) => {
  window.addEventListener('online', () => {
    console.log('[Guardify PWA] Back online');
    onOnline && onOnline();
  });

  window.addEventListener('offline', () => {
    console.log('[Guardify PWA] Gone offline');
    onOffline && onOffline();
  });
};

// Cache management
export const clearCache = async () => {
  if ('caches' in window) {
    try {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
      );
      console.log('[Guardify PWA] Cache cleared');
      return true;
    } catch (error) {
      console.error('[Guardify PWA] Cache clear failed:', error);
      return false;
    }
  }
  return false;
};

// Storage quota information
export const getStorageInfo = async () => {
  if ('storage' in navigator && 'estimate' in navigator.storage) {
    try {
      const estimate = await navigator.storage.estimate();
      return {
        quota: estimate.quota,
        usage: estimate.usage,
        usageDetails: estimate.usageDetails
      };
    } catch (error) {
      console.error('[Guardify PWA] Storage info error:', error);
    }
  }
  return null;
};

// Initialize PWA features
export const initPWA = async () => {
  console.log('[Guardify PWA] Initializing PWA features...');

  // Register service worker
  const registration = await registerServiceWorker();

  // Request notification permission
  const notificationsGranted = await requestNotificationPermission();

  // Initialize performance monitoring
  initPerformanceMonitoring();

  // Initialize offline detection
  initOfflineDetection(
    () => sendNotification('Back Online', { body: 'You\'re back online!' }),
    () => sendNotification('Offline Mode', { body: 'You can continue using the app offline.' })
  );

  return {
    registration,
    notificationsGranted,
    isInstalled: isPWAInstalled(),
    canInstall: canInstallPWA()
  };
};
