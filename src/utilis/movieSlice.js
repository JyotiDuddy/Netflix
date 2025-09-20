import { createSlice } from "@reduxjs/toolkit"

const movieSlice= createSlice({
    name:"movies",
    initialState:{nowPlayingMovies:null,trailerVideo:null,popular:null,trending:null,upcoming:null},
    reducers:{
       addNowPlayingMovies:(state,action)=>{
            state.nowPlayingMovies= action.payload
       },
       addTrailerVideo:(state,action)=>{
     state.trailerVideo = action.payload
       },
        addPopularMovies:(state,action)=>{
      state.popular = action.payload
     },
     addTrendingMovies:(state,action)=>{
      state.trending = action.payload
     },addUpcomingMovies:(state,action)=>{
      state.upcoming= action.payload
     }
     },
     
})
export const {addNowPlayingMovies, addTrailerVideo,addPopularMovies,addTrendingMovies,addUpcomingMovies} =movieSlice.actions;
export default   movieSlice.reducer;