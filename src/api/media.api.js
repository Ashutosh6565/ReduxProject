import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;



export async function fetchPhotos(quary , per_page=10 , page=1) {
    const resp = await axios.get("https://api.unsplash.com/search/photos",{
        params:{query : quary, per_page: per_page, page: page},
        headers : {
            Authorization : `Client-ID ${UNSPLASH_KEY}`
        }
    });

    
    return resp.data;
}

export async function  fetchVideos(query , per_page=10, page=1) {
    const resp = await axios.get("https://api.pexels.com/videos/search",{
        params : {query : query, per_page: per_page, page: page},
        headers : {
            Authorization : PEXELS_KEY
        }
    })

    return resp.data;

}