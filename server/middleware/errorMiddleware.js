const errorHandler = (err, req, res, next) => {
let statusCode = res.statusCode;

if (!statusCode || statusCode === 200) {
statusCode = 500;
}

// Log the real error on the server only.
console.error("ERROR:", {
name: err.name,
message: err.message,
statusCode,
method: req.method,
url: req.originalUrl,
});

// Duplicate Key
if (err.code === 11000) {
return res.status(409).json({
success: false,
message: "Duplicate data found.",
});
}

// Mongoose Validation
if (err.name === "ValidationError") {
const errors = Object.values(err.errors || {}).map(
(item) => item.message
);

```
return res.status(400).json({
  success: false,
  message: "Validation failed.",
  errors,
});
```

}

// Invalid ObjectId
if (err.name === "CastError") {
return res.status(400).json({
success: false,
message: "Invalid resource id.",
});
}

// JWT
if (err.name === "JsonWebTokenError") {
return res.status(401).json({
success: false,
message: "Invalid token.",
});
}

// JWT Expired
if (err.name === "TokenExpiredError") {
return res.status(401).json({
success: false,
message: "Token expired.",
});
}

// Invalid JSON body
if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
return res.status(400).json({
success: false,
message: "Invalid JSON.",
});
}

// Default Error
return res.status(statusCode).json({
success: false,
message: "Something went wrong.",
});
};

module.exports = errorHandler;
