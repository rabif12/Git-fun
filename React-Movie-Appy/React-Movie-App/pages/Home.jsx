import MovieCard from "../components/MovieCard";
import { useState } from "react";


function Home(){

  const [searchQuery, setSearchQuery] = useState(""); 

  const movies = [
    {id:1, title: "John Wick", release_date: "2020"},
    {id:2, title: "Edward Cullen", release_date: "2018"},
    {id:3, title: "Patrick Star", release_date: "2013"}
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    console.log(searchQuery)
    setSearchQuery.placeholder("try another movie")
  }


  return (

  <div className="home">

    <form id="search-form" onSubmit={handleSearch} className="search-form">

      <input type="text" placeholder="Search for movies..." className="search-input" value={searchQuery} onChange={(e)=> setSearchQuery(e.target.value)}/>

      <button className="search-button" type="submit">Search</button>

    </form>

    <div className="movies-grid">

      {movies.map((selectedMovie) => (
        // selectedMovie.title.toLowerCase().startsWith(searchQuery) &&
        (<MovieCard movie={selectedMovie} key={selectedMovie.id}/>)
        ))}

    </div>

  </div>

  );
}

export default Home