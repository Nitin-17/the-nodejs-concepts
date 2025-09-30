class APIError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = "API Error"; //set the default to API error
  }
}

/* 
It’s a higher-order function → a function that returns another function.
asyncHandler takes in a function fn (your route handler).
It returns a new function (req, res, next) that Express will call.
*/
const asyncHandler = (fn = (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
});

//global error handler. The presence of err in arguments signals express that this is an error handler
const globalErrorHandler = (err, req, res, next) => {
  console.log(err?.stack);

  if (err instanceof APIError) {
    return res.status(err?.statusCode).json({
      status: "Error",
      message: err.message,
    });
  }
  //handle mongoose validation ->
  else if (err.name === "validationError") {
    return res.status(400).json({
      status: "error",
      message: "validation Error",
    });
  } else {
    return res.status(500).json({
      status: "error",
      message: "An unexpected error occured",
    });
  }
};

module.exports = { APIError, asyncHandler, globalErrorHandler };
