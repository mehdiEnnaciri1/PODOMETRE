/**
 * Script pour créer un compte utilisateur dans Appwrite (même config que l'app).
 * Usage: node scripts/create-account.js
 *
 * Compte créé: mehdi@gmail.com / mehdi.2002
 */

const { Client, Account, Avatars, Databases, ID } = require("appwrite");

const config = {
  endpoint: "https://cloud.appwrite.io/v1",
  projectId: "662e4b5a002ddc33f030",
  platform: "com.jsm.aora",
  databaseId: "662e4efa0038262282c1",
  userCollectionId: "662e4f2c0026d2fd636e",
};

// Compte de test pour connexion directe
const EMAIL = "login@pedometer.app";
const PASSWORD = "Login1234";
const USERNAME = "login";
const GENDER = "other";

async function main() {
  const client = new Client()
    .setEndpoint(config.endpoint)
    .setProject(config.projectId);

  const account = new Account(client);
  const avatars = new Avatars(client);
  const databases = new Databases(client);

  try {
    console.log("Création du compte", EMAIL, "...");
    const newAccount = await account.create(
      ID.unique(),
      EMAIL,
      PASSWORD,
      USERNAME
    );
    const accountId = newAccount.$id ?? (await account.get()).$id;
    console.log("Compte Auth créé:", accountId);

    const avatarUrl = avatars.getInitials(USERNAME);
    console.log("Création du document utilisateur en base...");

    const newUser = await databases.createDocument(
      config.databaseId,
      config.userCollectionId,
      ID.unique(),
      {
        accountId: accountId,
        email: EMAIL,
        username: USERNAME,
        avatar: avatarUrl,
        gender: GENDER,
        tall: "170",
        weight: "70",
      }
    );
    console.log("Document utilisateur créé:", newUser.$id);
    console.log("\nSuccès. Tu peux te connecter avec:");
    console.log("  Email:", EMAIL);
    console.log("  Mot de passe:", PASSWORD);
  } catch (err) {
    console.error("Erreur:", err.message || err);
    process.exit(1);
  }
}

main();
