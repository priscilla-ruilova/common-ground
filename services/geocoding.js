require("dotenv").config();

const GEOCODING_API_KEY= process.env.GEOCODING_API_KEY;
 
   async function addressToCoord(address){
    if (!GEOCODING_API_KEY){
    throw new Error("API Key missing");
 }
    if(!address) {
        throw new Error("An address is required")
    }
    const geocodeUrl= `https://geocode.googleapis.com/v4/geocode/address/${encodeURIComponent(address)}?key=${GEOCODING_API_KEY}`
    
    const res = await fetch(geocodeUrl)

    if(!res.ok) {
        const body = await res.json().catch(()=> ({}))
        throw new Error(`Geocoding failed (${res.status}): ${body.error?.message || "unknown error"}`);
    }
    //turning response into JSON
    const data = await res.json();

    if(!data.results.length){
        throw new Error("No address found")
    }

    const coordinates = data.results[0].location;
    console.log("Coordinates found:", coordinates);

    return {
        lat: coordinates.latitude,
        lng: coordinates.longitude
    };
   }
    
module.exports = {addressToCoord}