const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers['authorization'];

    if (!token) {
      const err = new Error('No token, access denied');
      err.status = 401;
      throw err;
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user id to request
    req.userId = decoded.userId;

    next();

  } catch (err) {
    if (err.name === 'JsonWebTokenError') {
      err.message = 'Invalid token';
      err.status = 401;
    }
    next(err);
  }
};

module.exports = protect;