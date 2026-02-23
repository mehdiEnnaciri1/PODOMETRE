import { Platform } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Image, FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";

import { icons } from "../../constants";
import useAppwrite from "../../lib/useAppwrite";
import { getUserPosts, signOut } from "../../lib/appwrite";
import { useGlobalContext } from "../../context/GlobalProvider";
import { EmptyState, InfoBox, VideoCard } from "../../components";

const Profile = () => {
  const { user, setUser, setIsLogged } = useGlobalContext();
  const { data: posts } = useAppwrite(() => (user?.$id ? getUserPosts(user.$id) : Promise.resolve([])));

  const logout = async () => {
    await signOut();
    setUser(null);
    setIsLogged(false);
    router.replace("/sign-in");
  };

  const isWeb = Platform.OS === "web";
  const safeUser = user ?? {};
  const postsList = posts ?? [];

  return (
    <SafeAreaView style={[styles.screen, isWeb && styles.screenWeb]}>
      <FlatList
        data={postsList}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => (
          <VideoCard
            title={item.title}
            thumbnail={item.thumbnail}
            video={item.video}
            creator={item.creator?.username ?? ""}
            avatar={item.creator?.avatar}
          />
        )}
        ListEmptyComponent={() => (
          <EmptyState
            title="Aucune vidéo"
            subtitle="Tes publications apparaîtront ici."
          />
        )}
        ListHeaderComponent={() => (
          <View style={[styles.header, isWeb && styles.headerWeb]}>
            <TouchableOpacity onPress={logout} style={styles.logoutBtn} activeOpacity={0.7}>
              <Image source={icons.logout} style={styles.logoutIcon} resizeMode="contain" />
            </TouchableOpacity>

            <View style={styles.avatarWrap}>
              {safeUser.avatar ? (
                <Image
                  source={{ uri: safeUser.avatar }}
                  style={styles.avatarImg}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.avatarLetter}>
                  {(safeUser.username || "?")[0].toUpperCase()}
                </Text>
              )}
            </View>

            <InfoBox
              title={safeUser.username ?? "Utilisateur"}
              containerStyles="mt-5"
              titleStyles="text-lg"
            />

            <View style={styles.stats}>
              <InfoBox
                title={String(postsList.length)}
                subtitle="Publications"
                titleStyles="text-xl"
                containerStyles="mr-10"
              />
              <InfoBox title="—" subtitle="Abonnés" titleStyles="text-xl" />
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#161622",
  },
  screenWeb: { minHeight: "100vh" },
  header: {
    width: "100%",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 48,
    paddingHorizontal: 16,
  },
  headerWeb: { maxWidth: 560, alignSelf: "center" },
  logoutBtn: { alignSelf: "flex-end", marginBottom: 24, padding: 4 },
  logoutIcon: { width: 24, height: 24, tintColor: "#CDCDE0" },
  avatarWrap: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: "#1E1E2D",
    borderWidth: 2,
    borderColor: "#232533",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImg: { width: "100%", height: "100%" },
  avatarLetter: {
    fontSize: 28,
    fontWeight: "600",
    color: "#FF9C01",
  },
  stats: { flexDirection: "row", marginTop: 20, gap: 40 },
});

export default Profile;
