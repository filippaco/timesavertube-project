import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get } from "firebase/database";

import firebaseConfig from "/src/firebaseConfig.js";

// Initialize Firebase app and get database reference
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Specify the path in the database
const PATH = "group27";
const rf = ref(db, PATH);

// Write data to the specified path in the database
set(ref(db, `${PATH}/test`), "Testing connection")
  .then(() => console.log("Data written to Firebase"))
  .catch((error) => console.error("Error writing to Firebase", error));

// Convert model to a format suitable for Firebase persistence
function modelToPersistence(model) {
  // Transform the model here as needed before saving to Firebase
  return {
    // Example transformation
    // title: model.title,
    // content: model.content,
  };
}

// Convert persisted data back to model format
function persistenceToModel(data, model) {
  if (!data) {
    // If there's no data, return the default model
    return Promise.resolve(model);
  } else {
    // Transform the data from Firebase format back to the model format
    // Example: model.title = data.title;
    return Promise.resolve(model);
  }
}

// Save the model to Firebase
function saveToFirebase(model) {
  if (model.ready) {
    // Convert the model to persistence format and save it to Firebase
    return set(rf, modelToPersistence(model));
  } else {
    return Promise.reject(new Error("Model is not ready"));
  }
}

// Read data from Firebase and convert it to model format
function readFromFirebase(model) {
  model.ready = false; // Set the model as not ready before reading

  // Function to handle the data after reading from Firebase
  function getDataACB(snapshot) {
    return persistenceToModel(snapshot.val(), model);
  }

  // Function to mark the model as ready after the data is read and processed
  function modelReadyACB() {
    model.ready = true;
  }

  // Read the data from Firebase, process it, and then mark the model as ready
  return get(rf).then(getDataACB).then(modelReadyACB);
}

// Function to subscribe to Firebase updates and handle saving to Firebase
export default function connectToFirebase(model, watchFunction) {
  // Read data from Firebase when connecting
  readFromFirebase(model);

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
