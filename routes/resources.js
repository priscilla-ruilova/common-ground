const express = require("express");
const router = express.Router();
const resourcesController = require("../controllers/resources");
const { ensureAuth, ensureGuest } = require("../middleware/auth");

//Post Routes - simplified for now
router.get("/", resourcesController.getResourcePage)

router.get("/api/resources", resourcesController.getResources)

router.post("/", ensureAuth, resourcesController.createResource); //do I need ensureAuth here?

router.put("/:id", ensureAuth, resourcesController.editResource);

router.delete("/:id", ensureAuth, resourcesController.deleteResource);

module.exports = router;
