import React from 'react';
import { useDispatch } from 'react-redux'; 
import { addEvent } from './calendarSlice'; 

const Day = ({ dateKey, dateValue }) => {

  const dispatch = useDispatch();
  
  const gregorianDate = new Date(dateKey);
  
  const gregorianDay = gregorianDate.getDate();
  
  const hebrewDate = dateValue.hebrew;
  
  const events = dateValue.events;
  
  const handleEventsClick = () => {
    if (events.length === 0) {
      alert('אין אירועים ליום זה');
    } else {
      alert(events.join('\n'));
    }
  };
  
  const handleAddEvent = () => {
  
    const eventText = prompt('הכנס אירוע חדש:');
    
   
    if (eventText && eventText.trim()) {
    
      dispatch(addEvent({ 
        date: dateKey,          
        event: eventText.trim()  
      }));
    }
   
  };
  
  return (
    <div className="day">
      
      <div className="gregorian-day">
        {gregorianDay}
      </div>
      
      <div className="hebrew-date">
        {hebrewDate}
      </div>
      
      <div className="events-count" onClick={handleEventsClick}>
        {events.length} אירועים
      </div>
      
      <button onClick={handleAddEvent} className="add-event-btn">
        הוסף אירוע
      </button>
      
    </div>
  );
};

export default Day;