// Cache durations in seconds
const CACHE_DURATION = {
  SHORT: 300, 
  MEDIUM: 1800,
  LONG: 3600, 
  VERY_LONG: 86400
};

/**
 * Set caching headers for response
 */
const setCacheHeaders = (res, maxAge, isPublic = true) => {
  const cacheControl = `${isPublic ? 'public' : 'private'}, max-age=${maxAge}`;
  res.set('Cache-Control', cacheControl);
  // Set Expires header
  const expires = new Date(Date.now() + maxAge * 1000).toUTCString();
  res.set('Expires', expires);
};
/**
 * Set no-cache headers for response
 */
const setNoCacheHeaders = (res) => {
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
};
export {
  CACHE_DURATION,
  setCacheHeaders,
  setNoCacheHeaders
};