import React, { useState, useEffect } from "react";
import AllPokemonTab from "./Components/AllPokemonTab";
import MyCollectionTab from "./Components/MyCollectionTab";

const App = () => {
  const [tab, setTab] = useState("all");
  const [collection, setCollection] = useState([]);

  // Load collection from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("myCollection");
    if (saved) {
      setCollection(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage on update
  useEffect(() => {
    localStorage.setItem("myCollection", JSON.stringify(collection));
  }, [collection]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Pokémon App</h1>
      <div>
        <button onClick={() => setTab("all")}>All Pokémon</button>
        <button onClick={() => setTab("collection")}>My Collection</button>
      </div>
      {tab === "all" ? (
        <AllPokemonTab collection={collection} setCollection={setCollection} />
      ) : (
        <MyCollectionTab collection={collection} setCollection={setCollection} />
      )}
    </div>
  );
};

export default App;
