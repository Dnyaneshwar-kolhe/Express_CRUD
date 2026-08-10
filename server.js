const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");

app.use("/users", userRoutes);

const port = 5003;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});