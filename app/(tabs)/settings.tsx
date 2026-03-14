import { View, Text, Switch, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AppCard from "@/components/AppCard"; // make sure this exists
import { storage, STORAGE_KEYS } from "@/lib/storage";
import React from "react";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      const storedNotifications = await storage.get(STORAGE_KEYS.NOTIFICATIONS);
      if (storedNotifications !== null) setNotifications(storedNotifications);

      const storedTheme = await storage.get(STORAGE_KEYS.THEME);
      if (storedTheme !== null) setDarkMode(storedTheme);
    };

    loadSettings();
  }, []);

  const handleToggle = async (value: boolean) => {
    setNotifications(value);
    await storage.set(STORAGE_KEYS.NOTIFICATIONS, value);
  };

  const handleDarkModeToggle = async (value: boolean) => {
    setDarkMode(value);
    await storage.set(STORAGE_KEYS.THEME, value);
  };

  return (
    <View style={styles.container}>
      <AppCard
        title="Notifications"
        subtitle="Receive notifications"
        rightContent={<Switch value={notifications} onValueChange={handleToggle} />}
      />

      <AppCard
        title="Dark Mode"
        subtitle="Use dark theme"
        rightContent={<Switch value={darkMode} onValueChange={handleDarkModeToggle} />}
      />

      <Text style={styles.storageText}>Stored: {darkMode ? "true" : "false"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#121212" },
  storageText: { marginTop: 8, color: "#bebcbc" },
});