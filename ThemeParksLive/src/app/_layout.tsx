import { Stack, useRouter } from "expo-router";
import { View } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeContextProvider, useTheme } from '@/contexts/ThemeContext';
import IconButton from "@/components/IconButton";
import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { checkAlerts } from "@/notifications/checkAlerts";
import { registerAlertTask } from "@/notifications/backgroundTask";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  })
})

export default function RootLayout() {
  useEffect(() => {
    checkAlerts()
    const intervalId = setInterval(checkAlerts, 60000)
    registerAlertTask().catch(() => {})
    return () => clearInterval(intervalId)
  }, [])

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeContextProvider>
        <AppStack />
      </ThemeContextProvider>
    </GestureHandlerRootView>
  )
}

function AppStack() {
  const { colors } = useTheme();
  const router = useRouter();
  const title = { title: 'Theme Parks Live' }

  return (
    <Stack screenOptions={{
      headerBackButtonDisplayMode: 'minimal',
      headerBackground: () => (
        <LinearGradient
          colors={[colors.primaryContainer, colors.surface]}
          style={{ flex: 1 }}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
      ),
      headerRight: () => (
        <View style={{ flexDirection: "row", gap: 16 }}>
          <IconButton icon="settings-outline" color={colors.onSurface} onPress={() => router.push("/change-theme")} />
        </View>
      ),
      unstable_headerRightItems: () => [
        {
          type: 'button',
          label: 'Theme settings',
          icon: { type: 'sfSymbol', name: 'gearshape' },
          tintColor: colors.onSurface,
          hidesSharedBackground: true,
          onPress: () => router.push("/change-theme"),
        },
      ],
      headerTintColor: colors.onSurface,
      headerShadowVisible: false
    }}>
      <Stack.Screen name="(tabs)" options={title} />
      <Stack.Screen name="park-info" options={title} />
      <Stack.Screen name="change-theme" options={{ title: 'Theme', headerRight: () => null, unstable_headerRightItems: () => [] }} />
      <Stack.Screen name="pick-park" options={{ title: 'Choose a park!' }} />
      <Stack.Screen name="pick-ride" options={{ title: 'Choose a ride!' }} />
      <Stack.Screen name="set-alert" options={{ title: 'Set an alert!' }} />
    </Stack>
  )
}
