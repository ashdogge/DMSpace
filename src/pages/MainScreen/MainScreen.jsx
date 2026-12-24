import styles from "./MainScreen.module.css";
const MainScreen = () => {
  return (
    <div className={styles.screenContainer}>
      <div className="row">
        <p className="col-6 text-center">Hello World!</p>
        <p className="col-6">Hello World!</p>
        <p className="col-6">Hello World!</p>
      </div>
      <div className="row">
        <p className="col">Hello World!</p>
        <p className="col">Hello World!</p>
        <p className="col">Hello World!</p>
      </div>
    </div>
  );
};

export default MainScreen;
