import { useState } from "react";
import { Link, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, Alert, Image, Platform, StyleSheet } from "react-native";

import { CustomButton, FormField } from "../../components";
import { getCurrentUser, signIn } from "../../lib/appwrite";
import { useGlobalContext } from "../../context/GlobalProvider";
import logoImg from "../../assets/images/logo.png";

const showAlert = (title, message) => {
  if (Platform.OS === "web" && typeof window !== "undefined") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

const SignIn = () => {
  const { setUser, setIsLogged } = useGlobalContext();
  const [isSubmitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async () => {
    if (!form.email?.trim() || !form.password?.trim()) {
      showAlert("Erreur", "Veuillez remplir l'email et le mot de passe");
      return;
    }
    setSubmitting(true);
    try {
      await signIn(form.email.trim(), form.password);
      const result = await getCurrentUser();
      setUser(result);
      setIsLogged(true);
      showAlert("Succès", "Connexion réussie");
      router.replace("/home");
    } catch (error) {
      showAlert("Erreur", error?.message ?? String(error));
    } finally {
      setSubmitting(false);
    }
  };

  const isWeb = Platform.OS === "web";

  return (
    <SafeAreaView style={[styles.screen, isWeb && styles.screenWeb]}>
      <ScrollView
        contentContainerStyle={[styles.scrollContent, isWeb && styles.scrollContentWeb]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.box, isWeb && styles.boxWeb]}>
          <Image source={logoImg} style={styles.logo} resizeMode="contain" />

          <Text style={styles.title}>Connexion à Pedometer</Text>

          <FormField
            title="Email"
            value={form.email}
            handleChangeText={(e) => setForm({ ...form, email: e })}
            otherStyles="mt-10"
            keyboardType="email-address"
            placeholder="exemple@email.com"
          />

          <FormField
            title="Mot de passe"
            value={form.password}
            handleChangeText={(e) => setForm({ ...form, password: e })}
            otherStyles="mt-7"
          />

          <Link href="/forgot-password" style={styles.forgotLink}>
            <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
          </Link>

          <CustomButton
            title="Se connecter"
            handlePress={submit}
            containerStyles="mt-7"
            isLoading={isSubmitting}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Pas encore de compte ?</Text>
            <Link href="/sign-up">
              <Text style={styles.footerLink}>S'inscrire</Text>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#161622",
  },
  screenWeb: { minHeight: "100vh" },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 40,
    paddingHorizontal: 16,
  },
  scrollContentWeb: { minHeight: "100vh", paddingVertical: 48 },
  box: {
    width: "100%",
    paddingVertical: 24,
  },
  boxWeb: {
    maxWidth: 420,
    alignSelf: "center",
  },
  logo: { width: 115, height: 34 },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#ffffff",
    marginTop: 32,
    marginBottom: 8,
  },
  forgotLink: { marginTop: 8 },
  forgotText: { color: "#FF9C01", fontSize: 14, fontWeight: "500" },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
    gap: 6,
  },
  footerText: { color: "#CDCDE0", fontSize: 15 },
  footerLink: { color: "#FF9C01", fontSize: 15, fontWeight: "600" },
});

export default SignIn;
