import { useState } from 'react';

export default function Filters({ onFilter }) {
  const [year, setYear] = useState('');
  const [shape, setShape] = useState('');
  const [country, setCountry] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({ year, shape, country });
  };

  return (
    <form onSubmit={handleSubmit} className="filters">
      <input
        type="text"
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />
      <input
        type="text"
        placeholder="Shape"
        value={shape}
        onChange={(e) => setShape(e.target.value)}
      />
      <input
        type="text"
        placeholder="Country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />
      <button type="submit">Apply Filters</button>
    </form>
  );
}