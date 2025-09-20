import { useDispatch } from "react-redux"
import { options } from "../utilis/constant";
import {  addUpcomingMovies } from "../utilis/movieSlice";
import { useEffect } from "react";


const useUpcomingMovies=()=>{


    const dispatch = useDispatch();

    const getUpcomingMovies= async()=>{
        const data = await fetch (`https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1`,  options);
        const res= await data.json();
        console.log(res.results);
        dispatch(addUpcomingMovies(res.results))
       
    }
    useEffect(()=>{
        getUpcomingMovies()
    })
}
export default useUpcomingMovies;

