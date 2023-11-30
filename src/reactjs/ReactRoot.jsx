import Summary from "./summaryPresenter.jsx";
import Sidebar from "./sidebarPresenter.jsx";
import Search from "./searchPresenter.jsx";
import Details from "./detailsPresenter.jsx";


import {  createHashRouter,  RouterProvider, useParams} from "react-router-dom";
import { observer } from "mobx-react-lite";


function makeRouter(model){
    return createHashRouter([
        {
            path: "/",
            element: <Search model={model}/> ,
          },
        
        {
            path: "/search",
            element: <Search model={model}/> ,
        },

        {
          path: "/summary",
          element: <Summary model={model}/> ,
        },

        { 
          path: "/details", 
          element: <Details model={model}/>,
        }
      ])
}

export default observer(    
function ReactRoot(props){
    if (!props.model.ready){
      return <img src="https://brfenergi.se/iprog/loading.gif" alt="Loading" />;
    }

    return (<div class="horizontalFlexParent">
                <div class="sidebar">
                
                <Sidebar model={props.model} />
                
                </div>       

                <div class="mainContent">
                
                    <RouterProvider router={makeRouter(props.model)}/>

                </div>
            </div>
           );
});