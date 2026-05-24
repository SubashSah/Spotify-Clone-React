import { useState, useRef, useEffect, useCallback } from "react";

import Header from "./components/Header"
import SpotifyPlaylist from "./components/SpotifyPlaylist"
import Home from "./components/Home"
import Library from "./components/Library"
import PlayBar from "./components/PlayBar";

export default function App() {

  const audioRef = useRef(new Audio());

  const [hideLeft, setHideLeft] = useState(true);
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(50);
  const [activeAlbum, setActiveAlbum] = useState(null);



  useEffect(() => {
    async function loadDefaultAlbum() {
      const songFiles = import.meta.glob("./songs/*/*.mp3");
      const folderNames = new Set();
      for (const path in songFiles) {
        const folder = path.split('/')[2];
        folderNames.add(folder);
      }
      const firstFolder = [...folderNames][0]
      const albumSongs = [];

      for (const path in songFiles) {
        const folder = path.split('/')[2];

        if (folder === firstFolder) {
          const songModule = await songFiles[path]();
          const songName = decodeURIComponent(path.split('/').pop().replace('.mp3', ''));
          albumSongs.push({
            name: songName,
            path: songModule.default
          })
        }
      }
      setSongs(albumSongs);
      setCurrentSong(albumSongs[0]);
      audioRef.current.src = albumSongs[0].path;
      setActiveAlbum(firstFolder);
    }

    loadDefaultAlbum();
  }, []);



    async function handleAlbumClick(folderName) {
    const songFiles = import.meta.glob("./songs/*/*.mp3");

    const albumSongs = [];

    for (const path in songFiles) {

      const folder = path.split('/')[2];

      if (folder === folderName) {
        const songModule = await songFiles[path]();
        const songName = decodeURIComponent(path.split('/').pop().replace('.mp3', ''));
        albumSongs.push({
          name: songName,
          path: songModule.default
        })
      }
    }
    setSongs(albumSongs);
    setActiveAlbum(folderName);
  }



  function handleSeekBar(e) {
    audioRef.current.currentTime = e.target.value;
  }

  function handleVolume(e) {
    const newVolume = e.target.value;
    setVolume(newVolume);
    audioRef.current.volume = e.target.value / 100;
  }

  function handleMute() {
    if (volume > 0) {
      setVolume(0)
      audioRef.current.volume = 0;
    } else {
      setVolume(50)
      audioRef.current.volume = 0.5;
    }
  }

  const handleNext = useCallback(() => {
    if (!currentSong || songs.length === 0) return;

    const index = songs.findIndex(song => song === currentSong);
    const total = songs.length;
    const nextSong = songs[(index + 1) % total];
    handleSongClick(nextSong);

  }, [currentSong, songs]);

  function handlePre() {
    const index = songs.findIndex(song => song === currentSong);
    const total = songs.length;
    const preSong = songs[(index - 1 + total) % total];
    handleSongClick(preSong);
  }

  function handleTimeUpdate() {
    setCurrentTime(audioRef.current.currentTime);
  }

  function loadMetadata() {
    setDuration(audioRef.current.duration);
  }

  useEffect(() => {
    const audio = audioRef.current;

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', loadMetadata);
    audio.addEventListener('ended', handleNext);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', loadMetadata);
      audio.removeEventListener('ended', handleNext);
    }
  }, [handleNext]);




  function handleSongClick(song) {
    setCurrentSong(song);
    audioRef.current.src = song.path;
    audioRef.current.play();
    setIsPlaying(true);

  }

  function handlePlayPause() {
    if (!currentSong) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  }

  function handleCancelButton() {
    setHideLeft(true);
  }
  function handleHamburgerButton() {
    setHideLeft(false);
  }

  return (
    <>
      <div className="CONTAINER flex gap-2 p-2 ">

        <div className={`LEFT  w-103.75  text-[white] rounded-[15px] flex flex-col gap-2 
          z-10
          max-[990px]:w-94.25
          max-[990px]:absolute
          transition-all
          duration-700
          ${hideLeft ? "max-[990px]:left-[-110%]" : "left-0"}`
        }>
          <Home handleCancelButton={handleCancelButton} />
          <Library
            songs={songs}
            handleSongClick={handleSongClick}
            currentSong={currentSong}
          />
        </div>


        <div className="RIGHT  w-[80vw] text-[white] rounded-[15px] bg-[rgb(18,18,18)] pt-5 pb-5 relative max-[990px]:w-screen max-[990px]:h-[95vh]">

          <Header handleHamburgerButton={handleHamburgerButton} />
          <SpotifyPlaylist onAlbumClick={handleAlbumClick} activeAlbum={activeAlbum} />
          <PlayBar
            currentSong={currentSong}
            isPlaying={isPlaying}
            handlePlayPause={handlePlayPause}
            handleTimeUpdate={handleTimeUpdate}
            currentTime={currentTime}
            duration={duration}
            handleSeekBar={handleSeekBar}
            handleVolume={handleVolume}
            handleNext={handleNext}
            handlePre={handlePre}
            volume={volume}
            handleMute={handleMute}
          />

        </div>

      </div>
    </>
  )
}
