import { useDispatch, useSelector } from "react-redux";
import { fetchVideos, fetchPhotos } from "../api/media.api";
import { useEffect } from "react";
import { setError, setLoading, setResult } from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );
  useEffect(() => {
    if (!query) return;
    const getData = async () => {
      try {
        dispatch(setLoading());
        let data = [];
        if (activeTab === "photos") {
          let response = await fetchPhotos(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description,
            thumbNail: item.urls.small,
            src: item.urls.full,
            url:item.links.html
          }));
        }
        if (activeTab === "videos") {
          
          let response = await fetchVideos(query);
          console.log(response);
          data = response.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user.name,
            thumbNail: item.image,
            // src: item.videos.url
           src: item.video_files[0]?.link || item.video_files[0]?.link,
            // src: item.videos[0].link || null,
            url:item.url
          }));
        }
        console.log(data);
        dispatch(setResult(data));
      } catch (error) {
        dispatch(setError(error.message));
        console.log(error);
      }
    };
    getData();
  }, [query, activeTab, dispatch]);

  if (error) return <h1>{error}</h1>;
  if (loading) return <h1>Loading...</h1>;
  return (
    <div className="flex  justify-center w-full flex-wrap gap-5 overflow-auto px-8 m-1">
      {results.map((item , idx) => {
        return <div key={idx} >
            <ResultCard item={item} />
        </div>
      })}
    </div>
  );
};

export default ResultGrid;
