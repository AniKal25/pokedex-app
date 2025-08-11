import React from "react";
import PokemonRow from "./PokemonRow";

// This component lists all the Pokemon by reusing the <PokemonRow /> component
// It checks if the list is empty and shows a message if no Pokemon match the selected type

// Define the structure of each Pokemon item
type Pokemon = {
  id: number;
  name: string;
  types: string[];
  sprite: string;
};

// This component expects a list (array) of Pokemon
type PokedexTableProps = {
  pokemonList: Pokemon[];
};

// Main component for showing the table of Pokemon
const PokedexTable: React.FC<PokedexTableProps> = ({ pokemonList }) => {
  // If there are no Pokemon (like after filtering), show a message
  if (pokemonList.length === 0) {
    return <p className="poketab">No Pokemon found.</p>;
  }

  return (
    <table className="pokedex-table">
      {/* Table headers */}
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Types</th>
          <th>Sprite</th>
        </tr>
      </thead>

      {/* Table body with rows from the Pokemon list */}
      <tbody>
        {pokemonList.map((pokemon) => (
          <PokemonRow key={pokemon.id} pokemon={pokemon} />
        ))}
      </tbody>
    </table>
  );
};

export default PokedexTable;