import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  title: string;
  description: string;
}

export const Card = ({ title, description }: Props) => (
  <View style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.description}>{description}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    elevation: 3,
    marginVertical: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  description: {
    marginTop: 8,
    fontSize: 14,
    color: "#555",
  },
});
