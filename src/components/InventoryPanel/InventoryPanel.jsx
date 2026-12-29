import styles from "./InventoryPanel.module.css";
const InventoryPanel = ({ items }) => {
  return (
    <div className={styles.inventoryPanel}>
      <div className={styles.itemPanel}>
        <div className={styles.itemCol}></div>
      </div>
    </div>
  );
};

export default InventoryPanel;
