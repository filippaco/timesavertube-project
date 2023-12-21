import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get } from "firebase/database";

import firebaseConfig from "/src/firebaseConfig.js";

// Initialize Firebase app and get database reference
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Specify the path in the database
const PATH = "group27";
const rf = ref(db, PATH);

// Convert model to a format suitable for Firebase persistence
function modelToPersistence(model) {
  return {
    generatedText: model.textBody || "" // Use a default value to avoid undefined
  };
}

// Convert persisted data back to model format
function persistenceToModel(persistedData, model) {
  // creating a new object with the updated values
  const newModel = { ...model, textBody: persistedData?.generatedText || "" };
  return newModel; // No need for Promise.resolve here since it's synchronous
}

// Save the model to Firebase
function saveToFirebase(model) {
  if (model) {
    return set(rf, modelToPersistence(model));
  } else {
    return Promise.reject(new Error("Model is not ready"));
  }
}

// Read data from Firebase and convert it to model format
function readFromFirebase() {
  return get(rf).then(snapshot => {
    // Convert the data from Firebase format back to the model format
    const data = snapshot.val();
    console.log(data.generatedText);
    return data.generatedText;
  });
}

// Function to subscribe to Firebase updates and handle saving to Firebase
function connectToFirebase(model, watchFunction) {
  // Read data from Firebase when connecting
  readFromFirebase(model).then(updatedModel => {
    // Update the model with the data from Firebase
    Object.assign(model, updatedModel);
    // Call the provided watchFunction with the updated model
    watchFunction(model);
  });

  // Define what happens when changes are detected
  function checkACB() {
    // Check for changes and handle them as necessary
  }

  // Define what happens when saving is required
  function saveACB() {
    return saveToFirebase(model);
  }

  // Call the provided watchFunction with the above callbacks
  watchFunction(checkACB, saveACB);
}

// Export functions for external usage
export { modelToPersistence, persistenceToModel, saveToFirebase, readFromFirebase };
