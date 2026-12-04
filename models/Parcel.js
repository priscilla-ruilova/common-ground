const mongoose = require("mongoose");

const ParcelSchema = new mongoose.Schema({
    
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ParsedParcel: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ParsedParcel',
        required: true
    }
});

//INDEX KEYS IN MONGODB?? - https://www.mongodb.com/docs/manual/indexes/

//virtual (schema.virtual()) to dynamically fetch related documents without saving an array of IDs to the database.

module.exports = mongoose.model("Parcel", ParcelSchema);

//use mongoose populate to add data from ParsedParcels to land security tracker