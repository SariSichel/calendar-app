import React from 'react';
import { useSelector } from 'react-redux';
// import './Calendar.css';
import Day from '../calendar/day.jsx';

const Calendar = () => {
  const dates = useSelector(state => state.calendar.dates);

  return (
    <div className="calendar-container">
      <h1>לוח שנה עברי</h1>
      
      <div className="calendar">
        
        <div className="day-header">ראשון</div>
        <div className="day-header">שני</div>
        <div className="day-header">שלישי</div>
        <div className="day-header">רביעי</div>
        <div className="day-header">חמישי</div>
        <div className="day-header">שישי</div>
        <div className="day-header">שבת</div>
  
        {Object.entries(dates).map(([dateKey, dateValue]) => (
      
          <Day 
            key={dateKey} 
            dateKey={dateKey} 
            dateValue={dateValue} 
          />
        ))}
        
      </div>
    </div>
  );
};

export default Calendar;