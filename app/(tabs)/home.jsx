import { useState } from "react";
import { Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ScrollView,
  View,
  Text,
  Image,
  RefreshControl,
  StyleSheet,
} from "react-native";
import CircularProgress from "react-native-circular-progress-indicator";
import { StatusBar } from "expo-status-bar";

import { images } from "../../constants";
import useAppwrite from "../../lib/useAppwrite";
import { getAllPosts, getLatestPosts } from "../../lib/appwrite";
import { useGlobalContext } from "../../context/GlobalProvider";

const cardStyle = {
  backgroundColor: "#1E1E2D",
  borderRadius: 16,
  padding: 20,
  borderWidth: 1,
  borderColor: "#232533",
};

const Home = () => {
  const { user } = useGlobalContext();
  const { data: posts, refetch } = useAppwrite(getAllPosts);
  const { data: latestPosts } = useAppwrite(getLatestPosts);
  const [refreshing, setRefreshing] = useState(false);
  const [progressValue, setProgressValue] = useState(85);
  const isWeb = Platform.OS === "web";

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const displayName = user?.username || "Utilisateur";

  return (
    <SafeAreaView
      style={[styles.screen, isWeb && styles.screenWeb]}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, isWeb && styles.scrollContentWeb]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF9C01" />
        }
      >
        <View style={[styles.container, isWeb && styles.containerWeb]}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Bon retour,</Text>
              <Text style={styles.name}>{displayName}</Text>
            </View>
            <Image
              source={images.logoSmall}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* Carte objectif */}
          <View style={[styles.card, cardStyle]}>
            <Text style={styles.cardTitle}>Ton objectif du jour</Text>
            <View style={styles.progressWrap}>
              <CircularProgress
                radius={isWeb ? 70 : 90}
                value={progressValue}
                textColor="#161622"
                fontSize={isWeb ? 18 : 20}
                valueSuffix="%"
                activeStrokeColor="#FF9C01"
                inActiveStrokeColor="#2ecc71"
                inActiveStrokeOpacity={0.2}
                inActiveStrokeWidth={6}
                duration={3000}
                onAnimationComplete={() => setProgressValue(50)}
              />
            </View>
          </View>

          {/* Activité récente */}
          <View style={[styles.card, cardStyle]}>
            <Text style={styles.cardTitle}>Activité récente</Text>
            <Text style={styles.cardSubtext}>Aucune activité pour le moment.</Text>
          </View>
        </View>
      </ScrollView>
      <StatusBar backgroundColor="#161622" style="light" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#161622",
  },
  screenWeb: {
    minHeight: "100vh",
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24 },
  scrollContentWeb: { paddingBottom: 32 },
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  containerWeb: {
    maxWidth: 560,
    alignSelf: "center",
    width: "100%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  greeting: {
    color: "#CDCDE0",
    fontSize: 14,
    fontWeight: "500",
  },
  name: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "600",
    marginTop: 2,
  },
  logo: {
    width: 36,
    height: 40,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    color: "#CDCDE0",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 16,
  },
  cardSubtext: {
    color: "rgba(205,205,224,0.9)",
    fontSize: 14,
  },
  progressWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Home;
