import { initializeApp } from "firebase/app";
import { getDatabase, ref, get, set} from "/src/teacherFirebase.js";

// Add relevant imports here 
import firebaseConfig from "/src/firebaseConfig.js";
import { getMenuDetails } from "./dishSource";

// Initialise firebase app, database, ref
const app= initializeApp(firebaseConfig)
const db= getDatabase(app)

const PATH="dinnerModel44";
const rf = ref(db, PATH)

//set(ref(db, PATH+"/test"), "dummy");


function modelToPersistence(model) {
    function getDishIdACB(dish){return dish.id}
    function sortACB(a,b){return a-b} 

    return{
        numberOfGuests: model.numberOfGuests,
        dishes: model.dishes.map(getDishIdACB).sort(sortACB),
        currentDish: model.currentDish
    }
}

function persistenceToModel(data,model){
    
    if (!data) {
    model.numberOfGuests = 2;
    return Promise.resolve(model);
    }    

    model.setNumberOfGuests(data?.numberOfGuests || 2);
    //model.dishes = data.dishes; 
    model.setCurrentDish(data?.currentDish);

    function saveToModelACB(dishes){model.dishes = dishes;}

    return getMenuDetails(data.dishes ?? []).then(saveToModelACB); 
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
        return [model.numberOfGuests, model.dishes, model.currentDish] };
        
    function saveACB(){
        return saveToFirebase(model);
    }
    
    watchFunction(checkACB, saveACB)
}


// Remember to uncomment the following line:
export { modelToPersistence, persistenceToModel, saveToFirebase, readFromFirebase}
