import { useState } from "react";
import { router } from "expo-router";
import { ResizeMode, Video } from "expo-av";
import * as DocumentPicker from "expo-document-picker";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  Alert,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  StyleSheet,
} from "react-native";

import { icons } from "../../constants";
import { createVideoPost } from "../../lib/appwrite";
import { CustomButton, FormField } from "../../components";
import { useGlobalContext } from "../../context/GlobalProvider";

const showAlert = (title, message) => {
  if (Platform.OS === "web" && typeof window !== "undefined") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

const Goals = () => {
  const { user } = useGlobalContext();
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    video: null,
    thumbnail: null,
    prompt: "",
  });
  const isWeb = Platform.OS === "web";

  const openPicker = async (selectType) => {
    const result = await DocumentPicker.getDocumentAsync({
      type:
        selectType === "image"
          ? ["image/png", "image/jpg"]
          : ["video/mp4", "video/gif"],
    });

    if (!result.canceled) {
      if (selectType === "image") {
        setForm({
          ...form,
          thumbnail: result.assets[0],
        });
      }

      if (selectType === "video") {
        setForm({
          ...form,
          video: result.assets[0],
        });
      }
    }
  };

  const submit = async () => {
    if (
      !form.prompt?.trim() ||
      !form.title?.trim() ||
      !form.thumbnail ||
      !form.video
    ) {
      showAlert("Erreur", "Remplis tous les champs (titre, vidéo, miniature, prompt).");
      return;
    }

    setUploading(true);
    try {
      await createVideoPost({
        ...form,
        userId: user.$id,
      });

      showAlert("Succès", "Publication enregistrée.");
      router.push("/home");
    } catch (error) {
      showAlert("Erreur", error?.message ?? String(error));
    } finally {
      setForm({
        title: "",
        video: null,
        thumbnail: null,
        prompt: "",
      });

      setUploading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.screen, isWeb && styles.screenWeb]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, isWeb && styles.scrollContentWeb]}
      >
        <Text style={styles.title}>Publier une vidéo</Text>

        <FormField
          title="Titre de la vidéo"
          value={form.title}
          placeholder="Un titre accrocheur..."
          handleChangeText={(e) => setForm({ ...form, title: e })}
          otherStyles="mt-10"
        />

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Vidéo</Text>
          <TouchableOpacity onPress={() => openPicker("video")}>
            {form.video ? (
              <Video
                source={{ uri: form.video.uri }}
                className="w-full h-64 rounded-2xl"
                useNativeControls
                resizeMode={ResizeMode.COVER}
                isLooping
              />
            ) : (
              <View style={styles.uploadBox}>
                <View style={styles.uploadBoxInner}>
                  <Image source={icons.upload} style={styles.uploadIcon} resizeMode="contain" />
                </View>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Image miniature</Text>
          <TouchableOpacity onPress={() => openPicker("image")}>
            {form.thumbnail ? (
              <Image
                source={{ uri: form.thumbnail.uri }}
                resizeMode="cover"
                className="w-full h-64 rounded-2xl"
              />
            ) : (
              <View style={styles.uploadBoxSmall}>
                <Image source={icons.upload} style={styles.uploadIconSmall} resizeMode="contain" />
                <Text style={styles.uploadText}>Choisir un fichier</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <FormField
          title="Prompt IA"
          value={form.prompt}
          placeholder="Le prompt utilisé pour la vidéo..."
          handleChangeText={(e) => setForm({ ...form, prompt: e })}
          otherStyles="mt-7"
        />

        <CustomButton
          title="Publier"
          handlePress={submit}
          containerStyles="mt-7"
          isLoading={uploading}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#161622" },
  screenWeb: { minHeight: "100vh" },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 24, paddingBottom: 32 },
  scrollContentWeb: { maxWidth: 560, alignSelf: "center", width: "100%" },
  title: { fontSize: 22, fontWeight: "600", color: "#ffffff", marginBottom: 8 },
  uploadBox: {
    width: "100%",
    height: 160,
    backgroundColor: "#1E1E2D",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#232533",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  uploadBoxInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: "#FF9C01",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  uploadIcon: { width: 28, height: 28, tintColor: "#CDCDE0" },
  uploadBoxSmall: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 56,
    backgroundColor: "#1E1E2D",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#232533",
  },
  uploadIconSmall: { width: 20, height: 20, tintColor: "#CDCDE0" },
  uploadText: { fontSize: 14, color: "#CDCDE0", fontWeight: "500" },
  section: { marginTop: 28 },
  sectionLabel: { fontSize: 14, fontWeight: "500", color: "#CDCDE0", marginBottom: 8 },
});

export default Goals;
