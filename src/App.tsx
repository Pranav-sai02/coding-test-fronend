import React from 'react';
import logo from './logo.svg';
import './App.css';
import HotelSearch from './component/HotelSearch';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>Hotel Finder</h1>
      <HotelSearch />
    </div>
  );
}

export default App;
