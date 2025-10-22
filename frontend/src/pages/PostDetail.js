import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsAPI, commentsAPI } from '../utils/api';
import Comment from '../components/Comment';

const PostDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [commentLoading, setCommentLoading] = useState(false);
    const [likeLoading, setLikeLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPostAndComments();
    }, [id]);

    const fetchPostAndComments = async () => {
        try {
            setLoading(true);
            setError(null);
            const [postResponse, commentsResponse] = await Promise.all([
                postsAPI.getById(id),
                commentsAPI.getByPost(id)
            ]);

            setPost(postResponse.data);
            setComments(commentsResponse.data?.comments || []);
        } catch (error) {
            console.error('Error fetching post:', error);
            setError('Post not found or failed to load.');
        } finally {
            setLoading(false);
        }
    };

    const handleLike = async () => {
        if (!user) return;

        setLikeLoading(true);
        try {
            await postsAPI.like(post.id);
            const response = await postsAPI.getById(id);
            setPost(response.data);
        } catch (error) {
            console.error('Error liking post:', error);
        } finally {
            setLikeLoading(false);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || !user) return;

        setCommentLoading(true);
        try {
            const response = await commentsAPI.create(id, newComment);
            setComments(prev => [response.data.comment, ...prev]);
            setNewComment('');

            const postResponse = await postsAPI.getById(id);
            setPost(postResponse.data);
        } catch (error) {
            console.error('Error adding comment:', error);
        } finally {
            setCommentLoading(false);
        }
    };

    const handleCommentUpdate = (updatedComment) => {
        setComments(prev =>
            prev.map(comment =>
                comment.id === updatedComment.id ? updatedComment : comment
            )
        );
    };

    const handleCommentDelete = (commentId) => {
        setComments(prev => prev.filter(comment => comment.id !== commentId));

        setPost(prev => ({
            ...prev,
            commentCount: (prev.commentCount || 1) - 1
        }));
    };

    const handleDeletePost = async () => {
        if (!window.confirm('Are you sure you want to delete this post?')) return;

        try {
            await postsAPI.delete(id);
            navigate('/');
        } catch (error) {
            console.error('Error deleting post:', error);
        }
    };

    if (loading) {
        return (
            <div className="container">
                <div className="loading">Loading post...</div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="container">
                <div className="error">
                    <p>{error || 'Post not found'}</p>
                    <button onClick={() => navigate('/')} className="home-btn">
                        Go Home
                    </button>
                </div>
            </div>
        );
    }

    const isAuthor = user && user.id === post.authorId;
    const isLiked = user && post.likes && post.likes.includes(user.id);
    const safeTags = Array.isArray(post.tags) ? post.tags : [];

    return (
        <div className="container">
            <article className="post-detail">
                <header className="post-header">
                    <h1 className="post-title">{post.title}</h1>

                    <div className="post-meta">
                        <div className="author-info">
                            <span className="author">By {post.author?.username || 'Unknown Author'}</span>
                            <span className="date">
                                {post.createdAt ? new Date(post.createdAt).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                }) : 'Unknown Date'}
                            </span>
                        </div>

                        <div className="post-actions">
                            <button
                                onClick={handleLike}
                                disabled={likeLoading || !user}
                                className={`like-btn ${isLiked ? 'liked' : ''}`}
                            >
                                {likeLoading ? '...' : `❤ ${post.likesCount || 0}`}
                            </button>

                            {isAuthor && (
                                <>
                                    <button
                                        onClick={() => navigate(`/edit/${post.id}`)}
                                        className="edit-btn"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={handleDeletePost}
                                        className="delete-btn"
                                    >
                                        Delete
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                <div className="post-content">
                    <p>{post.content}</p>
                </div>

                {safeTags.length > 0 && (
                    <div className="post-tags">
                        {safeTags.map(tag => (
                            <span key={tag} className="tag">#{tag}</span>
                        ))}
                    </div>
                )}
            </article>

            <section className="comments-section">
                <h2>Comments ({post.commentCount || 0})</h2>

                {user ? (
                    <form onSubmit={handleAddComment} className="comment-form">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Share your thoughts..."
                            className="comment-textarea"
                            rows="4"
                            required
                        />
                        <button
                            type="submit"
                            disabled={commentLoading || !newComment.trim()}
                            className="submit-comment-btn"
                        >
                            {commentLoading ? 'Posting...' : 'Post Comment'}
                        </button>
                    </form>
                ) : (
                    <p className="login-prompt">
                        Please log in to leave a comment.
                    </p>
                )}

                <div className="comments-list">
                    {comments.length === 0 ? (
                        <p className="no-comments">No comments yet. Be the first to comment!</p>
                    ) : (
                        comments.map(comment => (
                            <Comment
                                key={comment.id}
                                comment={comment}
                                onUpdate={handleCommentUpdate}
                                onDelete={handleCommentDelete}
                            />
                        ))
                    )}
                </div>
            </section>
        </div>
    );
};

export default PostDetail;