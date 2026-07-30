import React, {useRef, useEffect, useState} from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import axios from 'axios'

const TitleCards = ({title, category}) => {

  const [apiData, setApiData] = useState([]);

  const cardsRef = useRef();

   const options = {
    method: 'GET',
    headers: {accept: 'application/json', Authorization: 'Bearer ••••'}
  };

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }

  //cardsRef.current.addEventListener('wheel', handleWheel);

function fetchData() {
  useEffect(() => {
    console.log(axios.get(`https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1`))
  }, []);
return (
  fetchData()
)
}

  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return <div className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </div>
        })}

      </div>
    </div>
  )
}

export default TitleCards
