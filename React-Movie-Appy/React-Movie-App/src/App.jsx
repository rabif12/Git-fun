import './App.css';
import {Routes, Route} from "react-router-dom"
import MovieCard from '../components/MovieCard';
import NavBar from "../components/NavBar";
import FavoritesPage from '../pages/Favorites';
import Home from '../pages/Home';

function HeaderInputForm({inputPlaceholderPassword, inputPlaceholderUsername}){

  const movieNumber =1;

  return(
    <>
    <div className='input-div'>
      <p className='login-title'>login</p>
      <input id="imput-id" type="text" placeholder={`${inputPlaceholderUsername}...`} />
      <input id="imput-pass" type="password" placeholder={`${inputPlaceholderPassword}...`} />

      <button
        className='submit-btn'
        type="button"
        onClick={() => {
          console.log("yurp")
        }}
      >
        submit
      </button>

    </div>
    {/* <div className="the-movie-div">

      {movieNumber === 1 ? (
        <MovieCard movie={{title: "tims Film", release_date: "2012"}} />
        ) : (
        <MovieCard movie={{title: "joes Film", release_date: "2002"}} />
        )}

      <MovieCard movie={{title: "bobs Film", release_date: "2011"}}/>
      <MovieCard movie={{title: "gorges Film", release_date: "1990"}}/>

    </div>
    <div className="home-page">
      <Home />
    </div> */}
    </>
  )
}

//-----building s dummy component jus tto see how it would be built.

function HeaderTitleText({displayText}){
  return(
    <div className='indroduction-div'>
      <p>Hello,</p>
      <p>Welcome to the Network.</p>
      <p>Everything you find here is confidential.</p>
      <p>Privacy is of the utmost importance.</p>
      <p>Please keep your personal information private and do not trust anyone with your trustID.</p>
      <p>In no event shall we be held liable for any direct, indirect, incidental, consequential, or punitive damages whatsoever, including, without limitation, any financial, spiritual, or intellectual property losses arising out of or in connection with your use of this service.</p>
      <p>Bene tibi eveniat</p>
      <p>{displayText}</p>

    </div>
  )
}

function App() {

  return (
    <>
      {/* had to test out components and props for learning */}
      {/* <HeaderTitleText displayText='prop here displayText' />
      <HeaderInputForm inputPlaceholderUsername='username' inputPlaceholderPassword='password' /> */}

      <div>
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </main>
      </div>
      


    </>
  )
}


export default App
