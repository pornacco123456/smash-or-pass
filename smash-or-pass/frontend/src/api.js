const BASE = "http://localhost:3001";

export const getCharacter = async (user) => (await fetch(`${BASE}/character/${user}`)).json();
export const sendVote = async (user, characterId, vote) =>
  (await fetch(`${BASE}/vote`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user, characterId, vote })
  })).json();
export const getVotes = async (user, type) =>
  (await fetch(`${BASE}/votes/${user}/${type}`)).json();
