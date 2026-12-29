import { useState } from "react";
import styles from "./TextEntryBox.module.css";
import GenericButton from "../GenericButton/GenericButton.jsx";
const TextEntryBox = ({ onMessageSend }) => {
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    setMessage(e.target.value);
  };
  const handleSend = () => {
    if (!message.trim()) return;

    onMessageSend(message);
    setMessage("");
  };
  return (
    <div className={styles.textEntryContainer}>
      <input
        type="text"
        className={styles.textEntryBox}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSend();
        }}
      />
      <GenericButton label="Send" onClick={handleSend} />
    </div>
  );
};

export default TextEntryBox;
