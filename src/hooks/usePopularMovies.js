

import { useEffect } from "react"
import { useDispatch } from "react-redux";
import {  addPopularMovies } from "../utilis/movieSlice";
import { options } from "../utilis/constant";

const usePopularMovies =()=>{
    const dispatch = useDispatch()
  
const getPopularMovies= async()=>{
    const data = await fetch (`https://api.themoviedb.org/3/tv/popular?language=en-US&page=1`, options);
   const res= await data.json();
   console.log(res.results)
    dispatch(addPopularMovies(res.results))
    }
  useEffect(()=>{
    getPopularMovies()
  },[])


}
export default usePopularMovies;

