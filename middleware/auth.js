const { getUser } = require("../service/auth");


// Authentication
function checkForAuthentication(req,res,next){

  const tokenCookie = req.cookies?.token;
  req.user = null;
  if (!tokenCookie) {
    return next();
  }

  // const token = tokenCookie;
  const user = getUser(tokenCookie);
  req.user = user;
  return next();

}



// Authorization
function restrictTo(roles = []){

  return function(req,res,next){
    if(!req.user) return res.redirect("/login");

    if(!roles.includes(req.user.role)) return res.status(403).end("Unauthorized.");

    next();
  }


}




module.exports = {
    checkForAuthentication,
    restrictTo,
}