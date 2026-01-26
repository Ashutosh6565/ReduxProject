import React from "react";
import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";
import { useSelector } from "react-redux";

const HomePAge = () => {
  const { query } = useSelector((store) => store.search);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <SearchBar />

      {query !== "" ? (
        <div className="space-y-6">
          <div className="px-8 md:px-12">
            <Tabs />
          </div>
          <ResultGrid />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            Discover Amazing Media
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl">
            Search for photos and videos to get started. Explore beautiful content
            and build your personal collection.
          </p>
        </div>
      )}
    </div>
  );
};

export default HomePAge;
