export function notFound(req, res) {
  res.status(404).json({
    error: `No route for ${req.method} ${req.originalUrl}`
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'The request body is not valid JSON'
    });
  }

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors)
      .map((item) => item.message);

    return res.status(400).json({
      error: 'Task validation failed',
      details
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      error: `Invalid value for ${err.path}`
    });
  }

  console.error(err);

  res.status(500).json({
    error: 'Something went wrong on the server'
  });
}
