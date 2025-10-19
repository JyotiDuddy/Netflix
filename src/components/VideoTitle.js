const VideoTitle = ({ original_title, overview }) => {
  return (
    <div className="absolute top-1/4 left-4 md:left-16 text-white z-20 w-[90%] md:w-3/4 lg:w-2/3 bg-gradient-to-r from-black/70 to-transparent p-4 md:p-8 rounded-lg">
      <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">{original_title}</h1>
      <p className="mt-4 sm:mt-6 text-sm sm:text-lg md:text-xl">{overview}</p>
      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <button className="bg-white text-black px-6 py-2 text-sm sm:text-lg rounded-lg hover:bg-opacity-80">
          ▶ Play
        </button>
        <button className="bg-gray-500 bg-opacity-50 text-white px-6 py-2 text-sm sm:text-lg rounded-lg">
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
