const { Firecrawl } = require("firecrawl");
const Parcel = require("../models/Parcel");
const z = require("zod");
const fs = require("fs");
const ParsedParcel = require("../models/ParsedParcel");
const { es } = require("zod/locales");
require("dotenv").config();

//TEST VERSION WITH IMPORT WRAPPING
const firecrawl = new Firecrawl({
    // No API key needed to get started but can add one for higher rate limits:
    apiKey: process.env.FIRECRAWL_API_KEY
});

module.exports = {
    getProfile: async (req, res) => {
        try {
          const savedParcels = await Parcel.find({user:req.user.id}).populate("ParsedParcel");
          console.log(savedParcels)
          res.render("profile.ejs", { user: req.user, savedParcels: savedParcels }); 
        } catch (err) {
          console.log(err);
          res.redirect("/profile");
        }
      },
    getParcel: async (req, res) => {
        //  console.log(req.query.parcelSearch)
         try {
            const savedParcels = await Parcel.find({user: req.user.id}).populate("ParsedParcel");
            const searchTerm = (req.query.parcelSearch || "").trim();
            let parcels = [];

            if (searchTerm) {
              if (/^\d+$/.test(searchTerm)){
                parcels = await ParsedParcel.find({"opaNumber": searchTerm})
              } else {
                parcels = await ParsedParcel.aggregate([
                    {
                      "$search": {
                        "index": "default", //this references search index in mongodb
                        "autocomplete": {
                            "query": searchTerm,
                            "path": "address",
                            "fuzzy": {
                                "maxEdits": 2
                            }
                        },
                      },
                    },
                    {"$limit": 25},
                    {
                        "$project": {
                            opaNumber: 1,
                            address: 1,
                            salesDate: 1,
                            currentBid: 1,
                        },
                    },
                ]);
              }
            }
            res.render("profile.ejs", { 
                user: req.user,
                parcels,
                savedParcels
            })
         } catch (err) {
           console.log(err);
           res.redirect("/profile");
         }    
    },

    addParcelToTracker: async (req, res) => {
    try {
    const parsedParcel = await ParsedParcel.findById(req.params.id)
  
    console.log(req.params.id)
    console.log(parsedParcel)

      await Parcel.create({
        user: req.user.id,
        ParsedParcel: parsedParcel._id
      });
      console.log("Parcel has been added!");
      res.redirect("/profile");
    } catch (err) {
        if(err.code === 11000){
          return res.redirect("/profile")
        }
        console.log(err);
        res.redirect("/profile")
    }
  },
  deleteParcel: async (req, res) => {
   try {
      // Find post by id
      const deleted = await Parcel.findOneAndDelete({ 
        _id: req.params.id,
        user: req.user.id,
     }); 
     if(!deleted) return res.status(404).redirect("/profile");
      // Delete post from db
      console.log("Deleted Parcel");
      res.redirect("/profile");
    } catch (err) {
      res.redirect("/profile");
    }
  },
};
// aggregate method:
//  const parcelQuery = await Parcel.aggregate([
//                     {
//                       $search: {
//                         index: "default",
//                         text: {
//                           query: req.query.parcelSearch,
//                           path: "address",
//                         }
//                       }
//                     }
//                 ]);
/*
getParcel: async (req, res) => {
        //  console.log(req.query.parcelSearch)
         try {
            if(Number(req.query.parcelSearch)){
                const parcelQuery = await Parcel.find({
                "opaNumber": req.query.parcelSearch   
                })
            console.log("OPA Number:", parcelQuery)
            } else {
                 const parcelQuery = await Parcel.aggregate([
                    {
                      "$search": {
                        "autocomplete": {
                            "query": `${req.query.parcelSearch}`,
                            "path": "address",
                            "fuzzy": {
                                "maxEdits": 2
                            }
                        }
                      }
                    }
                ]);
            console.log("Address:", parcelQuery)
            }
            res.render("profile.ejs", { 
                posts: posts, 
                user: req.user 
            })
         } catch (err) {
           res.status(500).send({ message: err.message}) //added
           console.log(err);
           res.redirect("/profile");
         }
        
    }
    */