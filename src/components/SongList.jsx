
export default function SongList({ songs, handleSongClick, currentSong }) {

    return (
        <>
            <div className="SONGLIST mt-12.5">
                <ul>
                    {songs.map(song =>
                        <li
                            key={song.name}
                            onClick={() => handleSongClick(song)}
                            className={`flex justify-between items-center border pt-4.5 pb-4.5 rounded-md mb-2 hover:cursor-pointer
                            ${currentSong && song.name === currentSong.name ? 'bg-[#6260643d]' : ''}`}
                        >
                            <div className="songName flex justify-center items-center gap-2.5 ">
                                <img src="music.svg" alt="" className="invert" />
                                <p className="text-[13px] overflow-hidden w-33.75 h-5">{song.name}</p>
                            </div>
                            <div className="playNow flex justify-center items-center gap-2.5 ">
                                <p className="text-[10px]">Play Now</p>
                                <img src="playbtn.svg" alt="" />
                            </div>
                        </li>
                    )}

                </ul>
            </div>
        </>
    )
}