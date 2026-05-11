import jwt from "jsonwebtoken";

export const authentication = (req, res, next) => {
  try {
    const token = req.cookies.token;
    console.log("this is token", token);
    if (!token) {
      return res.status(401).json({
        success: true,
        message: "no authentication, no valid",
      });
    }
    const decode = jwt.verify(token, process.env.secret);
    req.user = decode.id;
    next();
  } catch (error) {
    return res.status(200).json({
      message: "invalid toke",
    });
  }
};

