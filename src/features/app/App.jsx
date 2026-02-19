import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Calendar from '../calendar/calendar.jsx'
import { fetchDates } from '../calendar/calendarSlice'

function App() {
  const dispatch = useDispatch();
  const dates = useSelector((state) => state.calendar.dates);
  const loading = useSelector((state) => state.calendar.loading);

  // בטעינה ראשונה — שולח בקשה ל-API עם החודש הנוכחי
  useEffect(() => {
    dispatch(fetchDates({ start: '2026-01-01', end: '2026-01-31' }));
  }, []);

  const firstDate = Object.keys(dates)[0];
  let title = "";
  if (firstDate) {
    const d = new Date(firstDate);
    title = `${d.getMonth() + 1} / ${d.getFullYear()}`;
  }

  if (loading) return <h1>טוען...</h1>;

  return (
    <>
      <h1>{title}</h1>
      <Calendar />
    </>
  );
}

export default App;