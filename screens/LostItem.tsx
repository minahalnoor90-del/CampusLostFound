import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LostItem() {

  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    loadLostItems();
  }, []);

  const loadLostItems = async () => {
    try {
      const data = await AsyncStorage.getItem('campusItems');

      if (data) {
        const allItems = JSON.parse(data);

        setItems(
          allItems.filter(
            (item: any) => item.type === 'Lost'
          )
        );
      }
    } catch (error) {
      console.log('Error loading lost items:', error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Lost Items
      </Text>

      <Text style={styles.subtitle}>
        Items reported as lost on campus
      </Text>

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.title}>
              {item.title}
            </Text>

            <Text style={styles.info}>
              Location: {item.location}
            </Text>

            <Text style={styles.status}>
              Status: Lost
            </Text>

          </View>

        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No lost items found.
          </Text>
        }
      />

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
    fontSize: 25,
    fontWeight: 'bold',
    color: '#2457C5',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DCE3EF',
  },

  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2457C5',
    marginBottom: 10,
  },

  info: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 8,
  },

  status: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#DC3545',
  },

  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 30,
    fontSize: 16,
  },

});