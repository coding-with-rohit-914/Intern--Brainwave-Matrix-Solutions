const express = require('express');
const { body } = require('express-validator');
const {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost,
    likePost
} = require('../controllers/postController');
const auth = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validation');

const router = express.Router();

router.post(
    '/',
    auth,
    [
        body('title')
            .trim()
            .isLength({ min: 1, max: 200 })
            .withMessage('Title must be between 1 and 200 characters'),
        body('content')
            .trim()
            .isLength({ min: 1 })
            .withMessage('Content is required')
    ],
    handleValidationErrors,
    createPost
);

router.get('/', getAllPosts);
router.get('/:id', getPostById);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);
router.post('/:id/like', auth, likePost);

module.exports = router;