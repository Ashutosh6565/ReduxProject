import React, { useCallback } from "react";
import { useDispatch } from "react-redux";
import { addToCollcetion } from "../redux/features/collectionSlice";
import { addedToaster } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();
  const addToCollection = useCallback(
    (item) => {
      dispatch(addToCollcetion(item));
      dispatch(addedToaster());
      console.log("added");
    },
    [dispatch],
  );

  return (
    <div className="group relative w-[17vw] h-60 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
      {/* Media Container */}
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="h-full block"
      >
        {item.type === "photo" ? (
          <img
            className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
            src={item.src}
            alt={item.title}
          />
        ) : null}
        {item.type === "video" ? (
          <video
            className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
            src={item.src}
            loop
            muted
            autoPlay
          ></video>
        ) : null}
      </a>

      {/* Overlay with Content */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      {/* Title and Button */}
      <div className="flex flex-col justify-between gap-3 absolute bottom-0 left-0 right-0 bg-gradient-to-b from-transparent via-black/40 to-black h-40 w-full px-4 py-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <h2 className="text-base font-semibold capitalize line-clamp-2 text-amber-50">
          {item.title}
        </h2>
        <button
          onClick={() => addToCollection(item)}
          className="bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white font-semibold rounded-lg px-4 py-2 cursor-pointer transition-all duration-200 shadow-md hover:shadow-lg w-full"
        >
          💾 Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
