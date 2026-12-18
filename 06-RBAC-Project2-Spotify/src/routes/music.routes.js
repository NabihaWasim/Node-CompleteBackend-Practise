const express=require("express");
const multer=require("multer");
const musicController=require("../contoller/music.controller")
const authMiddleware=require("../middleware/auth.middleware")

const router=express.Router();

const upload=multer({storage:multer.memoryStorage()});

router.post("/uploadMusic",authMiddleware.authArtist,upload.single("music"),musicController.musicMake)

router.post("/uploadAlbum",authMiddleware.authArtist,musicController.albumMake)

router.get("/getAll",authMiddleware.authUser,musicController.getAllMusic)

module.exports=router;