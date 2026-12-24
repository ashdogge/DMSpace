import styles from "./CharacterPanel.module.css";
import mockChar from "./mockChar.json";
const CharacterPanel = () => {
  // TODO: Replace mockChar with actual character data from API
  const character = mockChar;
  return (
    <div className={styles.characterPanel}>
      <div className="header">{character.name}</div>
      <div className={styles.imageContainer}>
        <img src={character.image} alt={character.name} />
      </div>
      <div className="row">
        <div className="col">{character.race}</div>
        <div className="col">{character.age}</div>
      </div>
      <div className="row">
        <div className="col">{character.profession}</div>
      </div>
      <div>
        {Object.entries(character.stats).map(([name, value]) => (
          <div key={name} className="row">
            <div className="col text-center">{name}</div>
            <div className="col text-center">{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CharacterPanel;
