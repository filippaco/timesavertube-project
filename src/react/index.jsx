import {createRoot} from "react-dom/client";
import ReactRoot from "./ReactRoot";

import { observable, configure, reaction } from "mobx";
configure({ enforceActions: "never", }); 

import model from "../textModel";
const reactiveModel= observable(model);

createRoot(document.getElementById('root'))
    .render(<ReactRoot model={reactiveModel}/>); 

import "/src/teacherFetch.js"; // protection against fetch() in infinite re-render

// ------ for debug purposes ----------
//window.myModel= model;             // make the model available in the Console
window.myModel= reactiveModel;  
//reactiveModel.doSearch({});

