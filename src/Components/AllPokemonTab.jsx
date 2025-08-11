import React, { useEffect, useState, useRef, useCallback } from "react";

const AllPokemonTab = ({ collection, setCollection }) => {
  const [pokemon, setPokemon] = useState([]);
  const [offset, setOffset] = useState(0);
  const limit = 6;

  const loadPokemon = async () => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
    const data = await res.json();
    setPokemon((prev) => [...prev, ...data.results]);
  };

  useEffect(() => {
    loadPokemon();
  }, [offset]);

  const handleScroll = useCallback(() => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
      setOffset((prev) => prev + limit);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const addToCollection = (poke) => {
    if (!collection.find((p) => p.name === poke.name)) {
      setCollection([...collection, poke]);
    }
  };

  return (
    <div className="pokemon-tab-container">
      <ul className="pokemon-list">
        {pokemon.map((poke, index) => (
          <li key={index} className="pokemon-item">
            <span className="pokemon-info">
              <img
                className="pokemon-image"
                src={`https://img.pokemondb.net/sprites/home/normal/${poke.name}.png`}
                alt={poke.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/50";
                }}
              />
              <span className="pokemon-name">
                {poke.name.charAt(0).toUpperCase() + poke.name.slice(1)}
              </span>
            </span>
            <button
              onClick={() => addToCollection(poke)}
              className="add-to-collection-button"
            >
              +
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllPokemonTab;
