import React from "react";

// This component shows a single Pokemon's info (ID, Name, Types, and Image)
// It uses "props" to receive the Pokemon data passed from its parent component
// Props helps to pass data from one component to another

//Define the structure of the Pokemon object
type Pokemon = {
  id: number;
  name: string;
  types: string[];
  sprite: string;
};

//Define the props that this component expects
type PokemonRowProps = {
  pokemon: Pokemon;
};

//This is a reusable component to display one Pokemon's details in a row
const PokemonRow: React.FC<PokemonRowProps> = ({ pokemon }) => {
  return (
    <tr>
      {/* Pokemon ID */}
      <td>{pokemon.id}</td>

      {/* Pokemon Name */}
      <td>{pokemon.name}</td>

      {/* Display all Pokemon types separated by commas */}
      <td>{pokemon.types.join(", ")}</td>

      {/* Pokemon sprite image */}
      <td>
        <img src={pokemon.sprite} alt={pokemon.name} />
      </td>
    </tr>
  );
};

export default PokemonRow;