const Resource = require("../models/Resource")
const {addressToCoord} = require("../services/geocoding")
require("dotenv").config();

module.exports = {
  getResourcePage: async (req, res) => {
    try {
      const resources = await Resource.find({}); //we'll find all resources in the database 
      res.render("resources.ejs", { 
        resources: resources,
        user: req.user,
        mapApiKey: process.env.MAP_API_KEY
       }); //we'll pass it into the ejs and call it 'resources' and also keep track of user specific resources
    } catch (err) {
      console.log(err)
      res.status(500).send("Unable to find resources")      
    }
  },
  getResources: async (req, res) => {
    try {
      const resources = await Resource.find({}); //we'll find all resources in the database 
      res.json(resources); //we'll pass it into the ejs and call it 'resources'
    } catch (err) {
      console.log(err)
      res.status(500).json({ message: err.message })
    }
  },
  createResource: async (req, res) => {
    try {
    //calling the geocoding function in service folder with address input
      const coordinates = await addressToCoord(req.body.address);

      await Resource.create({
        user: req.user.id,
        name: req.body.name,
        resourceType: req.body.resourceType,
        address: req.body.address,
        location: {
            type: "Point",
            coordinates: [
                coordinates.lng,
                coordinates.lat
            ]
            },
        phoneNumber: req.body.phoneNumber,
        websiteLink: req.body.websiteLink,
      });
      console.log('Resource has been added!');
      res.redirect("/resources");
    } catch (err) {
      console.log(err);
      res.status(500).send("Unable to add resource")
    }
  },
  editResource: async (req, res) => {
    try {
      const coordinates = await addressToCoord(req.body.address);
      const editedResource = await Resource.findByIdAndUpdate({
        _id: req.params.id,
        user: req.user.id
      },
        {
          $set: { 
            name: req.body.name,
            resourceType: req.body.resourceType,
            address: req.body.address,
            location: {
            type: "Point",
            coordinates: [
                coordinates.lng,
                coordinates.lat
            ]
            },
            phoneNumber: req.body.phoneNumber,
            websiteLink: req.body.websiteLink, 
          },
        }, 
        {
            new: true,
            runValidators:true
        }
      );

      if(!editedResource) {
        return res.status(404).redirect("/resources");
      }

      console.log("Edited successfully");
      res.redirect("/resources");
    } catch (err) {
        console.log(err);
        res.status(500).send("Unable to edit resource")
    }
  },
  deleteResource: async (req, res) => {
     try {
          // Find post by id
        const deleted = await Resource.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        }); 
        if(!deleted) return res.status(404).send("Resource not added");
          // Delete post from db
        console.log("Successfully deleted Resource");
        res.redirect("/resources");
        } catch (err) {
            console.log(err);
            res.status(500).send("Unable to delete resource")
        }
      },
};
