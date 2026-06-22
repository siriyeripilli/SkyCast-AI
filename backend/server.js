const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

app.use(cors());

const API_KEY = "0981d843203d59d0700c9e0bf5dd3e59";

app.get('/weather/:city', async (req, res) => {

  const city = req.params.city;

  try {

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    res.json(response.data);

  } catch (error) {

    res.status(500).json({
      message: "City not found"
    });

  }

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});