const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Esto permite recibir el JSON de Juan

// Rutas
app.get("/", (req, res) => {
  res.send("API Auth funcionando");
});

app.use("/api/auth", authRoutes);

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB conectado con éxito");
    // Solo encendemos el servidor si la base de datos conecta
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Error de conexión a MongoDB:", error.message);
  });