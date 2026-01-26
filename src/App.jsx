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
import { Route, Routes } from 'react-router-dom'
import HomePAge from './pages/HomePAge'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer, toast } from 'react-toastify'
const App = () => {
  return (
    <div className='min-h-screen text-white w-full bg-gray-950'>
      <Navbar />
      <Routes >
        <Route path='/' element ={<HomePAge />} />
        <Route path='/collection' element = {<CollectionPage />} />
      </Routes>
      <ToastContainer />
    </div>
  )
}

export default App
