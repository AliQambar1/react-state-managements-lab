import FighterCard from "./FighterCard";

const FighterList = ({ fighters, onAdd }) => {
  return (
    <>
      <h2>Fighters</h2>
      <ul className="fighters">
        {fighters.map((fighter) => (
          <FighterCard
            key={fighter.id}
            fighter={fighter}
            onAction={onAdd}
            actionLabel="Add"
          />
        ))}
      </ul>
    </>
  );
};

export default FighterList;
