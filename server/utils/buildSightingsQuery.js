// helper function to build MongoDB query
export function buildSightingsQuery(params) {
  const { shape, country, state, year, yearStart, yearEnd } = params;
  const query = {};

  // Case-insensitive filtering
  // Code from: 
  // https://stackoverflow.com/questions/7101703/how-do-i-make-case-insensitive-queries-on-mongodb
  // Shape filter
  if (shape) {
    query.shape = { $regex: new RegExp(shape, 'i') };
  }

  // Country filter
  if (country) {
    query.country = { $regex: new RegExp(country, 'i') };
  }

  // State filter
  if (state) {
    query.state = { $regex: new RegExp(state, 'i') };
  }

  // Year filtering
  if (yearStart || yearEnd || year) {
    const yearConditions = [];
    
    // Single year
    if (year) {
      yearConditions.push({ 
        date: { $regex: new RegExp(`/${year}\\s`) }
      });
    }
    
    // Year range
    if (yearStart || yearEnd) {
      const startYear = yearStart ? parseInt(yearStart) : 1900;
      const endYear = yearEnd ? parseInt(yearEnd) : new Date().getFullYear();
      // Create individual year conditions for the range
      const rangeYears = [];
      for (let y = startYear; y <= endYear; y++) {
        rangeYears.push(y.toString());
      }
      
      if (rangeYears.length > 0) {
        yearConditions.push({
          $or: rangeYears.map(year => ({
            date: { $regex: new RegExp(`/${year}\\s`) }
          }))
        });
      }
    }
    
    // Combine year conditions with $or
    if (yearConditions.length > 0) {
      if (yearConditions.length === 1) {
        Object.assign(query, yearConditions[0]);
      } else {
        query.$and = yearConditions;
      }
    }
  }

  return query;
}