import styles from "./TextEntryBox.module.css";
const TextEntryBox = () => {
  return (
    <div className={styles.textEntryContainer}>
      <input type="text" className={styles.textEntryBox} />
    </div>
  );
};

export default TextEntryBox;
