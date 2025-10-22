import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsAPI } from '../utils/api';
import PostCard from '../components/PostCard';

const Profile = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [userPosts, setUserPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/');
            return;
        }
        fetchUserPosts();
    }, [user, navigate]);

    const fetchUserPosts = async () => {
        try {
            const response = await postsAPI.getAll(1, 50);
            const allPosts = response.data.posts;
            const filteredPosts = allPosts.filter(post => post.author._id === user.id);
            setUserPosts(filteredPosts);
        } catch (error) {
            console.error('Error fetching user posts:', error);
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return null;
    }

    return (
        <div className="container">
            <div className="profile-header">
                <h1>Your Profile</h1>
                <div className="user-info">
                    <h2>{user.username}</h2>
                    <p>{user.email}</p>
                </div>
            </div>

            <div className="profile-actions">
                <button
                    onClick={() => navigate('/create')}
                    className="create-post-btn"
                >
                    Write New Post
                </button>
            </div>

            <section className="user-posts">
                <h2>Your Posts ({userPosts.length})</h2>

                {loading ? (
                    <div className="loading">Loading your posts...</div>
                ) : userPosts.length === 0 ? (
                    <div className="no-posts">
                        <p>You haven't written any posts yet.</p>
                        <button
                            onClick={() => navigate('/create')}
                            className="create-first-post-btn"
                        >
                            Write Your First Post
                        </button>
                    </div>
                ) : (
                    <div className="posts-grid">
                        {userPosts.map(post => (
                            <PostCard key={post._id} post={post} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Profile;