import { observer } from "mobx-react-lite";
import StartView from "../views/startView";
import OptionsView from "../views/optionsView";
import { createHashRouter, RouterProvider } from "react-router-dom";

function makeRouter(model) {
  return createHashRouter([
    {
      path: "/",
      element: <OptionsView model={model} />,
    },
    {
      path: "/options",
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
