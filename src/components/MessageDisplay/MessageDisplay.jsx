import styles from "./MessageDisplay.module.css";
import mockMessages from "./mockMessages.json";
const MessageDisplay = () => {
  // TODO: Replace messages with actual character data from API
  const messages = mockMessages;
  return (
    <div className={styles.messageDisplay}>
      {messages.MESSAGES.map((message, index) => (
        <div
          key={index}
          className={
            message.TYPE === "PLAYER" ? styles.playerMessage : styles.dmMessage
          }
        >
          <div>{message.CHARACTER}</div>
          <div className={styles.text}>{message.MESSAGE}</div>
        </div>
      ))}
    </div>
  );
};

export default MessageDisplay;
