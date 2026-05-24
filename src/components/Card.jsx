
export default function Card({ album, onAlbumClick, isActive }) {

  function handleCardClick(albumName) {
    onAlbumClick(albumName);
  }

  return (
    <>
      <div
        onClick={() => handleCardClick(album.title)}
        className={`group card w-52.5 bg-[#121212] flex flex-col cursor-pointer rounded-[15px] p-3.75 m-0.5 gap-2.5 hover:bg-[#333333] transition duration-500 relative
          ${isActive ? 'border-2 border-mauve-400 bg-[#6260643d]' : ''}
          max-[500px]:w-72.5  max-[500px]:p-0
          
          `}
      >
        <img src={album.cover} alt="" />
        <h2>{album.title}</h2>
        <p className="text-mauve-400">Royal Ryan </p>
        <img
          src="play.svg"
          alt=""

          className="
                  w-15 
                  absolute 
                  right-4.25
                  bottom-25
                  opacity-0
                  translate-y-3

                  group-hover:translate-y-0
                  group-hover:opacity-100

                  transition-all
                  duration-300
                  
                  "
        />
      </div>

    </>
  )
}