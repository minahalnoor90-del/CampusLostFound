import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

export default function SettingsScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Settings</Text>

      <Text style={styles.subtitle}>
        Campus Lost & Found App Settings
      </Text>

      <View style={styles.card}>
        <Text style={styles.option}>App Name</Text>
        <Text>Campus Lost & Found</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.option}>Version</Text>
        <Text>1.0.0</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.option}>About</Text>
        <Text>Find and report lost campus items.</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#173B63',
    marginTop: 25,
    marginBottom: 10,
  },
  subtitle: {
    color: '#555',
    marginBottom: 25,
  },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 10,
    marginBottom: 15,
  },
  option: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#173B63',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#173B63',
    padding: 15,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});