import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import players from './players';
import SettingsMenu from './SettingsMenu';
import { Ionicons } from '@expo/vector-icons';

function shuffleArray(array) {
  let newArray = array.slice();
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default function App() {
  const [shuffledIndexes, setShuffledIndexes] = useState(() =>
    players && players.length > 0 ? shuffleArray(players.map((_, i) => i)) : []
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);
  const toggleSettings = () => setSettingsVisible((prev) => !prev);

  const currentPlayer =
    shuffledIndexes.length > 0 ? players[shuffledIndexes[currentIndex]] : null;

  const handleReveal = () => setRevealed(true);

  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= players.length) {
      setShuffledIndexes(shuffleArray(players.map((_, i) => i)));
      setCurrentIndex(0);
      setRevealed(false);
    } else {
      setCurrentIndex(nextIndex);
      setRevealed(false);
    }
  };

  if (!currentPlayer) {
    return (
      <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
        <Text style={[styles.text, isDarkMode && styles.textDark]}>
          No player data available.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      {/* Settings gear icon */}
      <TouchableOpacity onPress={toggleSettings} style={styles.settingsToggleContainer}>
        <Ionicons
          name="settings-outline"
          size={30}
          color={isDarkMode ? 'white' : 'black'}
        />
      </TouchableOpacity>

      {/* Settings menu - absolutely positioned near gear icon */}
      {settingsVisible && (
  <View style={{
    position: 'absolute',
    top: 80,
    right: 20,
    zIndex: 20,
  }}>
    <SettingsMenu isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
  </View>
)}

      {/* Detect taps outside settings menu to close it */}
      <TouchableWithoutFeedback
        onPress={() => {
          if (settingsVisible) setSettingsVisible(false);
        }}
      >
        <View style={{ flex: 1 }}>
          <View style={styles.content}>
            <Text style={[styles.title, isDarkMode && styles.textDark]}>Guess the Player</Text>
            <Text style={[styles.clueTitle, isDarkMode && styles.textDark]}>Career Clubs:</Text>
            <View style={styles.clubList}>
              {Array.isArray(currentPlayer.clubs) &&
                currentPlayer.clubs.map((club, index) => (
                  <React.Fragment key={index}>
                    <View
                      style={[
                        styles.clubBubble,
                        isDarkMode ? styles.clubBubbleDark : styles.clubBubbleLight,
                      ]}
                    >
                      <Text style={[styles.clubText, isDarkMode && styles.textLight]}>{club}</Text>
                    </View>
                    {index < currentPlayer.clubs.length - 1 && (
                      <Text style={[styles.arrow, isDarkMode && styles.textDark]}>⬇️</Text>
                    )}
                  </React.Fragment>
                ))}
            </View>
            {revealed && (
              <Text style={[styles.answer, isDarkMode && styles.textLight]}>
                Answer: {currentPlayer.name}
              </Text>
            )}
          </View>

          <View style={styles.buttonContainer}>
            {!revealed ? (
              <TouchableOpacity
                style={[styles.bubbleButton, isDarkMode ? styles.buttonBubbleDark : styles.buttonBubbleLight]}
                onPress={handleReveal}
              >
                <Text style={styles.buttonText}>Reveal Player</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[styles.bubbleButton, isDarkMode ? styles.buttonBubbleDark : styles.buttonBubbleLight]}
                onPress={handleNext}
              >
                <Text style={styles.buttonText}>Next Player</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>

      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  containerDark: {
    backgroundColor: '#121212',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  clueTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    marginVertical: 4,
    textAlign: 'center',
    color: '#000',
  },
  textDark: {
    color: '#fff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 20,
  },
  answer: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 12,
    color: 'green',
    textAlign: 'center',
  },
  clubList: {
    marginBottom: 20,
    alignItems: 'center',
  },
  clubBubbleLight: {
    backgroundColor: '#e0f7fa',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginVertical: 10,
    alignSelf: 'center',
    minWidth: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  clubBubbleDark: {
    backgroundColor: '#333',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginVertical: 10,
    alignSelf: 'center',
    minWidth: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  clubText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#000',
  },
  arrow: {
    fontSize: 24,
    textAlign: 'center',
    marginVertical: 4,
    color: '#000',
  },
  buttonContainer: {
    paddingBottom: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonBubbleLight: {
    backgroundColor: '#4caf50',
  },
  buttonBubbleDark: {
    backgroundColor: '#388e3c',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  settingsToggleContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  settingsMenu: {
    position: 'absolute',
    top: 90, // slightly below gear icon
    right: 20,
    zIndex: 20,
    width: 220,
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
});
