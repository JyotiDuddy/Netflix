import { useDispatch } from "react-redux";
import { options } from "../utilis/constant";
import { addTrailerVideo } from "../utilis/movieSlice";
import { useEffect} from "react";


const useMovieTrailer=(id)=>{
const dispatch= useDispatch();

  const trailer = async () => {
    const res = await fetch(
      "https://api.themoviedb.org/3/movie/"+ id + "/videos?language=en-US",
      options
    );
    const data = await res.json();
  
    const filtered = data.results.filter((movie) => movie.type === "Trailer");
    const trailer = filtered.length ? filtered[0] : data.results[0];

    dispatch(addTrailerVideo(trailer))
  };
  useEffect(() => {
    trailer();
  }, [id]);
}
export default useMovieTrailer;