

exports.notFound = (req, res, next) => {
    res.status(404).json({ message: "Route not found" });
    next();
}


exports.errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error"  });
    next();
}

const middleware = {
    notFound: exports.notFound,
    errorHandler: exports.errorHandler
}