
export default function Home({ handleCancelButton }) {
    return (
        <div className="rounded-lg  p-5 bg-[rgb(18,18,18)]">
            <div className="logo flex justify-between">
                <img src="logo.svg" alt="Spotify Logo" className="invert w-24 hover:cursor-pointer" />
                <button onClick={handleCancelButton}>
                    <img src="cancel.svg" alt="" className="invert w-8.75 hidden cursor-pointer max-[990px]:block" />
                </button>
            </div>
            <div className="home">
                <ul>
                    <li className="flex gap-4 pt-4 font-bold ">
                        <img src="home.svg" alt="" className="invert w-6 hover:cursor-pointer" />
                        <p className="hover:cursor-pointer">Home</p>
                    </li>
                    <li className="flex gap-4 pt-4 font-bold text-mauve-400">
                        <img src="search.svg" alt="" className="invert w-6 hover:cursor-pointer" />
                        <p className="hover:cursor-pointer">Search</p>
                    </li>
                </ul>
            </div>
        </div>
    )
}