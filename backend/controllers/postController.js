const { Post, User, Comment, Like } = require('../models/associations');

const createPost = async (req, res) => {
    try {
        const { title, content, tags } = req.body;

        const post = await Post.create({
            title,
            content,
            tags: tags || [],
            authorId: req.user.id
        });

        const postWithAuthor = await Post.findByPk(post.id, {
            include: [{
                model: User,
                as: 'author',
                attributes: ['id', 'username']
            }]
        });

        res.status(201).json({
            message: 'Post created successfully',
            post: postWithAuthor
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error creating post',
            error: error.message
        });
    }
};

const getAllPosts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const { count, rows: posts } = await Post.findAndCountAll({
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
            posts,
            currentPage: page,
            totalPages: Math.ceil(count / limit),
            totalPosts: count
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching posts',
            error: error.message
        });
    }
};

const getPostById = async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id, {
            include: [
                {
                    model: User,
                    as: 'author',
                    attributes: ['id', 'username']
                },
                {
                    model: Comment,
                    as: 'comments',
                    include: [{
                        model: User,
                        as: 'author',
                        attributes: ['id', 'username']
                    }],
                    order: [['createdAt', 'DESC']]
                }
            ]
        });

        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        res.json(post);
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching post',
            error: error.message
        });
    }
};

const updatePost = async (req, res) => {
    try {
        const { title, content, tags } = req.body;

        const post = await Post.findByPk(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        if (post.authorId !== req.user.id) {
            return res.status(403).json({
                message: 'Not authorized to update this post'
            });
        }

        await post.update({
            title: title || post.title,
            content: content || post.content,
            tags: tags || post.tags
        });

        const updatedPost = await Post.findByPk(post.id, {
            include: [{
                model: User,
                as: 'author',
                attributes: ['id', 'username']
            }]
        });

        res.json({
            message: 'Post updated successfully',
            post: updatedPost
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error updating post',
            error: error.message
        });
    }
};

const deletePost = async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        if (post.authorId !== req.user.id) {
            return res.status(403).json({
                message: 'Not authorized to delete this post'
            });
        }

        await post.destroy();

        res.json({
            message: 'Post deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting post',
            error: error.message
        });
    }
};

const likePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const userId = req.user.id;

        const post = await Post.findByPk(postId);
        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        const existingLike = await Like.findOne({
            where: {
                UserId: userId,
                targetId: postId,
                type: 'post'
            }
        });

        if (existingLike) {
            await existingLike.destroy();
            await post.decrement('likesCount');

            res.json({
                message: 'Post unliked',
                likes: post.likesCount - 1
            });
        } else {
            await Like.create({
                UserId: userId,
                targetId: postId,
                type: 'post'
            });
            await post.increment('likesCount');

            res.json({
                message: 'Post liked',
                likes: post.likesCount + 1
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
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost,
    likePost
};