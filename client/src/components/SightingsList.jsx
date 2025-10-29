export default function SightingsList({ data }) {
  if (!data || data.length === 0) {
    return <p>No sightings found.</p>;
  }

  return (
    <table className="sightings-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>City</th>
          <th>State</th>
          <th>Country</th>
          <th>Shape</th>
          <th>Comments</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => 
          <tr key={item._id}>
            <td>{item.date}</td>
            <td>{item.city}</td>
            <td>{item.state}</td>
            <td>{item.country?.toUpperCase()}</td>
            <td>{item.shape}</td>
            <td>{item.comments}...</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
