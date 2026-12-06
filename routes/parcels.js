const express = require("express");
const router = express.Router();
const { ensureAuth, ensureGuest } = require("../middleware/auth");
const parcelsController = require("../controllers/parcels");




router.get("/getParcel", ensureAuth, parcelsController.getParcel)
router.post("/addParcelToTracker/:id", ensureAuth, parcelsController.addParcelToTracker)
router.delete("/deleteParcel/:id", ensureAuth, parcelsController.deleteParcel)

// router.get("/profile", ensureAuth, parcelsController.getProfile); //we call it :id as a variable name because mongodb will automatically create a unique id that appears in the url after the '/'. We could call it anything but we are calling it id!
// router.get("/admin/scrape", ensureAuth, parcelsController.parcelDataScrape); //NEED TO DVIDE MY SCHEMA FROM SCRAPE!

module.exports = router;
