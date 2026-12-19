export function notFound(request, response) {
  return response.status(404).json({
    message: `Route not found: ${request.method} ${request.originalUrl}`,
  });
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    return next(error);
  }

  if (error?.type === "entity.parse.failed") {
    return response.status(400).json({ message: "Malformed JSON" });
  }

  if (error?.name === "CastError") {
    return response.status(400).json({ message: "Invalid resource ID" });
  }

  if (error?.name === "ValidationError") {
    return response.status(400).json({
      message: Object.values(error.errors)[0]?.message || "Invalid input",
    });
  }

  if (error?.code === 11000) {
    return response.status(409).json({ message: "Duplicate value" });
  }

  const status = Number.isInteger(error?.status) ? error.status : 500;

  if (status === 500) {
    console.error(error);
  }

  return response.status(status).json({
    message: status === 500 ? "Internal server error" : error.message,
  });
}
