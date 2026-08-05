const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  // Header-এ Authorization টোকেন আছে কিনা চেক করা
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 'Bearer <TOKEN>' থেকে আসল টোকেন বের করা
      token = req.headers.authorization.split(' ')[1];

      // টোকেন ভেরিফাই করা
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // ইউজারের ডাটা রিকুয়েস্টে যুক্ত করা
      req.user = decoded;

      next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };