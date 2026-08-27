const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./database/connection");

const app = express();

app.use(cors());
app.use(express.json());

// Rutas de la API
app.use("/api/templates", require("./routes/templateRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/stores", require("./routes/storeRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

app.get("/", (req, res) => {
    res.json({
        proyecto: "OSCRIP",
        version: "1.0.0",
        estado: "API funcionando correctamente"
    });
});

// Ejecución local
if (require.main === module) {
    const PORT = process.env.PORT || 3001;

    app.listen(PORT, () => {
        console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    });
}

module.exports = app;