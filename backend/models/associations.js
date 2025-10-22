const User = require('./User');
const Post = require('./Post');
const Comment = require('./Comment');
const Like = require('./Like');

User.hasMany(Post, {
    foreignKey: 'authorId',
    as: 'posts',
    onDelete: 'CASCADE'
});
Post.belongsTo(User, {
    foreignKey: 'authorId',
    as: 'author'
});

User.hasMany(Comment, {
    foreignKey: 'authorId',
    as: 'comments',
    onDelete: 'CASCADE'
});
Comment.belongsTo(User, {
    foreignKey: 'authorId',
    as: 'author'
});

Post.hasMany(Comment, {
    foreignKey: 'postId',
    as: 'comments',
    onDelete: 'CASCADE'
});
Comment.belongsTo(Post, {
    foreignKey: 'postId',
    as: 'post'
});

User.hasMany(Like, {
    foreignKey: 'UserId',
    as: 'likes',
    onDelete: 'CASCADE'
});
Like.belongsTo(User, {
    foreignKey: 'UserId',
    as: 'user'
});

Post.hasMany(Like, {
    foreignKey: 'targetId',
    constraints: false,
    scope: {
        type: 'post'
    },
    as: 'likes',
    onDelete: 'CASCADE'
});

Comment.hasMany(Like, {
    foreignKey: 'targetId',
    constraints: false,
    scope: {
        type: 'comment'
    },
    as: 'likes',
    onDelete: 'CASCADE'
});

module.exports = {
    User,
    Post,
    Comment,
    Like
};