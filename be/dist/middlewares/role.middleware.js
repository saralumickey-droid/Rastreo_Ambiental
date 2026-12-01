export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            res.status(401).json({
                success: false,
                message: "Debes iniciar sesión para acceder.",
            });
            return;
        }
        if (!allowedRoles.includes(req.user.tipo_usuario)) {
            res.status(403).json({
                success: false,
                message: "No tienes permisos para realizar esta acción.",
            });
            return;
        }
        next();
    };
};
