import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import  './Externn.css';
import reportWebVitals from './reportWebVitals';
import App from './App';
import Sample from './Sample';
import Home from './Home';
import Person from './Person';
import Display from './Display';
import FavouriteColor from './FavouriteColor';
import FavMovie from './FavMovie';
import Timerr from './Timerr';
import Countt from './Countt';
import Counter from './Counter';
import Component1 from './Component1';
import Axiotodo from './Axiotodo';
import ECommerce from './ECommerce';
import MyReactTab from './MyReactTab';
import DataFt from './DataFt';
import MapExample from './MapExample';
import CountrySelect from './CountrySelect';
import LoginForm from './LoginForm';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <div>
    <CountrySelect></CountrySelect>
    <LoginForm></LoginForm>
</div> 
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
