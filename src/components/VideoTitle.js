

const VideoTitle=({original_title,overview})=>{
    return (
        <div className=" w-screen aspect-video pt-[20%] px-36 absolute text-white bg-gradient-to-r from-black   ">
            <h1 className="text-6xl font-bold">{original_title}</h1>
            <p className="text-lg py-6 w-1/4">{overview}</p>
            <div className="my-4">
                <button className="bg-white  text-black w-15 p-2 px-12 text-lg  rounded-lg m-6 hover:bg-opacity-80"> ▶ Play</button>
                <button className="bg-gray-500  text-white w-15 p-2 px-12 text-lg bg-opacity-50 rounded-lg ">More Info</button>
            </div>
        </div>
    )
}
export default VideoTitle