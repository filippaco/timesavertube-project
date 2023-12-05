import OptionsView from "../views/optionsView.jsx";
import { observer } from "mobx-react-lite";

export default observer(
  function OptionsPresenter() {
    return <OptionsView />;
  }
);
