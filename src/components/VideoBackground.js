
import {  useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ id }) => {
const trailerVideo= useSelector((state)=>state.movies?.trailerVideo)
useMovieTrailer(id)

  return (
    <div className="w-screen aspect-video"> 
 <iframe
      className="w-screen h-full"
      src={`https://www.youtube.com/embed/${trailerVideo?.key}?autoplay=1&mute=1 `}
  
      title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen

    ></iframe>
    </div>
   
  );
};
export default VideoBackground;
