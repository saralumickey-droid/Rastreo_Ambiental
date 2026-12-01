export const errorHandler = (error, _req, res, _next) => {
    console.error("Error del servidor:", error);
    res.status(500).json({
        success: false,
        message: "Ha ocurrido un error interno en el servidor.",
    });
};
