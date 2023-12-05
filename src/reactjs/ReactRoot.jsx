
import Options from "./optionsPresenter.jsx"; // Ensure this is the correct component name

import { createHashRouter, RouterProvider } from "react-router-dom";
import { observer } from "mobx-react-lite";

function makeRouter(model) {
    return createHashRouter([
        {
            path: "/", // This is the root route
            element: <Options model={model}/> , // This will render the Options view
        },
    ]);
}

export default observer(function ReactRoot(props) {
    if (!props.model.ready) {
        return <img src="https://brfenergi.se/iprog/loading.gif" alt="Loading" />;
    }

    return (
            <div className="mainContent">
                <RouterProvider router={makeRouter(props.model)}/>
            </div>
    );
});