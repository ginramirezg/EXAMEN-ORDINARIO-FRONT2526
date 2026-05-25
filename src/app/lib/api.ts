
import axios from 'axios';

export const SearchAPI = axios.create({
  baseURL: 'https://rickandmortyapi.com/api/',
  timeout: 50000,

});