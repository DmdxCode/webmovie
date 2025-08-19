import React from 'react'
import styled from 'styled-components'

function MovieCard ({ movie }) {
  return (
    <McWrap>
        
        <div key={movie.id} className="movie" >
         <div>
            <p>{movie.Year}</p>             
         </div>
        </div>

        <div>
            <img src={movie.Poster !== 'N/A' ? movie.Poster : 'http:/via.placeholder.com/400'} alt={movie.Title} />
        </div>

        <div className="text">
            <span>{movie.Type}</span>
            <h3>{movie.Title}</h3>
        </div> 
  </McWrap>      
   
  )
}

export default MovieCard

const McWrap = styled.div`
background: black;
align-items: center;
overflow: hidden;
top: 50px;




   img {
    border-radius: 30px;
    display: flex;
    justify-contents: center;
    height: 300px;
   }








`

const text = styled.div`
background: white;
color: white;
border-radius: 30px;
text-align: end;


`