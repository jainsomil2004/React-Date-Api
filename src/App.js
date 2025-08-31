import React, { Component, useState } from 'react';
import API from './services/dateAPI';
import DateButton from './components/DateButton';
import DateDisplay from './components/DateDisplay';

function App() {
  const[apiResponse,setApiResponse] = useState('');

  const handleButtonClick = () => {
    API.getAPIResponse().then((res) => {
      //const { date, time } = res.data;
      setApiResponse(res.data || {}); 
    });
  }

  
    return (
      <div>
        <center><h1>Date API</h1></center>
        <center><DateButton onClickButton={handleButtonClick}></DateButton></center>
        <DateDisplay response={apiResponse}></DateDisplay>
      </div>
    );
  
}

export default App;
