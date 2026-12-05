import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import MenuCard from '../components/MenuCard';

const MENU_ITEMS = [
  { id: '1', name: 'Chicken Biryani', price: 250, details: 'Spicy single plate with raita' },
  { id: '2', name: 'Zinger Burger', price: 320, details: 'Crispy chicken fillet with cheese' },
  { id: '3', name: 'Masala Fries', price: 120 },
  { id: '4', name: 'Doodh Patti Chai', price: 80, details: 'Strong traditional tea' },
  { id: '5', name: 'Cold Coffee', price: 180 },
];

export default function MenuScreen() {
  const [itemCount, setItemCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const handleSelectItem = (price) => {
    setItemCount(itemCount + 1);
    setTotalPrice(totalPrice + price);
  };

  const handleClear = () => {
    setItemCount(0);
    setTotalPrice(0);
  };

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
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleSelectItem(item.price)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items found</Text>
        }
      />

      <View style={styles.summaryBox}>
        <Text style={styles.summaryText}>Items: {itemCount}</Text>
        <Text style={styles.summaryText}>Total: Rs. {totalPrice}</Text>

        <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
          <Text style={styles.clearButtonText}>Clear Order</Text>
        </TouchableOpacity>
      </View>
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
  emptyText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#888',
    marginTop: 40,
  },
  summaryBox: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#4CAF50',
    marginTop: 10,
  },
  summaryText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 4,
  },
  clearButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});