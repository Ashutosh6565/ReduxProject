import { useDispatch, useSelector } from "react-redux";
import { fetchVideos, fetchPhotos } from "../api/media.api";
import { useEffect } from "react";
import {
  setError,
  setLoading,
  setResult,
  setCurrentPage,
  setTotalPages,
} from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error, currentPage, totalPages } =
    useSelector((store) => store.search);

  useEffect(() => {
    if (!query) return;
    const getData = async () => {
      try {
        dispatch(setLoading());
        let data = [];
        let total = 1;

        if (activeTab === "photos") {
          let response = await fetchPhotos(query, 10, currentPage);
          total = Math.ceil(response.total / 10);
          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description,
            thumbNail: item.urls.small,
            src: item.urls.full,
            url: item.links.html,
          }));
        }
        if (activeTab === "videos") {
          let response = await fetchVideos(query, 10, currentPage);
          total = Math.ceil(response.total_results / 10);
          data = response.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user.name,
            thumbNail: item.image,
            src: item.video_files[0]?.link || item.video_files[0]?.link,
            url: item.url,
          }));
        }
        dispatch(setResult(data));
        dispatch(setTotalPages(total));
      } catch (error) {
        dispatch(setError(error.message));
      }
    };
    getData();
  }, [query, activeTab, currentPage, dispatch]);

  const handlePageChange = (newPage) => {
    dispatch(setCurrentPage(newPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-10">
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          <p className="font-semibold">Error: {error}</p>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <div className="text-6xl mb-4 animate-bounce">⏳</div>
          <p className="text-xl text-gray-600">Loading amazing content...</p>
        </div>
      )}

      {!loading && !error && results.length === 0 && (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
          <div className="text-6xl mb-4">😕</div>
          <p className="text-xl text-gray-600">
            No results found. Try a different search!
          </p>
        </div>
      )}

      {!loading && !error && results.length > 0 && (
        <>
          <div className="mb-8">
            <p className="text-lg text-gray-600">
              Found{" "}
              <span className="font-bold text-indigo-600">
                {results.length}
              </span>{" "}
              results for your search
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {results.map((item, idx) => (
              <div key={idx} className="flex justify-center">
                <ResultCard item={item} />
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center gap-4 mt-12">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700"
            >
              ← Previous
            </button>
            <span className="text-gray-600 font-semibold">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700"
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ResultGrid;
