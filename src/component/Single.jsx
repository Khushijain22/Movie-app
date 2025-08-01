import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const Single = () => {

  const { id } = useParams();

  const [singleMovie, setSingleMovie] = useState("");

  const getSingleData = async () => {
    const data = await axios.get(`https://www.omdbapi.com/?apikey=9c4fef30&i=${id}`);
    console.log('single-data', data);
    setSingleMovie(data?.data);
  };

  useEffect(() => {
    getSingleData();
  }, [id]);

  return (
    <div className="container-fluid">
      <div className="row px-4">
        <div className="col-4">
          <div>
            <img src={singleMovie?.Poster} alt={singleMovie?.Title} className='single-poster' />
          </div>
        </div>
        <div className="col-8">
          <div>
            <h2>{singleMovie?.Title}</h2>
          </div>
          <div>
            <p className='text-light text-grey font-weight-normal'>{singleMovie?.Plot}</p>
          </div>
          <div className='flex flex-column gap-3'>
            <div className='mt-2'>
              <p className='text-grey m-0 '>Released</p>
              <p className=' m-0 font-size-12'>{singleMovie?.Released}</p>
            </div>
            <div className='mt-2'>
              <p className='text-grey m-0 '>Rating</p>
              <p className=' m-0 font-size-12 text-yellow p-1 px-2 rounded card-bg d-inline-block'>
                <span>
                  <i className="fa-solid fa-star font-size-12"></i>
                </span>{singleMovie?.imdbRating}</p>
            </div>
            <div className='mt-2'>
              <p className='text-grey m-0 '>Awards</p>
              <p className=' m-0 font-size-12'>{singleMovie?.Awards}</p>
            </div>
            <div className='mt-2'>
              <p className='text-grey m-0 '>Country</p>
              <p className=' m-0 font-size-12'>{singleMovie?.Country}</p>
            </div>
            <div className='mt-2'>
              <p className='text-grey m-0 '>Language </p>
              <p className=' m-0 font-size-12'>{singleMovie?.Language}</p>
            </div>
            <div className='mt-2'>
              <p className='text-grey m-0 '>Runtime</p>
              <p className=' m-0 font-size-12'>{singleMovie?.Runtime}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Single;
