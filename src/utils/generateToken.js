const jwt = require("jsonwebtoken");

async function generateJWT(payload,expiresIn="1d") {
  let token = jwt.sign(payload, process.env.JWT_SECREST, {expiresIn});
  return token;
}
async function verifyJWT(token) {
  try {
    let data = await jwt.verify(token,  process.env.JWT_SECREST);
    return data;
  } catch (error) {
    return false;
  }
}
async function decodeJWT(token) {
  try {
    const decoded = jwt.decode(token,  process.env.JWT_SECREST);
    return decoded;
  } catch (error) {
    return false;
  }
}
module.exports = { generateJWT, verifyJWT, decodeJWT };
