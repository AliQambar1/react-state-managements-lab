import FighterCard from "./FighterCard";

const TeamList = ({ team, onRemove }) => {
  return (
    <>
      <h2>Team</h2>
      {team.length === 0 ? (
        <p>Pick some team members</p>
      ) : (
        <ul className="fighters">
          {team.map((fighter) => (
            <FighterCard
              key={fighter.id}
              fighter={fighter}
              onAction={onRemove}
              actionLabel="Remove"
            />
          ))}
        </ul>
      )}
    </>
  );
};

export default TeamList;
