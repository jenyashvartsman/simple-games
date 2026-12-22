import { Grandstander_700Bold } from '@expo-google-fonts/grandstander/700Bold';
import { Grandstander_800ExtraBold } from '@expo-google-fonts/grandstander/800ExtraBold';
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';
import { router, Stack, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { gamesDirectory } from '@/games/gamesDirectory';
import { CrashScreen } from '@/screens/crash/CrashScreen';
import { keepWebAppOffline } from '@/shared/offline/keepWebAppOffline';
import type { SavedProgressByGame } from '@/shared/saved-progress/savedProgress.types';
import { SavedProgressProvider } from '@/shared/saved-progress/SavedProgressContext';
import { loadSavedProgress } from '@/shared/saved-progress/savedProgressStorage';
import { appText } from '@/shared/text/appText';

SplashScreen.preventAutoHideAsync();

/** Expo Router shows this instead of the app after an unexpected error. */
export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  const backToGames = () => {
    router.replace('/');
    retry();
  };

  return <CrashScreen onBackToGames={backToGames} />;
}

export default function RootLayout() {
  const [areFontsLoaded, fontError] = useFonts({
    Grandstander_700Bold,
    Grandstander_800ExtraBold,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });
  const [loadedProgress, setLoadedProgress] = useState<SavedProgressByGame | null>(null);

  useEffect(() => {
    loadSavedProgress(gamesDirectory.map((game) => game.id)).then(setLoadedProgress);
  }, []);

  // If the fonts fail, open anyway with the system font.
  const isReady = (areFontsLoaded || fontError !== null) && loadedProgress !== null;

  useEffect(() => {
    if (!isReady) return;
    SplashScreen.hide();
    keepWebAppOffline();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <SavedProgressProvider loadedProgress={loadedProgress}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, title: appText.appName, animation: 'none' }} />
    </SavedProgressProvider>
  );
}
