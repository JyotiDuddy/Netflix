import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";


const MainContainer=()=>{
    const movies = useSelector((state)=>state.movies?.nowPlayingMovies)
    if(movies === null){
        return 
    }
  const mainMovies= movies[13];

  const{original_title,overview,id} = mainMovies
    return(
        <div className="overflow-hidden w-screen h-screen" >
<VideoTitle original_title={original_title} overview={overview}/>
       <VideoBackground id={id}/>
        </div>
       
    )
}
export default MainContainer;