import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch(setQuery(text));
      console.log("Searching for ", text);
      setText("");
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-4xl mx-auto px-6 md:px-10 py-12">
        <form
          onSubmit={submitHandler}
          className="flex flex-col md:flex-row gap-4"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search photos, videos, and more..."
            className="flex-1 px-6 py-4 text-lg rounded-lg outline-none border-2 border-transparent hover:border-indigo-300 focus:border-white transition-all duration-200 shadow-md"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="bg-white text-indigo-600 font-bold px-8 py-4 rounded-lg hover:bg-indigo-50 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            🔍 Search
          </button>
        </form>
        <p className="text-white/80 text-sm mt-4">
          💡 Tip: Try searching for landscapes, portraits, nature, food, and
          more!
        </p>
      </div>
    </div>
  );
};

export default SearchBar;
