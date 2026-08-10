const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Conexión a PostgreSQL
require("./database/connection");

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/templates", require("./routes/templateRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

app.get("/", (req, res) => {
  res.json({
    proyecto: "OSCRIP",
    version: "1.0.0",
    estado: "API funcionando correctamente"
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});