import Styles from "./App.module.css";
import Header from "./Components/Header/Header";
import Menu from "./Components/Menu/Menu";
function App() {
  return (
    <>
      <div className={Styles["all-container"]}>
        <Header />
        <div className={Styles["foods-container"]}>
          <Menu />
        </div>
      </div>
    </>
  );
}

export default App;
