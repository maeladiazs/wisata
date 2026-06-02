const path = require("path");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const destinations = [
  {
    id: 1,
    name: "Pulau Komodo",
    location: "Nusa Tenggara Timur",
    description: "Habitat asli komodo dengan pantai pasir merah muda yang memukau.",
    price: 250000,
    image: "https://images.unsplash.com/photo-1516748831066-95a36a3da7da?w=600&q=80",
  },
  {
    id: 2,
    name: "Candi Borobudur",
    location: "Magelang, Jawa Tengah",
    description: "Candi Buddha terbesar di dunia, warisan budaya UNESCO.",
    price: 50000,
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=600&q=80",
  },
  {
    id: 3,
    name: "Raja Ampat",
    location: "Papua Barat",
    description: "Surga bawah laut dengan keanekaragaman hayati terkaya di dunia.",
    price: 500000,
    image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=600&q=80",
  },
  {
    id: 4,
    name: "Kawah Ijen",
    location: "Banyuwangi, Jawa Timur",
    description: "Fenomena api biru (blue fire) yang langka dan danau kawah belerang.",
    price: 100000,
    image: "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=600&q=80",
  },
];

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "wisata", time: new Date().toISOString() });
});

app.get("/api/destinations", (_req, res) => {
  res.json(destinations);
});

app.get("/api/destinations/:id", (req, res) => {
  const item = destinations.find((d) => d.id === Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: "Destinasi tidak ditemukan" });
  }
  res.json(item);
});

app.listen(PORT, () => {
  console.log(`Server wisata berjalan di http://localhost:${PORT}`);
});

module.exports = app;
