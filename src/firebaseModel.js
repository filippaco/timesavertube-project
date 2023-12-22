import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get } from "firebase/database";
import firebaseConfig from "/src/firebaseConfig.js";
import { auth } from '/src/firebaseConfig.js'; // Import auth from firebaseConfig


// Initialize Firebase app and get database reference
const app = initializeApp(firebaseConfig);

const db = getDatabase(app); // perhaps switch these two.

const PATH = "group27";
const rf = ref(db, PATH);

function modelToPersistence(model) {
  return {
    generatedText: model.textBody || "" 
  };
}

function persistenceToModel(persistedData, model) {
  const newModel = { ...model, textBody: persistedData?.generatedText || "" };
  return newModel; 
}

// Save the model to Firebase
function saveToFirebase(model) {
  const user = auth.currentUser;
  if (user && model) {
      const userPath = `users/${user.uid}`; // The path in firebase will be users/userid/content
      const dbRef = ref(db, userPath);

      return set(dbRef, model).then(() => {
          console.log("Data saved successfully for user:", user.uid);
      }).catch(error => {
          console.error("Error saving data:", error);
      });
  } else {
      return Promise.reject(new Error("User is not authenticated or model is not ready"));
  }
}

// Read data from Firebase and convert it to model format
function readFromFirebase() {
  const user = auth.currentUser;
  if (user) {
      const userPath = `users/${user.uid}`; // Path to user-specific data
      const dbRef = ref(db, userPath);

      return get(dbRef).then(snapshot => {
          if (snapshot.exists()) {
              // Convert the data from Firebase format back to the model format
              const data = snapshot.val();
              return data; // Return the entire data object
          } else {
              console.log("No data available for user:", user.uid);
              return null;
          }
      }).catch(error => {
          console.error("Error reading data from Firebase:", error);
          return null;
      });
  } else {
      console.error("User is not authenticated");
      return Promise.reject(new Error("User is not authenticated"));
  }
}

// Export functions for external usage
export { modelToPersistence, persistenceToModel, saveToFirebase, readFromFirebase };
