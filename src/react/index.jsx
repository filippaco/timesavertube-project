import {createRoot} from "react-dom/client";
import ReactRoot from "./ReactRoot";

import { observable, configure, reaction } from "mobx";
configure({ enforceActions: "never", }); 

import model from "../ourModel";
const reactiveModel= observable(model);

createRoot(document.getElementById('root'))
    .render(<ReactRoot model={reactiveModel}/>); 

import "/src/teacherFetch.js"; // protection against fetch() in infinite re-render


window.myModel= reactiveModel;  
connectToFirebase(reactiveModel, reaction);    
