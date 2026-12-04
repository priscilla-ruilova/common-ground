const mongoose = require("mongoose");

const ParsedParcelSchema = new mongoose.Schema({
   
    address: { 
        type: String, required: true
    },
    opaNumber: {
        type: String, required: true
    },
    currentBid: {
        type: String,
    },
    salesDate: {
        type: Date,
    }, 
    saleStatus: {
        type: String,
    },
    riskLevel: {
        type: String,
    },
    source: { 
        type: String,
        deafault: "Bid4Assets"
    },
    sourceUrl: {
        type: String,
        default: "https://www.bid4assets.com/philataxsales"
    },
    lastScrapedAt: { 
        type: Date, default: Date.now 
    }
}
);



module.exports = mongoose.model("ParsedParcel", ParsedParcelSchema);