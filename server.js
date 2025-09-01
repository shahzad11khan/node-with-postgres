const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const userRoutes = require('./routes/user.route');
const authRoutes = require("./routes/auth.route");
const postRoutes = require("./routes/posts.route");



app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);
app.use("/auth", authRoutes);
app.use("/posts", postRoutes);
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
