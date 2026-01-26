import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../redux/features/collectionSlice";

const CollectionPage = ({ items }) => {
  const collection = useSelector((state) => state.collection.items);
  const dispatch = useDispatch();

  const clearCollections = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all items from your collection?",
      )
    ) {
      dispatch(clearCollection());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {collection.length > 0 ? (
          <>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                  ⭐ Your Collection
                </h1>
                <p className="text-gray-600 mt-2">
                  {collection.length} item{collection.length !== 1 ? "s" : ""}{" "}
                  saved
                </p>
              </div>
              <button
                onClick={clearCollections}
                className="bg-red-500 hover:bg-red-600 active:scale-95 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap"
              >
                🗑️ Clear Collection
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {collection.map((item, idx) => (
                <div key={idx} className="flex justify-center">
                  <CollectionCard item={item} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="text-6xl mb-6">📭</div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
              Your Collection is Empty
            </h2>
            <p className="text-lg text-gray-600 max-w-lg">
              Start searching and saving your favorite photos and videos to
              build your collection.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
