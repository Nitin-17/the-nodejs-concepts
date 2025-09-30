/* 

>> cors is a popular Express middleware that enables cross-origin requests.
>> By default, browsers block requests from a different origin for security reasons.
>> Using cors, you can control which origins are allowed to make requests to your backend.

*/
const cors = require("cors");

const configureCors = () => {
  return cors({
    origin: (origin, callback) => {
      const allowedOrigins = ["http://localhost:3000", "http://localhost:5173"];
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["POST", "PUT", "DELETE", "GET"],
    allowedHeaders: ["Authorization", "Content-Type", "Accept-Version"],
    credentials: true, //enable support for cookies
  });
};

module.exports = { configureCors };
