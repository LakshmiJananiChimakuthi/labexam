import React, { useState } from 'react';

// Predefined events for the current month/year (YYYY-MM-DD)
const events = [
  { date: '2025-10-15', title: 'Team Meeting', description: 'Project update and planning.' },
  { date: '2025-10-20', title: 'Client Call', description: 'Discuss requirements and progress.' },
  { date: '2025-10-25', title: 'Workshop', description: 'React training session.' },
];

function InteractiveCalendar() {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const [selectedDate, setSelectedDate] = useState(null);

  // Get total days in month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Handle date click
  const handleDateClick = (day) => {
    const clickedDate = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(clickedDate);
  };

  // Filter events for selected date
  const selectedEvents = events.filter((e) => e.date === selectedDate);

  return (
    <div style={{ textAlign: 'center', fontFamily: 'Arial' }}>
      <h2>
        Calendar - {today.toLocaleString('default', { month: 'long' })} {currentYear}
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '10px',
          width: '320px',
          margin: '16px auto',
        }}
      >
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isSelected = selectedDate === dateStr;

          return (
            <div
              key={day}
              onClick={() => handleDateClick(day)}
              style={{
                padding: '10px',
                borderRadius: '8px',
                backgroundColor: isSelected ? '#4CAF50' : '#f0f0f0',
                color: isSelected ? 'white' : 'black',
                cursor: 'pointer',
                userSelect: 'none',
              }}
              aria-label={`Select ${dateStr}`}
              role="button"
            >
              {day}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '20px' }}>
        {selectedEvents.length > 0 ? (
          selectedEvents.map((event, index) => (
            <div key={index} style={{ marginBottom: '8px' }}>
              <h3 style={{ margin: 0 }}>{event.title}</h3>
              <p style={{ margin: '4px 0 0' }}>{event.description}</p>
            </div>
          ))
        ) : (
          selectedDate && <p>No events for this date.</p>
        )}
      </div>
    </div>
  );
}

export default InteractiveCalendar;
