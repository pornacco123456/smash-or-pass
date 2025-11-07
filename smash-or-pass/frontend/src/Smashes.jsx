import { useEffect, useState } from "react";
import { getVotes } from "./api";

export default function Smashes({ user, onBack }) {
  const [chars, setChars] = useState([]);

  useEffect(() => {
    getVotes(user, "smash").then(setChars);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <button onClick={onBack}>⬅ Back</button>
      <h2>Your Smashes</h2>
      <div className="grid grid-cols-3 gap-4">
        {chars.map(c => (
          <div key={c.id} className="text-center">
            <img src={c.image} width={150} height={150} />
            <p>{c.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
