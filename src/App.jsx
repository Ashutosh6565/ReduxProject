// import React from 'react'
// import { fetchPhotos, fetchVideos } from './api/media.api'

// const App = () => {
//   // function getPhoto(){
//   //   fetchPhotos();
//   // }
//   return (
//     <div className='h-screen w-full bg-gray-700 text-white'>
      
//       <button className='bg-green-400 px-4 py-2 m-5' onClick={async () => {
//       const photo =  await fetchPhotos("dog");
//       console.log(photo.results);
//       }}>Get Photos</button>

//       <button className='bg-green-400 px-4 py-2 m-5' onClick={async () => {
//       const photo =  await fetchVideos("dog");
//       console.log(photo.videos);
//       }}>Get Videos</button>
//     </div>
//   )
// }

// export default App



import React from 'react'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import ResultGrid from './components/ResultGrid'

const App = () => {
  return (
    <div className='min-h-screen text-white w-full bg-gray-950'>
      <SearchBar />
      <Tabs />
      <ResultGrid />
    </div>
  )
}

export default App
