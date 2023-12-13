import { observer } from "mobx-react-lite";
import { createHashRouter, RouterProvider } from "react-router-dom";
import Start from "./startPresenter.jsx";
import Options from "./optionsPresenter.jsx";

function makeRouter(model) {
  return createHashRouter([
    {
      path: "/",
      element: <Start model={model} />,
    },

    {
      path: "/options", // Enter this in the browawe to see this file: http://localhost:8080/#/options
      element: <Options model={model} />,
    },
  ]);
}

export default observer(
  function ReactRoot(props) {
  return (
    <div className="mainContent">
      <RouterProvider router={makeRouter(props.model)} />
    </div>
  );
});
