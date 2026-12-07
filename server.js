//Use .env file in config folder
require("dotenv").config({ path: "./config/.env" });

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const passport = require("passport");
const session = require("express-session");
const MongoStore = require("connect-mongo")(session);
const methodOverride = require("method-override"); //this helps us change form methods!
const flash = require("express-flash");
const logger = require("morgan");

const connectDB = require("./config/database");
const mainRoutes = require("./routes/main");
const postRoutes = require("./routes/posts");
const commentRoutes = require("./routes/comments");
const parcelRoutes = require("./routes/parcels");
const resourceRoutes = require("./routes/resources");

const { Firecrawl } = require("firecrawl");
const firecrawl = new Firecrawl();

const app = express();

// Passport config
require("./config/passport")(passport);

//Using EJS for views
app.set("view engine", "ejs");

//Static Folder
// app.use(express.static("public"));
app.use(express.static(path.join(__dirname, "public")));

//Body Parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//Logging
app.use(logger("dev"));

//Use forms for put / delete
app.use(methodOverride("_method")); //look for this query param when we use method override! 

// Setup Sessions - stored in MongoDB
app.use(
  session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: false,
    store: new MongoStore({ mongooseConnection: mongoose.connection }),
  })
);

// Passport middleware
app.use(passport.initialize()); // Used to initialize passport
app.use(passport.session()); // Used to persist login sessions

//Use flash messages for errors, info, ect...
app.use(flash());

//connecting to database
connectDB();

//Setup Routes For Which The Server Is Listening
app.use("/", mainRoutes);
app.use("/post", postRoutes);
app.use("/comment", commentRoutes);
app.use("/parcel", parcelRoutes); // Parcel ADDITION BUT HOW TO CONNECT?
app.use("/resources", resourceRoutes);

//Server Running
app.listen(process.env.PORT || 2121, () => {
  console.log(`Server is running on ${process.env.PORT}, you better catch it!`);
});
