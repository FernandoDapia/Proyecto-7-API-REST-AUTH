const User = require("../api/models/Users");  
const { verifyJwt } = require("../config/jwt");


const isAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token) { return res.status(401).json({ error: "No estas autorizado" }) }
    const parsedToken = token.replace("Bearer ", "");
    const { id } = verifyJwt(parsedToken);
    const user = await User.findById(id);
    user.password = null;
    req.user = user;
    next();
  } catch (error) {
    return res.status(400).json({ error: "No estas autorizado" });
  }
};


const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "No eres admin" });
  }
  next();  
};

module.exports = { isAuth, isAdmin };
