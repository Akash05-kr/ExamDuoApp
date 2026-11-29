import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { WifiPopup } from '@/components/WifiPopup';
import { useWifiStatus } from '@/hooks/useWifiStatus';
import { FONTS } from '@/constants/theme';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    [FONTS.nunitoSemiBold]: require('../../assets/fonts/Nunito-600.ttf'),
    [FONTS.nunitoBold]: require('../../assets/fonts/Nunito-700.ttf'),
    [FONTS.nunitoExtraBold]: require('../../assets/fonts/Nunito-800.ttf'),
    [FONTS.interRegular]: require('../../assets/fonts/Inter-400.ttf'),
    [FONTS.interMedium]: require('../../assets/fonts/Inter-500.ttf'),
    [FONTS.interSemiBold]: require('../../assets/fonts/Inter-600.ttf'),
    [FONTS.interBold]: require('../../assets/fonts/Inter-700.ttf'),
  });

  const { popup, dismissPopup } = useWifiStatus();

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="practice"
          options={{
            animation: 'slide_from_right',
          }}
        />
      </Stack>
      <WifiPopup popup={popup} onDismiss={dismissPopup} />
    </>
  );
}
