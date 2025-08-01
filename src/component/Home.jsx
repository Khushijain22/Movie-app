import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import axios from "axios";

const Home = () => {
  const [movieAllData, setMovieAllData] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("movie");
  const [isDataAvailable, setIsDataAvailable] = useState(true);

  const getMovieData = async () => {
    try {
      const { data } = await axios.get(`http://www.omdbapi.com/?i=tt3896198&apikey=9c4fef30&s=${searchKeyword}`);
      if (data?.Response === "True") {
        setMovieAllData(data?.Search);
        setIsDataAvailable(true);
      } else {
        setIsDataAvailable(false);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  useEffect(() => {
    getMovieData();
  }, [searchKeyword]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearch = () => {
    setSearchKeyword(inputValue);
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row px-4">
          <div className="col-6 d-flex flex-column gap-5">
            <h1 className='heading-color'>Watch Your Favourite Here.</h1>
            <p className='heading-color'>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Doloribus cum quas ratione iusto assumenda a aliquid officiis
              sequi itaque ducimus sunt esse numquam aliquam nam eos
              voluptate eius quod.
            </p>
          </div>

          <div className='d-flex gap-2'>
            <input
              type='text'
              className='input-field w-75 border-0 rounded px-2'
              placeholder='Search your favourite...'
              value={inputValue}
              onChange={handleInputChange}
            />
            <button className='w-25 border-0 search-button' onClick={handleSearch}>
              Search
            </button>
          </div>

          <div className="row px-4 my-5 row-gap-4 gap-3 justify-content-between">
            {isDataAvailable ? (
              movieAllData?.map((movie, index) => (
                <div key={index} className="col-2">
                  <NavLink className="text-decoration-none" to={`/single/${movie.imdbID}`}>
                    <div className="card-bg rounded">
                      <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="movie-card p-2 pb-0"
                      />
                      <div className="py-2"></div>
                      <p className="heading-color fs-5 text-center m-0 text-over-flow px-2">
                        {movie.Title}
                      </p>
                    </div>
                  </NavLink>
                </div>
              ))
            ) : (
              <h1 className='fs-1 text-center text-white'>No Result Found</h1>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
