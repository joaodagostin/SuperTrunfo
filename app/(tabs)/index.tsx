import { ScrollView, StyleSheet } from "react-native";
import PilotCard from "../../components/PilotCard";
import pilots from "../../data/pilots";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {pilots.map((pilot) => (
        <PilotCard key={pilot.id} pilot={pilot} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#121212",
    padding: 10,
  },
});