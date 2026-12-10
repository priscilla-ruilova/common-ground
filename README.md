# Common Ground

### Intro:
This full stack app is built with urban growers and land stewards of Philadelphia in mind. Philadelphia has a long history of community-managed land, a practice of stewarding vacant and underutilized land in the city.

For decades, information streams between urban farmers, gardeners, and advocates have been strained. Older populations and non-English-speaking populations often get left behind. 

Common Ground is breaking this cycle, by providing a community-trusted communication system, land security tracker, and rescource map that address the biggest obstacle for urban farmers: land security. 

## Features
- This app includes authentication and login for secure accesss to the communication system and to share resources. Creating a login is not necessary for viewing the resource maps which allows all community members to benefit from this app. 
    - Part of the signup process will require an invite code from two exisiting users to ensure that bad actors are not able to access land tracking information.
- Signed-in users have access to the Land Security Tracker on their profile page. They have the option of searching for the plots of land they steward by address or OPA Number (a unique 9-digit parcel number) to view how at-risk their land is of being sold at auction. Users then have the option to add their parcel of interest to their personal "saved parcels" to keep track of upcoming sales.
- All users have access to the Resource Map, a compilation of shared resources from existing users plotted on a map and available in list form.
- Signed-in users have access to the ciitzen science forum so that advice, growing techniques, and wisdom from diverse communities can be collected and offered back to the user community in a forum interface created using [Discourse](https://www.discourse.org/), an open-source forum and discussion platform.

### Live Link

To access this website-in-progress you can [**click here**](https://common-ground-q46x.onrender.com/).

![screenshot of the home page](/public/imgs/screenshotHomePage.png)

### How to Use:
- Create a login with a community 'check' so that the full app can only be accessed by users with invite codes from current users. 
- Visit your profile page and search for parcels of interest. Check to see if land that you're stewarding is at risk and add it to your Land Security Tracker to monitor any upcoming sheriff or auction sales.
- View the Resource Map for city-wide resources for growers in Philadelphia.
- Use a form to submit resources. Add as many as you like!
- Read about advice, ag-related growing practices and wisdom that others share in the citizen science forum. 
- Delete anything you create.  

### Tech Stack: 
- Front-end: CSS, JavaScript 
- Backend: Node.js, Express, EJS, Passport, Bcrypt
- Database: MongoDB
- APIs: Google Maps JavaScript API, Firecrawl API

### Future Features: 
- I'd like to make better use of mapping tools like Leaflet to add more interactive maps that not only plot resources but also aggregated user location data.