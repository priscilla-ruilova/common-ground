const path = require("path");
require("dotenv").config({path: path.resolve(__dirname, "config/.env")});

const { addressToCoord } =
  require("./services/geocoding");

async function test() {
  try {
    const coordinates = await addressToCoord(
      "1600 Amphitheatre Parkway, Mountain View, CA"
    );

    console.log("Test successful!");
    console.log(coordinates);

  } catch (err) {
    console.log("Test failed:", err.message);
  }
}

test();