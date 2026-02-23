import { useState } from "react";

export default function App() {
  const [players, setplayers] = useState([]);
  const [id, setid] = useState(0);
  async function getData() {
    const res = await fetch("http://localhost:3000/api/v1/players");
    const data = await res.json();
    setplayers(data.data.players);
  }
  async function getDataId() {
    try {
      const res = await fetch(
        `http://localhost:3000/api/v1/players/${Number(id)}`,
      );
      if (!res.ok) {
        throw new Error("Incorrect player fetch");
      }
      const data = await res.json();
      setplayers(data.data);
    } catch (err) {
      console.log(err.message);
    }
  }
  function reset() {
    setplayers([]);
    id(0);
  }
  return (
    <div>
      <h1>Hello and a warm welcome to the this website.here you will get👀</h1>
      <p>Details about the cricketer</p>
      <h3>JUST CLICK ON THE BUTTON BELOW</h3>
      <button onClick={getData}>Fetch data</button>
      <input
        type="number"
        placeholder="enter id"
        value={id}
        onChange={(e) => setid(e.target.value)}
      />
      <button onClick={getDataId}>Fetch data(by id)</button>
      <button onClick={reset}>Reset</button>
      <PlayerList players={players} />
    </div>
  );
}
function PlayerList({ players }) {
  return (
    <ul>
      {players.map((p) => (
        <Player p={p} />
      ))}
    </ul>
  );
}
function Player({ p }) {
  return (
    <li>
      <p>Name: {p.name}</p>
      <p>role:{p.role}</p>
      <p>skills:{p.skills}</p>
    </li>
  );
}
