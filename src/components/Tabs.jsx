import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
    const dispatch = useDispatch();
    const activeTab = useSelector((state) => state.search.activeTab);
  const tabs = ["Photos", "Videos"];
  return (
    <div className="flex gap-10 p-10">
      {tabs.map((tab, index) => {
        return (
          <button
            className={` px-5 py-2 rounded uppercase cursor-pointer ${activeTab === tab.toLowerCase() ? 'bg-blue-500' : 'bg-gray-600'}`}
            key={index}
            onClick={() => dispatch(setActiveTab(tab.toLowerCase()))}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
