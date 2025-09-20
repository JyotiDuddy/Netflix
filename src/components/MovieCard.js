import { IMG_CDN } from "../utilis/constant";


const MovieCard=({poster_path})=>{
    
    return(
        <div className="w-48 pr-4">
        <img alt="Movie card" src={IMG_CDN + poster_path}/>
        </div>

    )
}
export default MovieCard;