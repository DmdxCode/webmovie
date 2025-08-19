import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import SearchIcon from '@mui/icons-material/Search'
import MovieCard from '../MovieCard';


const API_URL = 'http://www.omdbapi.com?apikey=c032e2d7';





function Home () {

 
   const [movies, setMovies] = useState([]);
   const [searchTerm, setSerachTerm] = useState('')
   

  const searchMovies = async (title) => {
    const response = await fetch(`${API_URL}&s=${title}`);
    const data = await response.json(); 
    
    console.log(data.Search);
  }

  useEffect(() => {
    searchMovies('Spiderman');
  }, []); 
  
  
  return (
    
    <Container >
  
      <SearchBar>
        <input placeholder="Search Movies"
        value={searchTerm}
        onChange={(e) => setSerachTerm(e.target.value) } />
        <SearchIcon 
        onClick={() => searchMovies(searchTerm) } />
      </SearchBar> 

      <ViwerWrap >
        <Wrap>
            <img src="viewers-disney.png" alt="viewers" />
        </Wrap>
        <Wrap>
            <img src="viewers-pixar.png" alt="viewers"/>
        </Wrap>
        <Wrap>
            <img src="viewers-marvel.png" alt="viewers" />
        </Wrap>
        <Wrap>
            <img src="viewers-starwars.png" alt="viewers"/>
        </Wrap>
        <Wrap>
            <img src="viewers-national.png" alt="viewers" />
        </Wrap>
        </ViwerWrap>
  
      
        <Div >
        
          {movies?.length > 0
             ? (
             <div >
              {movies.map((movie) => (
                 <MovieCard movie={movie} />
              ))} 
              </div>
             ) : (
                <div className="empty" >
                  <h2>No movies found</h2>
                </div>
            
             )}
             
          </Div>
          
       
          

          

        
        
    </Container>
  )
}

export default Home

const Container = styled.div`
  min-height: calc(100vh - 70px);
  padding: 0 calc(3.5vw + 5px);
  transition: all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94) 0s;
  background: black;
  display: flex;
  justify-content: center;




`


const Wrap = styled.div`
width: 80px;
padding: 10px;
border-radius: 10px;
background-color: black;
cursor: pointer;
border: 2px solid rgba(249, 249, 249, 0.1);
box-shadow: rgb(0 0 0 / 69%) 0px 26px 20px -5px;
transition: all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94) 0s;









 img {
    width: 70%;
    hieght: 70%;
    object-fit: cover;
    border-radius: 10px;
    
 }

 &:hover {
    transform: scaleX(1.03);
    border-color: #FF4400;
    opacity: 1;
    
      
  
  }

`
 const ViwerWrap = styled.div`
    overflow: hidden;
    position: fixed;
    margin-top: 5px;
    
    top: 80px;
    display: grid;
    padding: 0 3px;
    grid-gap: 3px;
    grid-template-columns: repeat(5, minmax(0, 1fr));
   

`

const SearchBar =styled.div`
background-color: ;
color: #FF4400;
border-radius: 30px;
top: 45px;
display: flex;
justify-content: center;
box-shadow: rgb(0 0 0 / 69%) 0px 26px 20px -7px;
height: 30px;
cursor: pointer;
position: fixed;


     
     input {
      
      width: 500px;
      border: 1.9px solid #FF4400;
      border-radius: 7px ;
      background-color: black;
      color: white;
      text-align: left;
      
      

      


     


     }

`
const Div = styled.div`
margin-top: 100px;
z-index: -1;
background: black;
display: flex;
justify-content: center;



`

