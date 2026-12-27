import styles from "./GenericButton.module.css";
const GenericButton = ({ label, onClick }) => {
  return (
    <button className={styles.genericButton} onClick={onClick}>
      {label}
    </button>
  );
};

export default GenericButton;
