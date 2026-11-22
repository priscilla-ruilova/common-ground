const mongoose = require("mongoose");

const ParcelSchema = new mongoose.Schema({
    address: { type: String, trim: true, uppercase: true
    },
    opaNumber: {
        type: String, required: true, unique: true,
    },
    saleDate: {
        type: Date,
    },
    currentBid: {
        type: String,
    }
});

module.exports = mongoose.model("Parcel", ParcelSchema);
