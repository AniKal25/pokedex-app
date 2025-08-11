import React from "react";
import FilterablePokedexTable from "./components/FilterablePokedexTable";

// This is the root component that shows our main app interface
// It renders the FilterablePokedexTable with the list of Pokemon

const App: React.FC = () => {
  return (
    <div className="pokedex">
      <FilterablePokedexTable />
    </div>
  );
};

export default App;