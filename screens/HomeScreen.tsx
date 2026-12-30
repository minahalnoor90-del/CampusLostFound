import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

type Item = {
  id: string;
  title: string;
  location: string;
  type: 'Lost' | 'Found';
};

export default function HomeScreen({ navigation }: any) {
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState<'Lost' | 'Found'>('Lost');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const savedItems = await AsyncStorage.getItem('campusItems');

      if (savedItems !== null) {
        setItems(JSON.parse(savedItems));
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to load items.');
    }
  };

  const saveItems = async (updatedItems: Item[]) => {
    try {
      await AsyncStorage.setItem(
        'campusItems',
        JSON.stringify(updatedItems)
      );
      setItems(updatedItems);
    } catch (error) {
      Alert.alert('Error', 'Unable to save items.');
    }
  };

  const addItem = () => {
    if (title.trim() === '' || location.trim() === '') {
      Alert.alert('Missing Information', 'Please enter item name and location.');
      return;
    }

    const newItem: Item = {
      id: Date.now().toString(),
      title: title.trim(),
      location: location.trim(),
      type: type,
    };

    saveItems([newItem, ...items]);

    setTitle('');
    setLocation('');

    Alert.alert('Success', 'Item added successfully!');
  };

  const deleteItem = (id: string) => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedItems = items.filter(item => item.id !== id);
            saveItems(updatedItems);
          },
        },
      ]
    );
  };

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.location.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.itemCard}>
      <Text style={styles.itemTitle}>{item.title}</Text>

      <Text style={styles.itemInfo}>
        Location: {item.location}
      </Text>

      <Text style={styles.itemInfo}>
        Status: {item.type}
      </Text>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteItem(item.id)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.listContent}
      data={filteredItems}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      ListHeaderComponent={
        <View>
          <Text style={styles.heading}>Campus Lost & Found</Text>

          <Text style={styles.subtitle}>
            Report and find lost items on campus
          </Text>

          <Text style={styles.label}>Item Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter item name"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Location</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter location"
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.sectionLabel}>
            Select Item Type
          </Text>

          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'Lost' && styles.selectedType,
              ]}
              onPress={() => setType('Lost')}
            >
              <Text style={styles.typeText}>Lost</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'Found' && styles.selectedType,
              ]}
              onPress={() => setType('Found')}
            >
              <Text style={styles.typeText}>Found</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={addItem}
          >
            <Text style={styles.addButtonText}>Add Item</Text>
          </TouchableOpacity>

          <View style={styles.navigationButtons}>
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => navigation.navigate('LostItems')}
            >
              <Text style={styles.navButtonText}>
                View Lost Items
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.navButton}
              onPress={() => navigation.navigate('FoundItems')}
            >
              <Text style={styles.navButtonText}>
                View Found Items
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.settingsButtonText}>
              Open Settings
            </Text>
          </TouchableOpacity>

          <TextInput
            style={styles.searchInput}
            placeholder="Search items..."
            value={search}
            onChangeText={setSearch}
          />

          <Text style={styles.savedHeading}>Saved Items</Text>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.emptyText}>
          No items found.
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FF',
  },

  listContent: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2457C5',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#687386',
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
  },

  sectionLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333333',
  },

  typeContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },

  typeButton: {
    flex: 1,
    backgroundColor: '#DCE5F5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  selectedType: {
    backgroundColor: '#2457C5',
  },

  typeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  addButton: {
    backgroundColor: '#2457C5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  navigationButtons: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },

  navButton: {
    flex: 1,
    backgroundColor: '#2457C5',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  navButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },

  settingsButton: {
    backgroundColor: '#2457C5',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },

  settingsButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
  },

  savedHeading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2457C5',
    marginBottom: 15,
  },

  itemCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },

  itemTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2457C5',
    marginBottom: 10,
  },

  itemInfo: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 8,
  },

  deleteButton: {
    backgroundColor: '#DC3545',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  deleteText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  emptyText: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 16,
    marginTop: 15,
  },
});