const express = require("express");
const multer = require("multer");
const db = require("./db");

// Inicializar app
const app = express();
app.use(express.static("public"));
app.use(express.json());

// Debug global (te muestra cualquier error real)
process.on("uncaughtException", (err) => {
    console.error("🔥 ERROR GLOBAL:", err);
});

// Configuración de Multer para subir GIFs
const storage = multer.diskStorage({
    destination: "public/uploads",
    filename: (req, file, cb) => cb(null, Date.now() + ".gif")
});

const upload = multer({ storage });

// =========================
// SUBIR GIF
// =========================

app.post("/upload", upload.single("gif"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No se recibió archivo" });
        }

        const ruta = "/uploads/" + req.file.filename;

        // Insertar en MySQL
        await db.query(
            "INSERT INTO gifs (titulo, ruta, popularidad) VALUES (?, ?, ?)",
            ["GIF subido", ruta, Math.floor(Math.random() * 100)]
        );

        res.sendStatus(200);
    } catch (err) {
        console.error("❌ ERROR SUBIENDO GIF:", err);
        res.sendStatus(500);
    }
});

// =========================
// OBTENER GIFS
// =========================

app.get("/gifs", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT * FROM gifs ORDER BY popularidad DESC"
        );
        res.json(result);
    } catch (err) {
        console.error("❌ ERROR AL OBTENER GIFS:", err);
        res.sendStatus(500);
    }
});

// =========================
// INICIAR SERVIDOR
// =========================

app.listen(3000, () => {
    console.log("🚀 Servidor corriendo en http://localhost:3000");

    // Probar conexión MySQL
    db.query("SELECT 1")
        .then(() => console.log("✅ MySQL conectado correctamente"))
        .catch(err => console.error("❌ Error conectando a MySQL:", err));
});
