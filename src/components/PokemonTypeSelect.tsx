import React from "react";

// This component creates a dropdown menu for selecting a Pokemon type
// When the user selects a type, it updates the state using setSelectedType
// State is like memory in our component: it helps us remember what the user selected


// Props expected by this dropdown component
type PokemonTypeSelectProps = {
  selectedType: string | undefined;
  setSelectedType: (type: string | undefined) => void;
};

// All possible Pokemon types we want to filter by
const allTypes = ["grass", "water", "psychic", "ghost", "poison"];

const PokemonTypeSelect: React.FC<PokemonTypeSelectProps> = ({
  selectedType,
  setSelectedType,
}) => {
  return (
    <div>
      <label>Filter by Type:</label>

      {/* Dropdown to choose a type */}
      <select
        value={selectedType || ""}
        onChange={(e) => setSelectedType(e.target.value || undefined)}
        
      >
        {/* Option to show all Pokemon */}
        <option value="">All</option>

        {/* List all the types as dropdown options */}
        {allTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
};

export default PokemonTypeSelect;