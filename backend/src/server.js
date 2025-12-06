const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); // if db.js is in config folder under src
const Data = require("./models/Data"); // correct
const dropdownRoutes = require("./routes/dropdownRoutes"); // corrected path

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", require("./routes/dropdownRoutes"));

// mongo connect
connectDB();

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// main route = fetch all data
app.get("/api/data", async (req, res) => {
  try {
    const data = await Data.find();
    console.log("Data count:", data.length);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// filter route - case-insensitive
app.get("/api/data/filter", async (req, res) => {
  try {
    const query = {};

    const filterFields = [
      "end_year",
      "topic",
      "sector",
      "region",
      "country",
      "pestle",
      "source",
      "city"
    ];

    filterFields.forEach(field => {
      if (req.query[field]) {
        // case-insensitive match using regex
        query[field] = { $regex: new RegExp(`^${req.query[field]}$`, "i") };
      }
    });

    const filtered = await Data.find(query);
    console.log("Filter Query:", query, "Matched:", filtered.length);

    res.json(filtered);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// get all unique end years
app.get("/api/years", async (req, res) => {
  try {
    const years = await Data.distinct("end_year");
    res.json(years);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

// get all unique topics
app.get("/api/topics", async (req, res) => {
  try {
    const topics = await Data.distinct("topic");
    console.log("Topics:", topics);
    res.json(topics);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// get all unique sectors
app.get("/api/sectors", async (req, res) => {
  try {
    const sectors = await Data.distinct("sector");
    res.json(sectors);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// get all unique regions
app.get("/api/regions", async (req, res) => {
  try {
    const regions = await Data.distinct("region");
    res.json(regions);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// get all unique countries
app.get("/api/countries", async (req, res) => {
  try {
    const countries = await Data.distinct("country");
    res.json(countries);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// get all unique cities
app.get("/api/cities", async (req, res) => {
  try {
    const cities = await Data.distinct("city");
    res.json(cities);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// get all unique sources
app.get("/api/sources", async (req, res) => {
  try {
    const sources = await Data.distinct("source");
    res.json(sources);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// get all unique pestle
app.get("/api/pestles", async (req, res) => {
  try {
    const pestle = await Data.distinct("pestle");
    res.json(pestle);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ------------------- AGGREGATION APIs -------------------

// intensity by year
app.get("/api/summary/intensity-by-year", async (req, res) => {
  try {
    const result = await Data.aggregate([
      { $match: { end_year: { $ne: "" } } },
      { $group: { _id: "$end_year", avgIntensity: { $avg: "$intensity" } } },
      { $sort: { _id: 1 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// likelihood distribution
app.get("/api/summary/likelihood", async (req, res) => {
  try {
    const result = await Data.aggregate([
      { $group: { _id: "$likelihood", count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// relevance distribution
app.get("/api/summary/relevance", async (req, res) => {
  try {
    const result = await Data.aggregate([
      { $group: { _id: "$relevance", count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// topics count
app.get("/api/summary/topics", async (req, res) => {
  try {
    const result = await Data.aggregate([
      { $match: { topic: { $ne: "" } } },
      { $group: { _id: "$topic", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// countries count
app.get("/api/summary/countries", async (req, res) => {
  try {
    const result = await Data.aggregate([
      { $match: { country: { $ne: "" } } },
      { $group: { _id: "$country", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// regions count
app.get("/api/summary/regions", async (req, res) => {
  try {
    const result = await Data.aggregate([
      { $match: { region: { $ne: "" } } },
      { $group: { _id: "$region", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// sectors count
app.get("/api/summary/sectors", async (req, res) => {
  try {
    const result = await Data.aggregate([
      { $match: { sector: { $ne: "" } } },
      { $group: { _id: "$sector", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// intensity by country
app.get("/api/summary/intensity-country", async (req, res) => {
  try {
    const result = await Data.aggregate([
      { $match: { country: { $ne: "" } } },
      { $group: { _id: "$country", avgIntensity: { $avg: "$intensity" } } },
      { $sort: { avgIntensity: -1 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// TEST ROUTE 
app.get("/test/check", async (req, res) => {
  const doc = await Data.findOne();
  res.json(doc);
});


// ------------------- START SERVER -------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
