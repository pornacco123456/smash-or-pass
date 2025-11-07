import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";
import { getCharacter, sendVote } from "./api";
import Smashes from "./Smashes";

export default function App() {
  const [user] = useState(localStorage.getItem("user") || crypto.randomUUID());
  const [character, setCharacter] = useState(null);
  const [done, setDone] = useState(false);
  const [view, setView] = useState("vote");

  useEffect(() => {
    localStorage.setItem("user", user);
    loadNext();
  }, []);

  const loadNext = async () => {
    const c = await getCharacter(user);
    if (c.done) setDone(true);
    else setCharacter(c);
  };

  const handleVote = async (vote) => {
    await sendVote(user, character.id, vote);
    loadNext();
  };

  if (view === "smashes") return <Smashes user={user} onBack={() => setView("vote")} />;
  if (done) return <div>No more characters!</div>;

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      {character && <CharacterCard character={character} onVote={handleVote} />}
      <button onClick={() => setView("smashes")}>View Smashes</button>
    </div>
  );
}
