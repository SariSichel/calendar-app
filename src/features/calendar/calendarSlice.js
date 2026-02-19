import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// פונקציה שמושכת נתונים מה-API
export const fetchDates = createAsyncThunk('calendar/fetchDates', async ({ start, end }) => {
  const response = await fetch(
    `https://www.hebcal.com/converter?cfg=json&start=${start}&end=${end}&g2h=1`
  );
  const data = await response.json();
  
  // ממירים את הפורמט של ה-API לפורמט שלנו
  // API מחזיר: { hebrew: "...", events: ["Parashat ..."] }
  // אנחנו רוצים: { hebrew: "...", events: [] }  (events של המשתמש, לא של ה-API)
  const dates = {};
  Object.entries(data.hdates).forEach(([dateKey, dateValue]) => {
    dates[dateKey] = {
      hebrew: dateValue.hebrew,
      events: []   // מערך ריק — האירועים של המשתמש (לא מה-API)
    };
  });
  
  return dates;
});

const calendarSlice = createSlice({
  name: 'calendar',
  initialState: {
    dates: {},          // ריק בהתחלה — יתמלא מה-API
    loading: false,
    error: null
  },
  reducers: {
    addEvent: (state, action) => {
      const { date, event } = action.payload;
      if (state.dates[date]) {
        state.dates[date].events.push(event);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDates.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDates.fulfilled, (state, action) => {
        state.loading = false;
        state.dates = action.payload;
      })
      .addCase(fetchDates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { addEvent } = calendarSlice.actions;
export default calendarSlice.reducer;