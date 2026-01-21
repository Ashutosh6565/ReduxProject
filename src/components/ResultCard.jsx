import React from 'react'

const ResultCard = ({ item }) => {
  return (
    <div className='w-[17vw] h-60 bg-white rounded'>
      {item.type == 'photo' ? <img src= {item.src}  alt='' /> : ''}
      {item.type == 'video' ? <video src={item.src} loop muted autoPlay ></video> : ''}
      <h1 className='text-black '>{item.title}</h1>
    </div>
  )
}

export default ResultCard
