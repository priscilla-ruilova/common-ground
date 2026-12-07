const mongoose = require("mongoose");

const ResourceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  name: {
    type: String,
    required: true,
  },
  resourceType: {
    type: String,
    enum: ['physical', 'financial', 'educational', 'community-based', 'legal', 'other'],
    default: 'other',
    required: true,
  },
  address: {
    type: String,
    required: true
  },
  location: {
    type: {
        type: String,
        enum: ["Point"],
        required: true
    },
    coordinates: {
        type: [Number],
        required: true
    }
  },
  phoneNumber: {
    type: String,
  },
  websiteLink: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
// this a geospacial index for future geospacial modeling! It'll help clean up my mongodb database so that i can search by radius and others in the future
ResourceSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Resource", ResourceSchema);

//geojson mongoose docs: https://mongoosejs.com/docs/geojson.html