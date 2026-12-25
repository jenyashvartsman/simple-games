import { Platform } from 'react-native';

/**
 * Lets the web version work without internet. Android and iPhone need nothing: everything ships
 * inside the app. The service worker file only exists after `npm run build:web`.
 */
export async function keepWebAppOffline(): Promise<void> {
  if (Platform.OS !== 'web' || __DEV__ || !('serviceWorker' in navigator)) return;

  try {
    await navigator.serviceWorker.register(`${process.env.EXPO_BASE_URL ?? ''}/sw.js`);
  } catch {
    // The app still works, but only while online.
  }
}
