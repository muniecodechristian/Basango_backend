import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(cors());

const API_KEY = PROCESS.ENV.API_KEY || "3e3db645d3964cd0b1af7868a0755550"; // ⚠️ Mets ta clé ici

// ----- HOMEPAGE -----
app.get("/", async (req, res) => {
  res.send("server is running");
});

// --------------------------------------
//  ROUTE PRINCIPALE NEWS (recherche)
// --------------------------------------
app.get("/news", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const query = req.query.q || "monde";
    const lang = req.query.lang || "fr";

    const URL = `https://newsapi.org/v2/everything?language=${lang}&sortBy=publishedAt&q=${query}&pageSize=20&page=${page}&apiKey=${API_KEY}`;

    const response = await fetch(URL);
    const data = await response.json();

    res.json(data);
    console.log("Recherche:", query);
  } catch (error) {
    res.status(500).json({ error: "Erreur du serveur : " + error });
    console.log(error);
  }
});

// --------------------------------------
//  ROUTE PAR CATÉGORIE OFFICIELLE
// --------------------------------------
// Ex: /news/category?cat=sport&page=1
// Catégories: business, entertainment, general, health, science, sports, technology
app.get("/news/category", async (req, res) => {
  try {
    const category = req.query.cat || "general";
    const page = req.query.page || 1;
    const lang = req.query.lang || "fr";

    const URL = `https://newsapi.org/v2/top-headlines?category=${category}&language=${lang}&pageSize=20&page=${page}&apiKey=${API_KEY}`;

    const response = await fetch(URL);
    const data = await response.json();

    res.json(data);
    console.log("Catégorie:", category);
  } catch (error) {
    res.status(500).json({ error: "Erreur du serveur : " + error });
    console.log(error);
  }
});

// --------------------------------------
//  ROUTES SPÉCIALES (agriculture, trading…)
// --------------------------------------

// AGRICULTURE
app.get("/news/agriculture", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const lang = req.query.lang || "fr";

    const URL = `https://newsapi.org/v2/everything?language=${lang}&sortBy=publishedAt&q=agriculture&pageSize=20&page=${page}&apiKey=${API_KEY}`;

    const response = await fetch(URL);
    const data = await response.json();

    res.json(data);
    console.log("Agriculture");
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur agriculture : " + error });
  }
});

// TRADING
app.get("/news/trading", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const lang = req.query.lang || "fr";

    const URL = `https://newsapi.org/v2/everything?language=${lang}&sortBy=publishedAt&q=trading&pageSize=20&page=${page}&apiKey=${API_KEY}`;

    const response = await fetch(URL);
    const data = await response.json();

    res.json(data);
    console.log("Trading");
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur trading : " + error });
  }
});

// CRYPTO
app.get("/news/crypto", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const lang = req.query.lang || "fr";

    const URL = `https://newsapi.org/v2/everything?language=${lang}&sortBy=publishedAt&q=crypto&pageSize=20&page=${page}&apiKey=${API_KEY}`;

    const response = await fetch(URL);
    const data = await response.json();

    res.json(data);
    console.log("Crypto");
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur crypto : " + error });
  }
});

// FOREX
app.get("/news/forex", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const lang = req.query.lang || "fr";

    const URL = `https://newsapi.org/v2/everything?language=${lang}&sortBy=publishedAt&q=forex&pageSize=20&page=${page}&apiKey=${API_KEY}`;

    const response = await fetch(URL);
    const data = await response.json();

    res.json(data);
    console.log("Forex");
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur forex : " + error });
  }
});

// ----- LANCER LE SERVEUR -----
const PORT = 5000;
app.listen(PORT, () => {
  console.log("🚀 Serveur backend démarré sur http://localhost:" + PORT);
});
