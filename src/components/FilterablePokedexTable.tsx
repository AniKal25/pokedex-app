import React, { useState } from "react";
import PokemonTypeSelect from "./PokemonTypeSelect";
import PokedexTable from "./PokedexTable";

// This is the main component that combines everything:
// It renders the dropdown (PokemonTypeSelect) and the Pokemon list (PokedexTable)
// It filters the Pokemon based on the type selected by the user



const pokemonArray = [
  {
    id: 1,
    name: "Bulbasaur",
    types: ["grass"],
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
  },
  {
    id: 2,
    name: "Slowpoke",
    types: ["water", "psychic"],
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/80.png",
  },
  {
    id: 3,
    name: "Gengar",
    types: ["ghost", "poison"],
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png",
  },
];

// This is the main component that combines the dropdown and table
const FilterablePokedexTable: React.FC = () => {
  // State to track the selected type from the dropdown
  const [selectedType, setSelectedType] = useState<string | undefined>(
    undefined
  );

  // Filter the Pokemon based on the selected type
  const filteredPokemon = selectedType
    ? pokemonArray.filter((p) => p.types.includes(selectedType))
    : pokemonArray;

  return (
    <div className="">
    <h1>Pokedex</h1>
    <h2>Welcome! Choose Your Pokemon...</h2>

      {/* Dropdown for filtering */}
      <PokemonTypeSelect
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />

      {/* Table showing filtered Pokemon */}
      <PokedexTable pokemonList={filteredPokemon} />
    </div>
  );
};

export default FilterablePokedexTable;