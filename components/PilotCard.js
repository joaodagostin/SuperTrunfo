import { Image, StyleSheet, Text, View } from "react-native";

export default function PilotCard({ pilot }) {
  return (
    <View style={styles.card}>
      <Image source={pilot.image} style={styles.image} />

      <Text style={styles.name}>{pilot.name}</Text>
      <Text style={styles.description}>{pilot.description}</Text>

      <Text style={styles.info}>Equipe: {pilot.team}</Text>
      <Text style={styles.info}>País: {pilot.country}</Text>

      <Text style={styles.stars}>
        {"⭐".repeat(pilot.stars)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e1e1e",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  description: {
    color: "#ccc",
    textAlign: "center",
  },
  info: {
    color: "#fff",
  },
  stars: {
    marginTop: 10,
  },
});