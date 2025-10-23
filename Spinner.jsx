// Spinner.jsx
import React from 'react';

const Spinner = () => {
  return (
    <div className="text-center my-4">
      {/* You can use an actual GIF or an SVG spinner here */}
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

export default Spinner;
