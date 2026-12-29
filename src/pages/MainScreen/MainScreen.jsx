import { useState } from "react";
import styles from "./MainScreen.module.css";
import CharacterPanel from "../../components/CharacterPanel/CharacterPanel.jsx";
import MessageDisplay from "../../components/MessageDisplay/MessageDisplay.jsx";
import TextInputBox from "../../components/TextEntryBox/TextEntryBox.jsx";
import mockMessages from "../../pages/MainScreen/mockMessages.json";
const MainScreen = () => {
  const messages = mockMessages;
  // const [messages, setMessages] = useState([]);

  const handleMessageSend = (message) => {
    console.log("Sending message:", message);
  };

  return (
    <div className={styles.screenContainer}>
      <CharacterPanel />
      <div className={styles.chatContainer}>
        <MessageDisplay messages={messages} />
        <TextInputBox onMessageSend={handleMessageSend} />
      </div>
    </div>
  );
};

export default MainScreen;
