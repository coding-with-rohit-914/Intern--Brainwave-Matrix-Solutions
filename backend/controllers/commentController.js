const { Comment, Post, User, Like } = require('../models/associations');

const createComment = async (req, res) => {
    try {
        const { content } = req.body;
        const postId = req.params.postId;

        const post = await Post.findByPk(postId);
        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        const comment = await Comment.create({
            content,
            authorId: req.user.id,
            postId: postId
        });

        await post.increment('commentCount');

        const commentWithAuthor = await Comment.findByPk(comment.id, {
            include: [{
                model: User,
                as: 'author',
                attributes: ['id', 'username']
            }]
        });

        res.status(201).json({
            message: 'Comment added successfully',
            comment: commentWithAuthor
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error creating comment',
            error: error.message
        });
    }
};

const getCommentsByPost = async (req, res) => {
    try {
        const postId = req.params.postId;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const { count, rows: comments } = await Comment.findAndCountAll({
            where: { postId },
            include: [{
                model: User,
                as: 'author',
                attributes: ['id', 'username']
            }],
            order: [['createdAt', 'DESC']],
            limit,
            offset
        });

        res.json({
            comments,
            currentPage: page,
            totalPages: Math.ceil(count / limit),
            totalComments: count
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching comments',
            error: error.message
        });
    }
};

const updateComment = async (req, res) => {
    try {
        const { content } = req.body;

        const comment = await Comment.findByPk(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: 'Comment not found'
            });
        }

        if (comment.authorId !== req.user.id) {
            return res.status(403).json({
                message: 'Not authorized to update this comment'
            });
        }

        await comment.update({ content });

        const updatedComment = await Comment.findByPk(comment.id, {
            include: [{
                model: User,
                as: 'author',
                attributes: ['id', 'username']
            }]
        });

        res.json({
            message: 'Comment updated successfully',
            comment: updatedComment
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error updating comment',
            error: error.message
        });
    }
};

const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findByPk(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: 'Comment not found'
            });
        }

        if (comment.authorId !== req.user.id) {
            return res.status(403).json({
                message: 'Not authorized to delete this comment'
            });
        }

        const post = await Post.findByPk(comment.postId);
        if (post) {
            await post.decrement('commentCount');
        }

        await comment.destroy();

        res.json({
            message: 'Comment deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting comment',
            error: error.message
        });
    }
};

const likeComment = async (req, res) => {
    try {
        const commentId = req.params.id;
        const userId = req.user.id;

        const comment = await Comment.findByPk(commentId);
        if (!comment) {
            return res.status(404).json({
                message: 'Comment not found'
            });
        }

        const existingLike = await Like.findOne({
            where: {
                UserId: userId,
                targetId: commentId,
                type: 'comment'
            }
        });

        if (existingLike) {
            await existingLike.destroy();
            await comment.decrement('likesCount');

            res.json({
                message: 'Comment unliked',
                likes: comment.likesCount - 1
            });
        } else {
            await Like.create({
                UserId: userId,
                targetId: commentId,
                type: 'comment'
            });
            await comment.increment('likesCount');

            res.json({
                message: 'Comment liked',
                likes: comment.likesCount + 1
            });
        }
    } catch (error) {
        res.status(500).json({
            message: 'Error updating like',
            error: error.message
        });
    }
};

module.exports = {
    createComment,
    getCommentsByPost,
    updateComment,
    deleteComment,
    likeComment
};