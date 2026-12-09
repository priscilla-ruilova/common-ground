const passport = require("passport");
const validator = require("validator");
const User = require("../models/User");


//helper function for creating invite codes
 function generateCode(length) {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let retVal = "";
    for (let i = 0, n = charset.length; i < length; ++i) {
      retVal += charset.charAt(Math.floor(Math.random() * n)).toUpperCase();
    }
      return retVal;
  }
exports.getLogin = (req, res) => {
  if (req.user) {
    return res.redirect("/profile");
  }
  res.render("login", {
    title: "Login",
  });
};

exports.postLogin = (req, res, next) => {
  const validationErrors = [];
  if (!validator.isEmail(req.body.email))
    validationErrors.push({ msg: "Please enter a valid email address." });
  if (validator.isEmpty(req.body.password))
    validationErrors.push({ msg: "Password cannot be blank." });

  if (validationErrors.length) {
    req.flash("errors", validationErrors);
    return res.redirect("/");
  }
  req.body.email = validator.normalizeEmail(req.body.email, {
    gmail_remove_dots: false,
  });

  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      req.flash("errors", info);
      return res.redirect("/");
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", { msg: "Success! You are logged in." });
      res.redirect(req.session.returnTo || "/profile");
    });
  })(req, res, next);
};

exports.logout = (req, res) => {
  req.logout(() => {
    console.log('User has logged out.')
  })
  req.session.destroy((err) => {
    if (err)
      console.log("Error : Failed to destroy the session during logout.", err);
    req.user = null;
    res.redirect("/");
  });
};

exports.getSignup = (req, res) => {
  if (req.user) {
    return res.redirect("/profile");
  }
  res.render("signup.ejs", {
    title: "Create Account",
    user: req.user
  });
};

exports.postSignup = (req, res, next) => {
  const validationErrors = [];

  //checking email
  if (!validator.isEmail(req.body.email))
    validationErrors.push({ msg: "Please enter a valid email address." });

  //checking password
  if (!validator.isLength(req.body.password, { min: 8 }))
    validationErrors.push({
      msg: "Password must be at least 8 characters long",
    });

   //confirming passwords match 
  if (req.body.password !== req.body.confirmPassword){
    validationErrors.push({ msg: "Passwords do not match" });
  }
  if (validationErrors.length) {
    req.flash("errors", validationErrors);
    return res.redirect("../signup");
  }
  //new invite code block - checking if both codes are unique and belong to current users 
  //1) first we normalize the invite code and call it as a variabke
  const inviteCode1 = (req.body.inviteCode1 || "").trim().toUpperCase();
  const inviteCode2 = (req.body.inviteCode2 || "").trim().toUpperCase();

 //2) next we check to see if eithe rone or the other is not present
  if (!inviteCode1 || !inviteCode2) {
    validationErrors.push({msg: "You must provide TWO invite codes."})
  }
//3) we check if user is inputting the same inviteCode to both inputs
  if (inviteCode1 && inviteCode2 && inviteCode1 === inviteCode2){
    validationErrors.push({msg: "You shared the same invite code twice. You need two UNIQUE invite codes"})
  }
  //same code as above, making sure the data 
  if (validationErrors.length) {
    req.flash("errors", validationErrors);
    return res.redirect("../signup");
  }
  //4) finding Users in collections that are associated to the signUp inputs
  User.find({
    inviteCode: {
      $in: [inviteCode1, inviteCode2]
    }
  },
  (err, inviters)=> {
    if (err) {
      return next(err)
    }
  // THIS PART WAS GOOGLING
  //4) Ensure two exisitnf users were found, no more, no less
   if (inviters.length !==2) {
    req.flash("errors", {
      msg: "Invite codes must belong to current users."
    })
    return res.redirect("../signup")
   }

  //5) Make sure the code belongs to two different users
  if(inviters[0]._id.equals(inviters[1]._id)) {
    req.flash("errors", {
      msg: "Your invite codes must come from two different users."
    });
    return res.redirect("../signup")
  }
 ///new invite code block
  req.body.email = validator.normalizeEmail(req.body.email, {
    gmail_remove_dots: false,
  });

  const user = new User({
    userName: req.body.userName,
    email: req.body.email,
    password: req.body.password,
    inviteCode: generateCode(6),
    invitedBy: inviters.map(inviter => inviter._id)
  });
  User.findOne(
    { $or: [{ email: req.body.email }, { userName: req.body.userName }] },
    (err, existingUser) => {
      if (err) {
        return next(err);
      }
      if (existingUser) {
        req.flash("errors", {
          msg: "Account with that email address or username already exists.",
        });
        return res.redirect("../signup");
      }
      user.save((err) => {
        if (err) {
          return next(err);
        }
        req.logIn(user, (err) => {
          if (err) {
            return next(err);
          }
          res.redirect("/profile");
        });
      });
    }
  );
});
};
