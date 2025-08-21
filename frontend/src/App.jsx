import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import VideoPlayer from './VideoPlayer.jsx'
import { useRef } from 'react'

function App() {
  const playerRef = useRef(null);

  const videoLink = "http://localhost:8000/uploads/courses/592834f5-5899-4300-b614-fe72cda13f92/index.m3u8"

  const videoPlayerOptions = {
    controls: true,
    autoplay: false,
    fluid: true,
    responsive: true,
    sources: [
      {
        src: videoLink,
        type: 'application/x-mpegURL'
      }
    ]
  }

  const handlePlayerReady = (player) => {
    playerRef.current = player;

    player.on('waiting', () => {
      console.log('player is waiting');
    });

    player.on('dispose', () => {
      console.log('player will dispose');
    });

    console.log('Player is ready:', player);
  }

  return (
    <>
      <div>
        <h1>Video Player</h1>
      </div>
      <VideoPlayer
        options={videoPlayerOptions}
        onReady={handlePlayerReady}
        // ref={playerRef}
      />
    </>
  )
}

export default App
