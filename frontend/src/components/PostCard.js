import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (!post) {
        return <div className="post-card">Post not available</div>;
    }

    const safeTags = Array.isArray(post.tags) ? post.tags : [];
    const safeLikes = Array.isArray(post.likes) ? post.likes : [];
    const safeCommentCount = post.commentCount || 0;

    return (
        <article className="post-card">
            <div className="post-header">
                <h2 className="post-title">
                    <Link to={`/post/${post.id}`}>{post.title || 'Untitled Post'}</Link>
                </h2>
                <div className="post-meta">
                    <span className="author">By {post.author?.username || 'Unknown Author'}</span>
                    <span className="date">{post.createdAt ? formatDate(post.createdAt) : 'Unknown Date'}</span>
                </div>
            </div>

            <div className="post-excerpt">
                <p>{post.excerpt || post.content?.substring(0, 150) + '...' || 'No content available'}</p>
            </div>

            <div className="post-footer">
                <div className="post-stats">
                    <span className="likes">{safeLikes.length} likes</span>
                    <span className="comments">{safeCommentCount} comments</span>
                </div>

                {safeTags.length > 0 && (
                    <div className="post-tags">
                        {safeTags.map(tag => (
                            <span key={tag} className="tag">#{tag}</span>
                        ))}
                    </div>
                )}

                <Link to={`/post/${post.id}`} className="read-more">
                    Read More →
                </Link>
            </div>
        </article>
    );
};

export default PostCard;