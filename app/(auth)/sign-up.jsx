import { useState } from "react";
import { Link, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, Dimensions, Alert, Image, Platform, TouchableOpacity } from "react-native";

import { createUser } from "../../lib/appwrite";
import { CustomButton, FormField } from "../../components";
import { useGlobalContext } from "../../context/GlobalProvider";
import logoImg from "../../assets/images/logo.png";

const GENDER_OPTIONS = [
  { value: "male", label: "Homme" },
  { value: "female", label: "Femme" },
  { value: "other", label: "Autre" },
];

const showAlert = (title, message) => {
  if (Platform.OS === "web" && typeof window !== "undefined") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

const SignUp = () => {
  const { setUser, setIsLogged } = useGlobalContext();

  const [isSubmitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    gender: "other",
  });

  const submit = async () => {
    if (!form.username?.trim() || !form.email?.trim() || !form.password?.trim()) {
      showAlert("Erreur", "Veuillez remplir tous les champs (nom, email, mot de passe)");
      return;
    }

    setSubmitting(true);
    try {
      const result = await createUser(form.email.trim(), form.password, form.username.trim(), form.gender);
      setUser(result);
      setIsLogged(true);

      showAlert("Succès", "Compte créé. Redirection...");
      router.replace("/home");
    } catch (error) {
      const msg = error?.message ?? String(error);
      showAlert("Erreur", msg);
    } finally {
      setSubmitting(false);
    }
  };

  const isWeb = Platform.OS === "web";

  return (
    <SafeAreaView className="bg-primary h-full" style={isWeb ? { minHeight: "100vh", backgroundColor: "#161622" } : undefined}>
      <ScrollView contentContainerStyle={isWeb ? { minHeight: "100vh", paddingVertical: 40 } : undefined}>
        <View
          className="w-full flex justify-center h-full px-4 my-6"
          style={{
            minHeight: isWeb ? undefined : Dimensions.get("window").height - 100,
            ...(isWeb ? { maxWidth: 420, width: "100%", alignSelf: "center", paddingVertical: 24 } : {}),
          }}
        >
          <Image
            source={logoImg}
            resizeMode="contain"
            className="w-[115px] h-[34px]"
            style={isWeb ? { width: 115, height: 34 } : undefined}
          />

          <Text style={{ fontSize: 22, fontWeight: "600", color: "#ffffff", marginTop: 32, marginBottom: 8 }}>
            Créer un compte Pedometer
          </Text>

          <FormField
            title="Nom d'utilisateur"
            value={form.username}
            handleChangeText={(e) => setForm({ ...form, username: e })}
            otherStyles="mt-10"
          />

          <FormField
            title="Email"
            value={form.email}
            handleChangeText={(e) => setForm({ ...form, email: e })}
            otherStyles="mt-7"
            keyboardType="email-address"
            placeholder="exemple@email.com"
          />

          <View style={{ marginTop: 28 }}>
            <Text style={{ color: "#CDCDE0", fontSize: 14, fontWeight: "500", marginBottom: 8 }}>
              Genre
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {GENDER_OPTIONS.map((opt) => {
                const selected = form.gender === opt.value;
                return (
                  <TouchableOpacity
                    key={opt.value}
                    onPress={() => setForm({ ...form, gender: opt.value })}
                    style={{
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      borderRadius: 12,
                      backgroundColor: selected ? "#FF9C01" : "#1E1E2D",
                      borderWidth: 2,
                      borderColor: selected ? "#FF9C01" : "#232533",
                    }}
                  >
                    <Text style={{ color: selected ? "#161622" : "#CDCDE0", fontWeight: selected ? "600" : "500" }}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <FormField
            title="Mot de passe"
            value={form.password}
            handleChangeText={(e) => setForm({ ...form, password: e })}
            otherStyles="mt-7"
          />

          <CustomButton
            title="Créer mon compte"
            handlePress={submit}
            containerStyles="mt-7"
            isLoading={isSubmitting}
          />

          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", marginTop: 24, gap: 6 }}>
            <Text style={{ color: "#CDCDE0", fontSize: 15 }}>Déjà un compte ?</Text>
            <Link href="/sign-in">
              <Text style={{ color: "#FF9C01", fontSize: 15, fontWeight: "600" }}>Se connecter</Text>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUp;