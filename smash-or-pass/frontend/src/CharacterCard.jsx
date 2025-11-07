export default function CharacterCard({ character, onVote }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <img src={character.image} alt={character.name} width={300} height={300} />
      <h2>{character.name}</h2>
      <p>{character.series}</p>
      <div className="flex gap-4">
        <button onClick={() => onVote("pass")}>❌ Pass</button>
        <button onClick={() => onVote("smash")}>🔥 Smash</button>
      </div>
    </div>
  );
}
