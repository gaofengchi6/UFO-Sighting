import SightingsMap from './components/SightingsMap';
import './App.css';

function App() {
  const sightings = [
    { id: 1, lat: 45.5017, lng: -73.5673, name: 'Montreal', type: 'Bird', date: '2024-01-15' },
    { id: 2, lat: 45.508, lng: -73.55, name: 'Plateau', type: 'Mammal' },
  ];

  return (
    <div className="App">
      <SightingsMap sightings={sightings} />
    </div>
  );
}
export default App;
