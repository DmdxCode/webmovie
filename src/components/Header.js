import React, { useState } from 'react'
import styled from 'styled-components'
import MenuIcon from '@mui/icons-material/Menu';
import TheaterComedyIcon from '@mui/icons-material/TheaterComedy';
import SentimentNeutralIcon from '@mui/icons-material/SentimentNeutral';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import HouseIcon from '@mui/icons-material/House';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';
import CloseIcon from '@mui/icons-material/Close';
import Diamond from '@mui/icons-material/Diamond';

function Header() {
  const [burgerStatus, setburgerStatus] = useState(false);
  return (
    <Container >
      <Wrap>
        <Mi onClick={() => setburgerStatus(true)}><MenuIcon /></Mi>
      <Logo><DiamondIcon fontSize='large' />DmdMovies</Logo>
      
      <BurgerNav show={burgerStatus}>
         <CustomClose onClick={() => setburgerStatus(false)}/>
         <ul key={burgerStatus.id}>Category</ul>
        <li><a href="#" id="1"><TheaterComedyIcon /> Comedy</a></li>
        <li><a href="#" id="2"><SentimentNeutralIcon /> Horror</a></li>
        <li><a href="#" id="3"><LiveTvIcon /> Series</a></li>
        <li><a href="#" id="4"><HouseIcon /> Family</a></li>
        <li><a href="#" id="5"><VisibilityIcon /> Show</a></li>
        <li><a href="#" id="6"><EmojiPeopleIcon /> Lifestyle</a></li>
        
        </BurgerNav>  
        </Wrap>
    </Container>
  )
}

export default Header

const Container = styled.nav`
height: 40px;
color: #FF4400; 
border-radius: 2px;
background-color: black;
cursor: pointer;
z-index: 1;
position: fixed;
top: 0;
width: 100vw;






`
const Logo = styled.div`

font-family: 'Montserrat';
font-size: 32px;
display: flex;
justify-content: center;
padding-top: 1px;
fade-in: 12px white;
color: #CAC9C9;
mix-blend-mode: lighten;
z-index: 10;


`

const Mi = styled.div`
display: flex;
justify-content: start;
padding-top: 8px;


`
const Wrap = styled.div`
display: grid;
padding: 0 10px;
grid-gap: 50px;
grid-template-columns: repeat(3, minmax(0, 1fr));
`
const BurgerNav = styled.div`
position: fixed;
z-index: 10;
background: black;
width: 155px;
list-style: none;
text-align: start;
color: black;
padding: 10px;
opacity: 0.9;
top: 0;
bottom: 0;
left: 0;
right: 0;
transform: ${props => props.show? 'translateY(0)': 'translateY(100%)'};
overlay: 100%;
@media(max-width: 200px) {
  display: none;
}
  @media(max-height: 390px) {
    display: none;
}

}

   li{
    padding: 10px 0;
    border-bottom: 0.5px solid #FF4400;

  

    a{
      text-decoration: none;
      color: white;
      font-family: Verdana;
      font-weight: 545;
      opacity: 10;
    }
 }

    Ul {
      color: white;
      text-align: center;
      padding: 13px;
      text-transform: uppercase;
      font-weight: 550;
      font-family: Georgia;

      
    }
`
const CustomClose = styled(CloseIcon)`
color: white;


`
const DiamondIcon =styled(Diamond)`
padding-top: 2px;
color: #FF4400;

`