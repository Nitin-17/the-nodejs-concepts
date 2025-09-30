require("dotenv").config();
const express = require("express");
const { configureCors } = require("./config/corsConfig");
const {
  requestLogger,
  addTimeStamp,
} = require("./middleware/customMiddleware");
const { globalErrorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

//use cors
app.use(configureCors());

//add requestLogger to each request
app.use(requestLogger);
app.use(addTimeStamp);

//express.json middleware
app.use(express.json());

//add global Error Handler
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
