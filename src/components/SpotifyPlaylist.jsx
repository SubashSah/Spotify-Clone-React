
import Card from "./Card";

export default function SpotifyPlaylist({ onAlbumClick, activeAlbum }) {

    const covers = import.meta.glob("../songs/*/*.jpg", { eager: true });
    const albums = [];
    for (const path in covers) {
        const folderName = path.split('/')[2];
        albums.push({
            title: folderName,
            cover: covers[path].default,
        });
    }


    return (
        <>
            <main className="bg-[rgb(31,30,31)] rounded-[15px]">
                <h1 className="text-[24px] font-bold mt-5 mb-5 pt-2.5 pb-5 pl-5  max-[500px]:mb-0">Spotify Playlists</h1>

                <div className="cardContainer flex gap-y-3.5 flex-wrap max-h-[63vh] overflow-y-auto 
                max-[990px]:flex-col max-[990px]:items-center
                max-[500px]:flex-row  max-[500px]:justify-center  max-[500px]:gap-y-12.5
                 "
                >

                    {
                        albums.map(album => (
                            <Card
                                key={album.title}
                                album={album}
                                onAlbumClick={onAlbumClick}
                                isActive={album.title === activeAlbum}
                            />
                        ))
                    }

                </div>

            </main>
        </>
    )
}