import React, { useCallback } from "react";

const ResultCard = ({ item }) => {
  const addToCollection =useCallback((item) => {
    const oldData = JSON.parse(localStorage.getItem("collection")) || [];
    const newData = [...oldData, item];

    localStorage.setItem('collection' , JSON.stringify(newData));
    console.log("added to collection", item); 
  },[]);
  return (
    <div className="relative w-[17vw] h-60 bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
      <a href={item.url} target="_blank" className="h-full">
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt=""
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            className="h-full w-full object-cover object-center"
            src={item.src}
            loop
            muted
            autoPlay
          ></video>
        ) : (
          ""
        )}
      </a>
      <div className="flex justify-between gap-2 items-center absolute bg-gradient-to-b from-transparent to-black h-[35%] w-full px-6 py-10  bottom-0 text-amber-50">
        {/* {item.title} */}
        <h2 className="text-lg font-semibold capitalize h-10  overflow-hidden text-ellipsis">{item.title}</h2>
        <button onClick={() => {
          addToCollection(item)
        }} className="bg-indigo-500 active:scale-95 text-white text-lg rounded px-5 py-1 cursor-pointer font-medium">save</button>
      </div>
    </div>
  );
};

export default ResultCard;
