import { useEffect } from "react"
import { useDispatch } from "react-redux";
import { addNowPlayingMovies } from "../utilis/movieSlice";
import { options } from "../utilis/constant";

const useNowPlayingMovie= ()=>{
    const dispatch = useDispatch()
  
const getNowPlayingMovie=async()=>{
  const data = await fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', options)
   const res= await data.json();
  
   dispatch(addNowPlayingMovies(res.results))
}

useEffect(()=>{
  getNowPlayingMovie()
},[])
}
export default useNowPlayingMovie;

