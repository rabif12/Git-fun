

function MovieCard({movie}){

  function onFavoriteClick(){
    console.log(movie.title+" "+movie.release_date)
  }


  return <div className="movie-card">



    <div className="movie-poster">

      <img src={movie.url} alt={movie.title} />

      <div className="movie-overlay">

        <button className="favortie-btn" onClick={onFavoriteClick}>click like btn</button>

      </div>

    </div>



    <div className="movie-info">

      <h3>{movie.title}</h3>
      <p>{movie.release_date}</p>

    </div>




  </div>
}

export default MovieCard