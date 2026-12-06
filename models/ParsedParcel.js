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

//getters
ParsedParcelSchema.virtual('displayDate').get(function () { //needs to be displayDate to work (idk why) this is a getter function
  return this.salesDate.toLocaleDateString('en-US', { timeZone: 'UTC' });
});

module.exports = mongoose.model("ParsedParcel", ParsedParcelSchema);