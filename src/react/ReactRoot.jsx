import { observer } from "mobx-react-lite";
import { createHashRouter, RouterProvider } from "react-router-dom";
import Start from "./startPresenter.jsx";
import Options from "./optionsPresenter.jsx";
import About from "./aboutPresenter.jsx";

function makeRouter(model) {
  return createHashRouter([
    {
      path: "/",
      element: <Start model={model} />,
    },

    {
      path: "/options",
      element: <Options model={model} />,
    },

    {
      path: "/about",
      element: <About model={model} />,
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
