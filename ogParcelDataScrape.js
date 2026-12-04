const path = require("path");
require("dotenv").config({path: path.resolve(__dirname, "config/.env")});

const { Firecrawl } = require("firecrawl");
const connectDB = require("./config/database");
const ParsedParcel = require("./models/ParsedParcel");
const z = require("zod");
const fs = require("fs");

//Connecting to the database to store scraped data into collection 
connectDB()

//OG WORKING VERSION
console.log("Loaded key:", process.env.FIRECRAWL_API_KEY ? "Yes" : "Undefined");

const firecrawl = new Firecrawl({
    apiKey: process.env.FIRECRAWL_API_KEY
});


// USING INTERACT ENDPOINT TO SCRAPE PAGINATED DATA

(async function parcelDataScrape() {
// 1. Scraping the url first 
console.log("scrape starting...")
const result = await firecrawl.scrape('https://www.bid4assets.com/philataxsales', {
     formats: ['markdown'],
     maxAge: 0  
    });

const scrapeId = result.metadata?.scrapeId;

//Checking scrape id is successful
console.log("scrape output:", JSON.stringify(result, null, 2))
console.log("scrapeId:", scrapeId);

  if (!scrapeId) {
    throw new Error("No scrapeId returned from initial scrape.");
  }

// 2. Interact endpoint — search for data and return json object
console.log("interact starting...")
    try{
        
        const response = await firecrawl.interact(scrapeId, { prompt: 'This website uses a Kendo UI grid. Locate the sale date dropdown and gather all the available dates. Return the data as JSON. Do not include markdown text.' });
       
        console.log(response.output);

        // 3. This helps to ensure the output is always a json object and removes ```, whitespace, makes it all lowercase  and replaces with emty string
        const parsedData = typeof response.output === "string"
        ? JSON.parse(response.output.trim().replace(/^```(?:json)?\s*/i, ""))
        : response.output;

        const datesArr = []
        for (let i = 0; i < parsedData.length; i+= 3){
            datesArr.push(parsedData.slice(i, i + 3));
        }

        let scrapeIndex = 0

        console.log(parsedData);
        // Looping through available sales dates
        console.log(datesArr);

        const parcels = []
        for(const dates of datesArr){


            console.log("scrape2 starting...")
            const result2 = await firecrawl.scrape('https://www.bid4assets.com/philataxsales', {
                 formats: ['markdown'],
                 maxAge: 0  
                });
            
            const scrapeId2 = result2.metadata?.scrapeId;
            
            //Checking scrape id is successful
            console.log("scrape2 output:", JSON.stringify(result2, null, 2))
            console.log("scrapeId2:", scrapeId2);
            
            if (!scrapeId2) {
              throw new Error("No scrapeId2 returned from initial scrape.");
            }

            for (const date of dates){
                

                await firecrawl.interact(scrapeId2, {prompt: `This website uses a Kendo UI grid. For the ${date} in the sale date dropdown, navigate through all the available table pages in the third table of the url. Wait for the data and extract all the addresses, OPA, sale status and current bid results listed in the table by clicking through all the pages of the table.` })

            const loopResponse = await firecrawl.interact(scrapeId2, { prompt: ` Return all collected data as JSON. Use this structure:
               
                [
                    {
                      "opaNumber": "string",
                      "address": "string",
                      "salesDate": "string",
                      "currentBid": "string",
                      "saleStatus": "string"
                    }
                ]

            Return only as JSON. Do not include Markdown text. Do not invent missing properties.`});
            

            let loopParsedData = typeof loopResponse.output === "string"
            ? JSON.parse(loopResponse.output.trim().replace(/^```(?:json)?\s*/i, ""))
            : loopResponse.output;
            
            console.log(loopParsedData)
            

            while(!loopParsedData){
                console.log("scrape3 starting...")
                const result3 = await firecrawl.scrape('https://www.bid4assets.com/philataxsales', {
                formats: ['markdown'],
                maxAge: 0  
                });
            
            const scrapeId3 = result3.metadata?.scrapeId;
            

             if (!scrapeId3) {
              throw new Error("No scrapeId3 returned from initial scrape.");
            }

            await firecrawl.interact(scrapeId3, {prompt: `This website uses a Kendo UI grid. For the ${date} in the sale date dropdown, navigate through all the available table pages in the third table of the url. Wait for the data and extract all the addresses, OPA, sale status and current bid results listed in the table by clicking through all the pages of the table.` })

            const loopResponseNoOutput = await firecrawl.interact(scrapeId3, { prompt: ` Return all collected data as JSON. Use this structure:
        
                [
                    {
                      "opaNumber": "string",
                      "address": "string",
                      "salesDate": "string",
                      "currentBid": "string",
                      "saleStatus": "string"
                    }
                ]
                
            Return only as JSON. Do not include Markdown text. Do not invent missing properties.`})
            
            loopParsedData = typeof loopResponseNoOutput.output === "string"
            ? JSON.parse(loopResponseNoOutput.output.trim().replace(/^```(?:json)?\s*/i, ""))
            : loopResponseNoOutput.output;

            }

            console.log(loopParsedData)


            parcels.push(loopParsedData)

            // // 5. Save the keys and values to MongoDB! 
            // const storedParcels = await ParsedParcel.insertMany(loopParsedData)
        
            }
        
            // fs.writeFileSync(`parcelScrapeResults${scrapeIndex}.json`, JSON.stringify(parcels, null, 2));

            scrapeIndex += 1


            await firecrawl.stopInteraction(scrapeId2);
            console.log("Session in loop stopped.")

        }
        console.log(parcels);

        
        
    } catch (error) {
        console.log("Interact error:", error.message || error);
    } finally{
        try {
        /* 4. Stop the session - always necessary. 
        
        Wrapping Firecrawl interaction in a try...finally block guarantees that stopInteraction always runs—even if an error occurs mid-scrape—preventing the live browser session from idling and burning extra credits. Try finally and try catch to double check where code is failing.. */

        await firecrawl.stopInteraction(scrapeId);
        console.log("Session stopped.") 
        } catch (stopError) {
        console.log ("Session closed early:", stopError.message)
        }
    }
})();
// module.exports = { parcelDataScrape };

