import styles from "./MessageDisplay.module.css";

const MessageDisplay = ({ messages }) => {
  // TODO: Replace messages with actual character data from API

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
