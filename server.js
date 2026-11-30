const express = require('express');

const app = express();

const connectDB = require('./connect_DB');
connectDB();

app.use(express.json());
app.use("/user", require("./routes/user"));

app.listen(3000, (error) => {error? console.log(error): console.log('Server is running')});
