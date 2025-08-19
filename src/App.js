import React, { useEffect } from 'react';
import { Counter } from './features/counter/Counter';
import './App.css';
import Home from './components/Home';
import Header from './components/Header';
import ReactDOM from 'react-dom';
import MovieCard from './MovieCard';






const App = () => {
  
  return (
    <div>
      <Header />
      <Home /> 
      
    
    </div>
  );
}

export default App;
