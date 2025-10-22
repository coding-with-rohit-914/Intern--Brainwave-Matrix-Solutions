const { validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
    console.log('Validation check for:', req.body);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log('Validation errors:', errors.array());
        return res.status(400).json({
            message: 'Validation failed',
            errors: errors.array()
        });
    }
    next();
};

module.exports = handleValidationErrors;