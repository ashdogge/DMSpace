import styles from "./MainScreen.module.css";
import CharacterPanel from "../../components/CharacterPanel/CharacterPanel.jsx";
import MessageDisplay from "../../components/MessageDisplay/MessageDisplay.jsx";
const MainScreen = () => {
  return (
    <div className={styles.screenContainer}>
      <CharacterPanel />
      <MessageDisplay />
    </div>
  );
};

export default MainScreen;
