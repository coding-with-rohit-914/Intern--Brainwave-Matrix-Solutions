import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { commentsAPI } from '../utils/api';

const Comment = ({ comment, onUpdate, onDelete }) => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(comment?.content || '');
    const [loading, setLoading] = useState(false);

    const formatDate = (dateString) => {
        if (!dateString) return 'Unknown Date';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleEdit = async () => {
        if (!editContent.trim() || !comment) return;

        setLoading(true);
        try {
            const response = await commentsAPI.update(comment.id, editContent);
            onUpdate(response.data.comment);
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating comment:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!comment || !window.confirm('Are you sure you want to delete this comment?')) return;

        setLoading(true);
        try {
            await commentsAPI.delete(comment.id);
            onDelete(comment.id);
        } catch (error) {
            console.error('Error deleting comment:', error);
        } finally {
            setLoading(false);
        }
    };

    if (!comment) {
        return <div className="comment">Comment not available</div>;
    }

    const isAuthor = user && user.id === comment.authorId;

    return (
        <div className="comment">
            <div className="comment-header">
                <span className="comment-author">{comment.author?.username || 'Unknown User'}</span>
                <span className="comment-date">{formatDate(comment.createdAt)}</span>
            </div>

            {isEditing ? (
                <div className="comment-edit">
                    <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="edit-textarea"
                        rows="3"
                    />
                    <div className="comment-actions">
                        <button
                            onClick={handleEdit}
                            disabled={loading || !editContent.trim()}
                            className="save-btn"
                        >
                            {loading ? 'Saving...' : 'Save'}
                        </button>
                        <button
                            onClick={() => {
                                setIsEditing(false);
                                setEditContent(comment.content);
                            }}
                            className="cancel-btn"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="comment-content">
                        <p>{comment.content}</p>
                    </div>

                    {isAuthor && (
                        <div className="comment-actions">
                            <button
                                onClick={() => setIsEditing(true)}
                                className="edit-btn"
                            >
                                Edit
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={loading}
                                className="delete-btn"
                            >
                                {loading ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Comment;