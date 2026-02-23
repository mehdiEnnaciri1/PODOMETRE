import { StatusBar } from "expo-status-bar";
import { Redirect, router, Link } from "expo-router";
import { View, Text, Image, ScrollView, Platform, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CustomButton, Loader } from "../components";
import { useGlobalContext } from "../context/GlobalProvider";

import logoImg from "../assets/images/logo.png";
import cardsImg from "../assets/images/cards.png";
import pathImg from "../assets/images/path.png";

const Welcome = () => {
  const { loading, isLogged } = useGlobalContext();

  if (!loading && isLogged) return <Redirect href="/home" />;

  const isWeb = Platform.OS === "web";

  const content = (
    <View style={styles.inner}>
      <Image source={logoImg} style={styles.logo} resizeMode="contain" />
      <Image source={cardsImg} style={styles.cards} resizeMode="contain" />

      <View style={styles.titleWrap}>
        <Text style={styles.title}>
          <Text style={styles.titleAccent}>Pedometer</Text>
        </Text>
        <Image source={pathImg} style={styles.pathImg} resizeMode="contain" />
      </View>

      <Text style={styles.subtitle}>Take your step to health</Text>

      <View style={styles.buttons}>
        <CustomButton
          title="Se connecter avec email"
          handlePress={() => router.push("/sign-in")}
          containerStyles="w-full"
        />
        <View style={{ height: 12 }} />
        <CustomButton
          title="Créer un compte"
          handlePress={() => router.push("/sign-up")}
          containerStyles="w-full"
          variant="outline"
        />
      </View>

      <View style={styles.links}>
        <Text style={styles.linkText}>Déjà un compte ?</Text>
        <Link href="/sign-in" asChild>
          <TouchableOpacity>
            <Text style={styles.linkBtn}>Connexion</Text>
          </TouchableOpacity>
        </Link>
        <Text style={styles.linkText}> · </Text>
        <Text style={styles.linkText}>Pas de compte ?</Text>
        <Link href="/sign-up" asChild>
          <TouchableOpacity>
            <Text style={styles.linkBtn}>S'inscrire</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.screen, isWeb && styles.screenWeb]}>
      <Loader isLoading={loading} />
      {isWeb ? (
        <View style={styles.scrollWeb}>
          <View style={styles.scrollContentWeb}>
            {content}
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent} style={styles.scroll}>
          <View style={styles.centerWrap}>{content}</View>
        </ScrollView>
      )}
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 24,
  },
  scrollWeb: {
    flex: 1,
    minHeight: "100vh",
    overflow: "auto",
  },
  scrollContentWeb: {
    minHeight: "100vh",
    paddingVertical: 24,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  centerWrap: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  inner: {
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
  },
  logo: { width: 130, height: 84 },
  cards: {
    width: "100%",
    maxWidth: 380,
    height: 298,
    marginTop: 8,
  },
  titleWrap: {
    marginTop: 24,
    position: "relative",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
  },
  titleAccent: { color: "#FF8E01" },
  pathImg: {
    width: 136,
    height: 15,
    position: "absolute",
    bottom: -8,
    right: -32,
  },
  subtitle: {
    fontSize: 15,
    color: "#CDCDE0",
    marginTop: 24,
    textAlign: "center",
    lineHeight: 22,
  },
  buttons: {
    width: "100%",
    marginTop: 28,
  },
  links: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 20,
    gap: 4,
  },
  linkText: { fontSize: 14, color: "#CDCDE0" },
  linkBtn: { color: "#FF9C01", fontWeight: "600", fontSize: 14 },
});

export default Welcome;
