import styles from "./TextEntryBox.module.css";
import GenericButton from "../GenericButton/GenericButton.jsx";
const TextEntryBox = () => {
  return (
    <div className={styles.textEntryContainer}>
      <input type="text" className={styles.textEntryBox} />
      <GenericButton
        label="Send"
        onClick={() => console.log("Send button clicked")}
      />
    </div>
  );
};

export default TextEntryBox;
