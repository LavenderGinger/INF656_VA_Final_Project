export function errorHandler(err, req, res, next) {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            status: "fail",
            message: "Invalid JSON format in request body.",
        });
    }
    console.error(err);
    res.status(500).json({
        status: "error",
        message: "An unexpected error occurred on the server.",
    });
}