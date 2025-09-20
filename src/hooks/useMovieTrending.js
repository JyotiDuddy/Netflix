import { useDispatch } from "react-redux"
import { options } from "../utilis/constant";
import { addTrendingMovies } from "../utilis/movieSlice";
import { useEffect } from "react";


const useMovieTrending=()=>{


    const dispatch = useDispatch();

    const getTrendingMovies= async()=>{
        const data = await fetch (`https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1`,  options);
        const res= await data.json();
        console.log(res.results);
        dispatch(addTrendingMovies(res.results))
       
    }
    useEffect(()=>{
        getTrendingMovies()
    })
}
export default useMovieTrending;