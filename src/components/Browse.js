import Header from "./Header";
import useNowPlayingMovie from "../hooks/useNowPlayingMovies";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import { useSelector } from "react-redux";
import usePopularMovies from "../hooks/usePopularMovies";
import useMovieTrending from "../hooks/useMovieTrending";
import useUpcomingMovies from "../hooks/useUpcomingMovies";


const Browse = () => {
  const movies = useSelector((state) => state.movies?.nowPlayingMovies);
  
  // Fetch data from movies api tmdb api and updates store
  useNowPlayingMovie();
  usePopularMovies();
  useMovieTrending();
  useUpcomingMovies();

  return (
    <div>
      <Header />
      <MainContainer />
      {movies && <SecondaryContainer />}
    </div>
  );
};
export default Browse;
