
export default function Button({ btnName, classes }) {
    let className = "font-bold text-mauve-400 hover:text-white cursor-pointer ";
    if (classes) {
        className = `${className} ${classes}`;
    }
    return (
        <>
            <button className={className}>

                {btnName}

            </button>
        </>
    )
}