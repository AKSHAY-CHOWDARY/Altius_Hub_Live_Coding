require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productsRouter = require("./routes/productRoutes");
const usersRouter = require("./routes/userRoutes");

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URL = process.env.MONGO_URI || "";
const PORT = process.env.PORT || 4000;

mongoose
	.connect(MONGO_URL)
	.then(() => console.log("Mongo connected"))
	.catch((err) => console.error("Mongo error", err));


app.get("/", (req, res) => {
	res.json({ ok: true });
});

// USER LOGIN AND REGISTER ROUTES
app.use("/api", usersRouter);

// Products Router
app.use("/api/products", productsRouter);

app.use((req, res) => {
	res.status(404).json({ message: "route not found" });
});

app.listen(PORT, () => console.log("Server on " + PORT));
