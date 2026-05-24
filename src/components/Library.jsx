import Footer from "./Footer";
import SongList from "./SongList";


export default function Library({songs,handleSongClick,currentSong}) {
  

  return (
    <div className="rounded-lg  p-5 bg-[rgb(18,18,18)] min-h-[80vh] relative text-[white]">

      <div className="HEADING flex gap-4">
        <img src="playlist.svg" alt="" className="invert w-6 " />
        <p className="font-bold text-mauve-400">Your library</p>
      </div>

      <SongList songs={songs} handleSongClick={handleSongClick} currentSong={currentSong}/>

      <Footer />

    </div>
  )
}