require("dotenv").config();
const fs = require("fs");
const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const imagesRoutes = require("./routes/images-routes");
const usersRoutes = require("./routes/users-routes");
const uploadsRoutes = require("./routes/uploads-routes");
const healthCheckRoutes = require("./routes/healthcheck-routes");
const deploymentRoutes = require("./routes/deployment-routes");
const legacyRoutes = require("./routes/legacy-routes");
const http = require("http");

const HttpErrors = require("./middleware/http-errors");
const { header } = require("express-validator");
const app = express();

app.use(bodyParser.json());
app.use(express.static(path.join("public/build")));

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE");
    next();
});

app.use("/api/images", imagesRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/uploads", uploadsRoutes);
app.use("/", healthCheckRoutes);
app.use("/", legacyRoutes);
app.use("/", deploymentRoutes);

app.use((req, res, next) => {
    const error = new HttpErrors("Could not find this route.", 404);
    throw error;
});

app.use((error, req, res, next) => {
    if (req.file) {
        fs.unlink(req.file.path, (err) => {});
    }
    if (res.headerSent) {
        return next(error);
    }
    const statusCode = typeof error.code === 'number' ? error.code : 500;
    res.status(statusCode);
    res.json({ message: error.message || "An unknown error occurred!" });
});



mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {

        const httpServer = http.createServer(app);
       
        httpServer.listen(5000, () => {
            console.log('HTTP Server running on port 5000');
        });       
    })
    .catch((err) => { console.error("MongoDB connection error:", err.message); });
