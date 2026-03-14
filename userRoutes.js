const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, path.join(__dirname,'../public/userImages'));
    },
    filename: function(req,file,cb){
        const name = Date.now() + '-' + file.originalname;
        cb(null, name);
    }
});

const upload = multer({storage:storage});

// routes
router.get("/register", userController.loadRegister);
router.post("/register", upload.single("image"), userController.insertUser);

module.exports = router;