import React from "react";
import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const HomePAge = () => {
  const { query } = useSelector((store) => store.search);
  return (
    <div>
      <div className="flex justify-between items-center py-6 px-10 bg-[--var(--c1)]">
        <h2 className="font-bold text-2xl">MediaSearch</h2>
        <div className="flex gap-6 text-xl items-center">
          <Link to="/">Search</Link>
          <Link to="/collection">Collection</Link>
        </div>
      </div>
      <SearchBar />

      {query != "" ? (
        <div>
          <Tabs /> <ResultGrid />
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default HomePAge;
