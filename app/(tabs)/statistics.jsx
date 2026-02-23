import { Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet } from "react-native";

const Statistics = () => {
  const isWeb = Platform.OS === "web";

  return (
    <SafeAreaView style={[styles.screen, isWeb && styles.screenWeb]}>
      <View style={[styles.container, isWeb && styles.containerWeb]}>
        <Text style={styles.title}>Statistiques</Text>
        <Text style={styles.subtitle}>
          Tes statistiques et historique apparaîtront ici.
        </Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pas encore de données</Text>
          <Text style={styles.cardText}>
            Continue à utiliser l’app pour voir tes stats.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#161622",
    paddingHorizontal: 16,
  },
  screenWeb: { minHeight: "100vh" },
  container: { paddingTop: 24 },
  containerWeb: { maxWidth: 560, alignSelf: "center", width: "100%" },
  title: { fontSize: 22, fontWeight: "600", color: "#ffffff" },
  subtitle: { fontSize: 15, color: "#CDCDE0", marginTop: 8 },
  card: {
    marginTop: 32,
    backgroundColor: "#1E1E2D",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#232533",
  },
  cardTitle: { fontSize: 16, fontWeight: "500", color: "#CDCDE0" },
  cardText: { fontSize: 14, color: "rgba(205,205,224,0.9)", marginTop: 8 },
});

export default Statistics;
