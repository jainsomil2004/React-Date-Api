import React from 'react';
import PropTypes from 'prop-types';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { Paper } from '@mui/material';

// function getDateParts(dateString) {
  
//   if(!dateString){
//     return {day : '',month : '',year : ''}
//   }
//   const[date] = dateString.split('T')
//   const[month,day,year] = date.split('-')
//   return {day,month,year}
// }

function getDateParts(response) {
  if (!response || !response.date) return { day: '', month: '', year: '' };
  const [month, day, year] = response.date.split('-');
  return { day, month, year };
}

function DateDisplay({response}){

  //console.log(JSON.stringify(response))
  const{day,month,year} = getDateParts(response);
  console.log(day);
  console.log(month);
  console.log(year);
  

  

  return (
    <Paper className="container">
      <List>
          <ListItem>
          <ListItemText data-testid="day">Day: {day}</ListItemText>
      </ListItem>
      <ListItem>
          <ListItemText data-testid="month">Month: {month}</ListItemText>
      </ListItem>
      <ListItem>
          <ListItemText data-testid="year">Year: {year}</ListItemText>
      </ListItem>
      </List>
  </Paper>
  )
}

DateDisplay.propTypes = {
  apiResponse: PropTypes.string
}

export default DateDisplay;