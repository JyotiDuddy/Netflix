import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((state) => state.movies?.nowPlayingMovies);
  console.log(movies);
  const popularMovies= useSelector((state)=>state.movies?.popular)
  const trendingMovies= useSelector((state)=>state.movies?.trending);
  const upcomingMovies= useSelector((state)=>state.movies?.upcoming)
  return (
    <div className=" bg-black">
        <div className="-mt-52 pl-12 relative z-40">

      <MovieList title={"Now Playing"} movies={movies} />
        </div>

      <MovieList title={"Trending"} movies={trendingMovies}/>
      <MovieList title={"Popular"} movies={popularMovies}/>
      <MovieList title={"Upcoming Movies"} movies={upcomingMovies}/>
      <MovieList title={"Horror"} movies={movies}/>
    </div>
  );
};
export default SecondaryContainer;
