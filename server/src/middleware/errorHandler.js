const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500 ? "Something went wrong on the server" : err.message;

  const payload = { message };
  if (process.env.NODE_ENV !== "production") {
    payload.error = err.message;
  }

  res.status(statusCode).json(payload);
};

export default errorHandler;

