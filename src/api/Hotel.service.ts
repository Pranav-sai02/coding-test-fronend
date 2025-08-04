

import axios from "axios";
import { Hotel } from "../model/Hotel";


const API_URL = "http://localhost:8080/api/hotels";


export const fetchAllHotels = async (): Promise<Hotel[]> => {
  const response = await axios.get(`${API_URL}/all`);
  return response.data;
};


export const fetchHotelById = async (id: number): Promise<Hotel> => {
  const response = await axios.get(`${API_URL}/get/${id}`);
  return response.data;
};


export const searchHotelsByCity = async (city: string): Promise<Hotel[]> => {
  const response = await axios.get(`${API_URL}/search`, {
    params: { city }
  });
  return response.data;
};


export const filterHotels = async (
  city: string,
  name: string
): Promise<Hotel[]> => {
  const response = await axios.get(`${API_URL}/filter`, {
    params: { city, name }
  });
  return response.data;
};

export const createHotel = async (hotel: Hotel): Promise<Hotel> => {
  const response = await axios.post(`${API_URL}/save`, hotel);
  return response.data;
};

export const deleteHotelById = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/delete/${id}`);
};
