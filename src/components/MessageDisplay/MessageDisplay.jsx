import styles from "./MessageDisplay.module.css";

const MessageDisplay = ({ messages }) => {
  const groupedMessages = messages.MESSAGES.reduce((groups, message) => {
    const lastGroup = groups[groups.length - 1];

    if (lastGroup && lastGroup.TYPE === message.TYPE) {
      lastGroup.messages.push(message);
    } else {
      groups.push({
        TYPE: message.TYPE,
        CHARACTER: message.CHARACTER,
        messages: [message],
      });
    }

    return groups;
  }, []);

  return (
    <div className={styles.messageDisplay}>
      {groupedMessages.map((group, index) => (
        <div
          key={index}
          className={
            group.TYPE === "PLAYER" ? styles.playerMessage : styles.dmMessage
          }
        >
          <div>{group.CHARACTER}</div>

          {group.messages.map((message, messageIndex) => (
            <div key={messageIndex} className={styles.messageRow}>
              <span className={styles.timestamp}>{message.TIME}</span>
              <div className={styles.text}>{message.MESSAGE}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MessageDisplay;
