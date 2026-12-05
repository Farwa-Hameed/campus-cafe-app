import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>
        {details ? details : 'No details yet'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#A5D6A7',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginTop: 4,
  },
  details: {
    fontSize: 14,
    color: '#666666',
    marginTop: 6,
    fontStyle: 'italic',
  },
});