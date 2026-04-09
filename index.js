const express = require("express");
const app = express();
const port = 3000 || process.env.port;
const { logger } = require("./middlewares/logger");
const errorHandler = require("./middlewares/errorHandler");
const cors = require("cors");
const corsOptions = require("./config/corsOptions");

app.use(logger);

app.use(cors(corsOptions));

app.use(errorHandler);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
