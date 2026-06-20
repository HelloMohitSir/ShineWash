module.exports = {
  expo: {
    name: 'Shine Car Wash',
    slug: 'shine-car-wash',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#0EA5E9',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.shinecarwash.app',
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0EA5E9',
      },
      package: 'com.shinecarwash.app',
    },
    web: {
      favicon: './assets/favicon.png',
    },
  },
};
