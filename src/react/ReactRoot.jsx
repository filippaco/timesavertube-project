import { observer } from "mobx-react-lite";
import StartView from "../views/startView";
import OptionsView from "../views/optionsView";
import { createHashRouter, RouterProvider } from "react-router-dom";

function makeRouter(model) {
  return createHashRouter([
    {
      path: "/",
      element: <StartView model={model} />,
    },
    {
      path: "/options", // Enter this in the browawe to see this file: http://localhost:8080/#/options
      element: <OptionsView model={model} />,
    },
  ]);
}

export default observer(function ReactRoot(props) {
  return (
    <div className="mainContent">
      <RouterProvider router={makeRouter(props.model)} />
    </div>
  );
});
