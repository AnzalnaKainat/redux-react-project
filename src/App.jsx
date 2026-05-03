import React from 'react'
import { fetchGIF, fetchPhotos, fetchVideos } from './api/mediaApi'

const App = () => {


  return (
    <div className='h-screen text-white w-full bg-gray-950 '>

      <button className=' p-4 m-3 rounded-xs bg-amber-950' onClick={ async () => {
        const data =  await fetchPhotos('cat')
        console.log(data.results)
      }}>Get photos</button>

      <button className=' p-4 m-3 rounded-xs bg-amber-950' onClick={ async () => {
        const data =  await fetchVideos('cat')
        console.log(data.videos)
      }}>Get videos</button>


      <button className=' p-4 m-3 rounded-xs bg-amber-950' onClick={ async () => {
        const data =  await fetchGIF('cat')
        console.log(data.data.results)
      }}>Get Gif</button>
    
    </div>
  )
}

export default App
