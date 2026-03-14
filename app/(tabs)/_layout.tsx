import { Tabs } from "expo-router";
import React, { useState, useEffect } from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { HapticTab } from "@/app-example/components/haptic-tab";
import { Colors } from "@/app-example/constants/theme";
import { storage, STORAGE_KEYS } from "@/lib/storage";

export default function TabLayout() {
  const [darkMode, setDarkMode] = useState(false);

  // Load dark mode from storage for tabBar background
  useEffect(() => {
    const loadTheme = async () => {
      const storedTheme = await storage.get(STORAGE_KEYS.THEME);
      if (storedTheme !== null) setDarkMode(storedTheme);
    };
    loadTheme();
  }, []);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.light.tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: darkMode ? "#121212" : "#fff",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <MaterialIcons name="house" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: "Your Library",
          tabBarIcon: ({ color }) => <MaterialIcons name="library-music" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <MaterialIcons name="person" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => <MaterialIcons name="settings" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}