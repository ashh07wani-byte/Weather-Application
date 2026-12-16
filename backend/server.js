const express = require ("express");
const cors = require ("cors");
require("dotenv").config();
const weatherRouters = require("./routes/weatherRoutes")

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

//weather api routes
app.use("/api/weather", weatherRouters)

app.get("/", (req, res) => {
    res.send("Weather backend is running!");
});


app.listen(3000, ()=>{
    console.log("Server is running on port 3000")
})