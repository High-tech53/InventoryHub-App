const optimizationMiddleware = (req, res, next) => {
  // Response compression is already handled by compression middleware
  // Add caching headers for GET requests
  if (req.method === 'GET') {
    res.set('Cache-Control', 'public, max-age=300'); // 5 minutes cache
  }
  
  // Log request for performance monitoring
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} - ${duration}ms`);
  });

  next();
};

module.exports = optimizationMiddleware;