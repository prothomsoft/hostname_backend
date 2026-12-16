const express = require("express");
const uploadsController = require("../controllers/uploads-controllers");
const fileUpload = require("../middleware/file-upload");
const router = express.Router();
const checkAuth = require("../middleware/check-auth");

router.use(checkAuth);

router.post("/upload", function(req, res, next) {
    fileUpload.array("images")(req, res, function(err) {
        if (err) {
            console.error("Upload error:", err.code, err.message);
            return res.status(500).json({ message: "File upload failed: " + err.message });
        }
        next();
    });
}, uploadsController.upload);

module.exports = router;
