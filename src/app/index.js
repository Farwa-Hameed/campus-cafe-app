import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';

const MENU_ITEMS = [
  { id: '1', name: 'Chicken Biryani', price: 250, details: 'Spicy single plate with raita' },
  { id: '2', name: 'Zinger Burger', price: 320, details: 'Crispy chicken fillet with cheese' },
  { id: '3', name: 'Masala Fries', price: 120 },
  { id: '4', name: 'Doodh Patti Chai', price: 80, details: 'Strong traditional tea' },
  { id: '5', name: 'Cold Coffee', price: 180 },
];

export default function MenuScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.cafeTitle}>GCUF Campus Cafe</Text>

      <Text style={styles.countText}>
        {MENU_ITEMS.length} items on the menu
      </Text>

      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.simpleRow}>
            <Text style={styles.itemText}>{item.name} - Rs. {item.price}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items found</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F9F4',
    padding: 20,
    paddingTop: 45,
  },
  cafeTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1B5E20',
    textAlign: 'center',
    marginBottom: 8,
  },
  countText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#388E3C',
    marginBottom: 15,
  },
  simpleRow: {
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 10,
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#888',
    marginTop: 40,
  },
});