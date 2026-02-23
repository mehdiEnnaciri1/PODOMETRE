import { useState, useEffect } from "react";
import { Link, router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, Image, Platform, Alert } from "react-native";

import { CustomButton, FormField } from "../../components";
import { updateRecovery } from "../../lib/appwrite";
import logoImg from "../../assets/images/logo.png";

const showAlert = (title, message) => {
  if (Platform.OS === "web" && typeof window !== "undefined") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

const ResetPassword = () => {
  const params = useLocalSearchParams();
  const [userId, setUserId] = useState(params?.userId ?? "");
  const [secret, setSecret] = useState(params?.secret ?? "");
  const [password, setPassword] = useState("");
  const [passwordAgain, setPasswordAgain] = useState("");
  const [loading, setLoading] = useState(false);
  const isWeb = Platform.OS === "web";

  useEffect(() => {
    if (isWeb && typeof window !== "undefined" && window.location?.search) {
      const search = new URLSearchParams(window.location.search);
      setUserId(search.get("userId") ?? "");
      setSecret(search.get("secret") ?? "");
    }
  }, [isWeb]);

  const handleSubmit = async () => {
    if (!password || !passwordAgain) {
      showAlert("Erreur", "Remplis les deux champs mot de passe.");
      return;
    }
    if (password !== passwordAgain) {
      showAlert("Erreur", "Les deux mots de passe ne correspondent pas.");
      return;
    }
    if (password.length < 8) {
      showAlert("Erreur", "Le mot de passe doit faire au moins 8 caractères.");
      return;
    }
    if (!userId || !secret) {
      showAlert(
        "Erreur",
        "Lien invalide ou expiré. Redemande un lien depuis « Mot de passe oublié »."
      );
      return;
    }
    setLoading(true);
    try {
      await updateRecovery(userId, secret, password, passwordAgain);
      showAlert("Succès", "Mot de passe mis à jour. Tu peux te connecter.");
      router.replace("/sign-in");
    } catch (err) {
      showAlert("Erreur", err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  };

  const hasParams = !!userId && !!secret;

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
            Nouveau mot de passe
          </Text>

          {!hasParams ? (
            <Text
              className="text-gray-100 mt-2"
              style={isWeb ? { color: "#CDCDE0", marginTop: 8 } : undefined}
            >
              Ce lien est invalide ou a expiré. Va sur « Mot de passe oublié » et
              demande un nouveau lien.
            </Text>
          ) : (
            <>
              <FormField
                title="Nouveau mot de passe"
                value={password}
                handleChangeText={setPassword}
                otherStyles="mt-7"
                placeholder="Min. 8 caractères"
              />
              <FormField
                title="Confirmer le mot de passe"
                value={passwordAgain}
                handleChangeText={setPasswordAgain}
                otherStyles="mt-7"
                placeholder="Même mot de passe"
              />
              <CustomButton
                title="Enregistrer le mot de passe"
                handlePress={handleSubmit}
                containerStyles="mt-7"
                isLoading={loading}
              />
            </>
          )}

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

export default ResetPassword;
