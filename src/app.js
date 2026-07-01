const express = require("express");

const userRoutes = require("./routes/user.routes");
const movieRoutes = require("./routes/movieroutes");
const bookmarkRoutes = require("./routes/bookmarkroutes");
// app.use(express.json());

const app = express();

app.use(express.json());
app.use("/movies", movieRoutes);
app.use("/users", userRoutes);
app.use("/bookmarks", bookmarkRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
