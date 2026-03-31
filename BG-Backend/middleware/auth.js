import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "Missing Bearer token" });
    }

    const token = authHeader.split(" ")[1];
    const SECRET_KEY = process.env.JWT_SECRET || "my_super_secret_123";

    const tokenDecode = jwt.verify(token, SECRET_KEY);

    if (tokenDecode.id) {
      // 🐛 THE FIX: If req.body is undefined, make it an empty object first!
      req.body = req.body || {};
      req.body.userId = tokenDecode.id;

      next();
    } else {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Token ID" });
    }
  } catch (error) {
    console.error("JWT Verification Error:", error.message);
    res
      .status(401)
      .json({ success: false, message: `JWT Error: ${error.message}` });
  }
};

export default userAuth;
