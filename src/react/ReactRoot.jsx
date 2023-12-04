//import {  createHashRouter,  RouterProvider, useParams} from "react-router-dom";
import { observer } from "mobx-react-lite";
import StartView from "../views/startView";

export default observer(    
function ReactRoot(props){
  return <div>
    <StartView model={props.model}/>
  </div>;

});