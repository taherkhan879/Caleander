import { useState } from "react";
import "./App.css";

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Get current month and year
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // First day of the month
  const firstDay = new Date(year, month, 1).getDay();

  // Total days in the month
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Previous month's total days
  const previousMonthDays = new Date(year, month, 0).getDate();

  // Generate calendar dates
  const calendarDays = [];

  // Previous month's dates
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({
      day: previousMonthDays - i,
      type: "previous",
    });
  }

  // Current month's dates
  for (let i = 1; i <= totalDays; i++) {
    calendarDays.push({
      day: i,
      type: "current",
    });
  }

  // Next month's dates
  while (calendarDays.length < 42) {
    calendarDays.push({
      day: calendarDays.length - (firstDay + totalDays) + 1,
      type: "next",
    });
  }

  // Navigate to previous month
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  // Navigate to next month
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Go to today
  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  // Check if a date is today
  const isToday = (day, type) => {
    if (type !== "current") return false;

    const today = new Date();

    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  // Check if a date is selected
  const isSelected = (day, type) => {
    if (type !== "current") return false;

    return (
      day === selectedDate.getDate() &&
      month === selectedDate.getMonth() &&
      year === selectedDate.getFullYear()
    );
  };

  // Select a date
  const selectDate = (day, type) => {
    let newDate;

    if (type === "previous") {
      newDate = new Date(year, month - 1, day);
    } else if (type === "next") {
      newDate = new Date(year, month + 1, day);
    } else {
      newDate = new Date(year, month, day);
    }

    setSelectedDate(newDate);
    setCurrentDate(newDate);
  };

  return (
    <div className="app">
      <div className="calendar-container">
<h1>Taher Caleander</h1>
        {/* Calendar Header */}
        <div className="calendar-header">
          <h1>My Calendar TAher</h1>

          <button className="today-button" onClick={goToToday}>
            Today
          </button>
        </div>

        {/* Month Navigation */}
        <div className="month-navigation">
          <button onClick={previousMonth}>❮</button>

          <h2>
            {monthNames[month]} {year}
          </h2>

          <button onClick={nextMonth}>❯</button>
        </div>

        {/* Week Days */}
        <div className="calendar-grid">
          {weekDays.map((day) => (
            <div className="weekday" key={day}>
              {day}
            </div>
          ))}

          {/* Calendar Dates */}
          {calendarDays.map((date, index) => (
            <button
              key={index}
              className={`calendar-day
                ${date.type !== "current" ? "other-month" : ""}
                ${isToday(date.day, date.type) ? "today" : ""}
                ${isSelected(date.day, date.type) ? "selected" : ""}
              `}
              onClick={() => selectDate(date.day, date.type)}
            >
              {date.day}
            </button>
          ))}
        </div>

        {/* Selected Date */}
        <div className="selected-date">
          <p>Selected Date</p>

          <h3>
            {selectedDate.toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </h3>
        </div>

      </div>
    </div>
  );
}

export default App;
