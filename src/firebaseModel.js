import { initializeApp } from "firebase/app";
import { getDatabase, ref, get, set} from "/src/teacherFirebase.js";

import firebaseConfig from "/src/firebaseConfig.js";
import { getMenuDetails } from "./dishSource";

const app= initializeApp(firebaseConfig)
const db= getDatabase(app)

const PATH="group27";
const rf = ref(db, PATH)

//set(ref(db, PATH+"/test"), "dummy");


function modelToPersistence(model) {


    return{
  
    }
}

function persistenceToModel(data,model){
    
    if (!data) {
    //default data
    return Promise.resolve(model);
    }    

}


function saveToFirebase(model) {
    if (model.ready) {
        return set(rf, modelToPersistence(model)); 
    } 
}


function readFromFirebase(model) {
    model.ready = false;

    function getDataACB(snapshot) {
            return persistenceToModel(snapshot.val(), model);
        }
    function modelReadyACB() {
                model.ready = true;
            }

    return get(rf).then(getDataACB).then(modelReadyACB)
}


// Function to subscribe to Firebase updates
export default function connectToFirebase(model, watchFunction) {
    readFromFirebase(model);

    function checkACB() { 
        //TO DO
    }
    
    function saveACB(){
        return saveToFirebase(model);
    }
    
    watchFunction(checkACB, saveACB)
}


// Remember to uncomment the following line:
export { modelToPersistence, persistenceToModel, saveToFirebase, readFromFirebase}
