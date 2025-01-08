const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 5000;


app.use(cors());


app.get('/api', async (req, res) => {
  const { search = "", page = 1 } = req.query;
  const paginate = 10;

  try {
    const response = await axios.get('https://api.razzakfashion.com', {
      params: {
        paginate,
        search,
        page,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error("Error fetching data from external API:", error);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});



