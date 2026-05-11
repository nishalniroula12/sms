

import jwt from "jsonwebtoken";

export const generateToken = (user, secret, expiresIn) => {
  return jwt.sign(user, secret, { expiresIn });
};