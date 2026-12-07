const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth");
const homeController = require("../controllers/home");
const postsController = require("../controllers/posts");
const parcelsController = require("../controllers/parcels") //PARCELS CONTROLLER ATIONS 
const resourcesController = require("../controllers/resources")

const { ensureAuth, ensureGuest } = require("../middleware/auth");

//Index or landing page 
router.get("/", homeController.getIndex);
//About Page 
router.get("/about", homeController.getAbout);


//landing page is also login page
router.post("/", authController.postLogin);

//Sign-up 
router.get("/signup", authController.getSignup);
router.post("/signup", authController.postSignup);

//Getting profile.ejs
router.get("/profile", ensureAuth, parcelsController.getProfile)

//getting resources.ejs
// router.get("/resources", resourcesController.getResourcePage)

//finding parcel from Mongodb
// router.get("/parcel", parcelsController.getParcel); 

//Keeping for now 
router.get("/community", ensureAuth, postsController.getCommunityFeed); // means can only see feed if logged in!


//Logout 
router.get("/logout", authController.logout);

//firecrawlScrape
// router.get("/scrape", ensureAuth, parcelsController.parcelDataScrape)

module.exports = router;
