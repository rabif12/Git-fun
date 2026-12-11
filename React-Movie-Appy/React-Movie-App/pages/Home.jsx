import MovieCard from "../components/MovieCard"


function Home(){
  const movies = [
    {id:1, title: "John Wick", release_date: "2020"},
    {id:2, title: "Edward Cullen", release_date: "2018"},
    {id:3, title: "Patrick Star", release_date: "2013"}
  ]



  return (

  <div className="home">

    <div className="movies-grid">

      {movies.map((selectedMovie) => (
        <MovieCard movie={selectedMovie} key={selectedMovie.id}/>
        ))}

    </div>

  </div>

  );
}

export default Home