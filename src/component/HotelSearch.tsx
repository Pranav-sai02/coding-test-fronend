import React, { useState } from "react";
import { Hotel } from "../model/Hotel";
import {
  searchHotelsByCity,
  filterHotels,
  createHotel,
} from "../api/Hotel.service";

const HotelSearch = () => {
  const [city, setCity] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [noResults, setNoResults] = useState(false);

  const [newHotelName, setNewHotelName] = useState("");
  const [newHotelCity, setNewHotelCity] = useState("");
  const [newHotelPrice, setNewHotelPrice] = useState("");
  const [newHotelRating, setNewHotelRating] = useState("");

  const handleSearch = async () => {
    try {
      const result = await searchHotelsByCity(city);
      setHotels(Array.isArray(result) ? result : []);
      setNoResults(result.length === 0);
    } catch {
      setHotels([]);
      setNoResults(true);
    }
  };

  const handleFilter = async (value: string) => {
    setHotelName(value);
    if (value === "") {
      handleSearch();
      return;
    }
    try {
      const result = await filterHotels(city, value);
      setHotels(Array.isArray(result) ? result : []);
      setNoResults(result.length === 0);
    } catch {
      setHotels([]);
      setNoResults(true);
    }
  };

  const handleCreate = async () => {
    const newHotel: Hotel = {
      hotelName: newHotelName,
      city: newHotelCity,
      price: Number(newHotelPrice),
      rating: Number(newHotelRating),
    };

    try {
      const res = await createHotel(newHotel);
      alert("Hotel created with ID: " + res.id);
    } catch {
      alert("Failed to create hotel");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Hotel Search</h2>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch} style={{ marginLeft: "10px" }}>
        Search
      </button>

      {hotels.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <input
            type="text"
            placeholder="Filter by hotel name"
            value={hotelName}
            onChange={(e) => handleFilter(e.target.value)}
          />
        </div>
      )}

      {noResults && <p>No hotels found.</p>}

      {Array.isArray(hotels) && hotels.length > 0 && (
        <ul style={{ marginTop: "20px" }}>
          {hotels.map((hotel) => (
            <li key={hotel.id}>
              <strong>{hotel.hotelName}</strong> ----
              address =  {hotel.city}   ,
              price per night =₹{hotel.price}  , 
               rating =  {hotel.rating}
    
            </li>
          ))}
        </ul>
      )}

      <hr />

      <h3>Create New Hotel</h3>
      <input
        type="text"
        placeholder="Hotel Name"
        value={newHotelName}
        onChange={(e) => setNewHotelName(e.target.value)}
      />
      <input
        type="text"
        placeholder="City"
        value={newHotelCity}
        onChange={(e) => setNewHotelCity(e.target.value)}
        style={{ marginLeft: "10px" }}
      />
      <br />
      <input
        type="text"
        placeholder="Price"
        value={newHotelPrice}
        onChange={(e) => setNewHotelPrice(e.target.value)}
        style={{ marginTop: "10px" }}
      />
      <input
        type="text"
        placeholder="Rating"
        value={newHotelRating}
        onChange={(e) => setNewHotelRating(e.target.value)}
        style={{ marginLeft: "10px" }}
      />
      <br />
      <button onClick={handleCreate} style={{ marginTop: "10px" }}>
        Add Hotel
      </button>
    </div>
  );
};

export default HotelSearch;
