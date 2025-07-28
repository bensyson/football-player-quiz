import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function SettingsMenu({ isDarkMode, toggleDarkMode }) {
  return (
    <View style={[styles.settingsMenu, isDarkMode ? styles.menuDark : styles.menuLight]}>
      <Text style={[styles.settingsTitle, isDarkMode ? styles.textDark : styles.textLight]}>Settings</Text>

      <View style={styles.settingItem}>
        <Text style={[styles.settingLabel, isDarkMode ? styles.textDark : styles.textLight]}>
          Dark Mode
        </Text>
        <Switch
          value={isDarkMode}
          onValueChange={toggleDarkMode}
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={isDarkMode ? "#f5dd4b" : "#f4f3f4"}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  settingsMenu: {
    width: 220,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  menuLight: {
    backgroundColor: '#f0f0f0',
  },
  menuDark: {
    backgroundColor: '#222',
  },
  settingsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
  },
  textLight: {
    color: '#000',
  },
  textDark: {
    color: '#fff',
  },
});
