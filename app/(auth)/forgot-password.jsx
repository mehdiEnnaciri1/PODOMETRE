import { useState } from "react";
import { Link, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, Image, Platform, Alert } from "react-native";

import { CustomButton, FormField } from "../../components";
import { createRecovery } from "../../lib/appwrite";
import logoImg from "../../assets/images/logo.png";

const showAlert = (title, message) => {
  if (Platform.OS === "web" && typeof window !== "undefined") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const isWeb = Platform.OS === "web";

  const handleSend = async () => {
    if (!email?.trim()) {
      showAlert("Erreur", "Indique ton adresse email.");
      return;
    }
    setLoading(true);
    try {
      const baseUrl =
        isWeb && typeof window !== "undefined"
          ? window.location.origin
          : "https://localhost";
      const redirectUrl = `${baseUrl}/reset-password`;
      await createRecovery(email.trim(), redirectUrl);
      showAlert(
        "Email envoyé",
        "Si un compte existe avec cette adresse, tu recevras un email avec un lien pour réinitialiser ton mot de passe. Pense à vérifier les spams."
      );
      router.back();
    } catch (err) {
      showAlert("Erreur", err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      className="bg-primary h-full"
      style={isWeb ? { minHeight: "100vh", backgroundColor: "#161622" } : undefined}
    >
      <ScrollView
        contentContainerStyle={
          isWeb ? { minHeight: "100vh", paddingVertical: 40 } : undefined
        }
      >
        <View
          style={{
            maxWidth: 420,
            width: "100%",
            alignSelf: "center",
            padding: 16,
            paddingVertical: 24,
          }}
        >
          <Image
            source={logoImg}
            resizeMode="contain"
            style={{ width: 115, height: 34 }}
          />
          <Text
            className="text-2xl font-semibold text-white mt-10"
            style={isWeb ? { fontSize: 22, marginTop: 32, color: "#fff" } : undefined}
          >
            Mot de passe oublié
          </Text>
          <Text
            className="text-gray-100 mt-2"
            style={isWeb ? { color: "#CDCDE0", marginTop: 8 } : undefined}
          >
            Saisis ton email. On t’enverra un lien pour réinitialiser ton mot de passe.
          </Text>

          <FormField
            title="Email"
            value={email}
            handleChangeText={setEmail}
            otherStyles="mt-7"
            keyboardType="email-address"
            placeholder="exemple@email.com"
          />

          <CustomButton
            title="Envoyer le lien"
            handlePress={handleSend}
            containerStyles="mt-7"
            isLoading={loading}
          />

          <Link
            href="/sign-in"
            className="text-lg text-secondary font-psemibold mt-6"
            style={isWeb ? { color: "#FF9C01", marginTop: 24 } : undefined}
          >
            Retour à la connexion
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPassword;
