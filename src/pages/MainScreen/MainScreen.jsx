import styles from "./MainScreen.module.css";
import CharacterPanel from "../../components/CharacterPanel/CharacterPanel.jsx";
import MessageDisplay from "../../components/MessageDisplay/MessageDisplay.jsx";
import TextInputBox from "../../components/TextEntryBox/TextEntryBox.jsx";
const MainScreen = () => {
  return (
    <div className={styles.screenContainer}>
      <CharacterPanel />
      <div className={styles.chatContainer}>
        <MessageDisplay />
        <TextInputBox />
      </div>
    </div>
  );
};

export default MainScreen;
