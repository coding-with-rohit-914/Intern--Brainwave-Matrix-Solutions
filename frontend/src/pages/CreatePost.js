import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsAPI } from '../utils/api';

const CreatePost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        tags: ''
    });
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (id) {
            setIsEditing(true);
            fetchPost();
        }
    }, [id]);

    useEffect(() => {
        if (!user) {
            navigate('/');
        }
    }, [user, navigate]);

    const fetchPost = async () => {
        try {
            const response = await postsAPI.getById(id);
            const post = response.data;

            if (post.author._id !== user.id) {
                navigate('/');
                return;
            }

            setFormData({
                title: post.title,
                content: post.content,
                tags: post.tags.join(', ')
            });
        } catch (error) {
            console.error('Error fetching post:', error);
            navigate('/');
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim() || !formData.content.trim()) {
            alert('Please fill in all required fields');
            return;
        }

        setLoading(true);
        try {
            const postData = {
                title: formData.title.trim(),
                content: formData.content.trim(),
                tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
            };

            if (isEditing) {
                await postsAPI.update(id, postData);
            } else {
                await postsAPI.create(postData);
            }

            navigate(isEditing ? `/post/${id}` : '/');
        } catch (error) {
            console.error('Error saving post:', error);
            alert('Error saving post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return null;
    }

    return (
        <div className="container">
            <div className="create-post-header">
                <h1>{isEditing ? 'Edit Post' : 'Create New Post'}</h1>
                <p>Share your thoughts and ideas with the world</p>
            </div>

            <form onSubmit={handleSubmit} className="post-form">
                <div className="form-group">
                    <label htmlFor="title">Title *</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter a compelling title..."
                        required
                        maxLength="200"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="content">Content *</label>
                    <textarea
                        id="content"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Write your post content here..."
                        rows="15"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="tags">Tags</label>
                    <input
                        type="text"
                        id="tags"
                        name="tags"
                        value={formData.tags}
                        onChange={handleChange}
                        placeholder="Separate tags with commas (e.g., technology, programming, web)"
                    />
                    <small>Optional: Add tags to help readers find your post</small>
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        onClick={() => navigate(isEditing ? `/post/${id}` : '/')}
                        className="cancel-btn"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="submit-btn"
                    >
                        {loading ? 'Publishing...' : (isEditing ? 'Update Post' : 'Publish Post')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreatePost;