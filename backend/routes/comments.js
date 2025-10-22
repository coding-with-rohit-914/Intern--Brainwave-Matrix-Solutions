const express = require('express');
const { body } = require('express-validator');
const {
    createComment,
    getCommentsByPost,
    updateComment,
    deleteComment,
    likeComment
} = require('../controllers/commentController');
const auth = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validation');

const router = express.Router();

router.post(
    '/:postId',
    auth,
    [
        body('content')
            .trim()
            .isLength({ min: 1, max: 1000 })
            .withMessage('Comment must be between 1 and 1000 characters')
    ],
    handleValidationErrors,
    createComment
);

router.get('/:postId', getCommentsByPost);
router.put('/:id', auth, updateComment);
router.delete('/:id', auth, deleteComment);
router.post('/:id/like', auth, likeComment);

module.exports = router;