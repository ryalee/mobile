import { Slot, Stack } from "expo-router";
import { ClerkProvider } from '@clerk/clerk-expo';
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import {COLORS} from '@/constants/colors';

import SafeScreen from '../components/SafeScreen';

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache}>
      <StatusBar style="dark"/>

      <SafeScreen style={{ flex: 1, backgroundColor: COLORS.background }}>
        <Slot/>
      </SafeScreen>
    </ClerkProvider>
  )
}