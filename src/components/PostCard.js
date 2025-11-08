import React, { useState } from 'react';
import { likePost, commentPost, deletePost } from '../utils/api';

const PostCard = ({ post, currentUserId, onDelete, onUpdate }) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [likes, setLikes] = useState(post.likes || []);
  const [comments, setComments] = useState(post.comments || []);

  const isLiked = likes.includes(currentUserId);
  const isOwner = post.user === currentUserId;

  const handleLike = async () => {
    try {
      const { data } = await likePost(post._id);
      setLikes(data);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const { data } = await commentPost(post._id, { text: commentText });
      setComments(data);
      setCommentText('');
    } catch (error) {
      console.error('Error commenting:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(post._id);
        onDelete(post._id);
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const formatDate = (date) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(date).toLocaleDateString('en-US', options);
  };

  return (
    <div className="bg-white rounded-lg shadow-md mb-4 overflow-hidden">
      {/* Post Header */}
      <div className="p-4 flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <img
            src={post.userProfile || 'https://via.placeholder.com/48'}
            alt={post.userName}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{post.userName}</h3>
            <p className="text-xs text-gray-500">{formatDate(post.createdAt)}</p>
          </div>
        </div>
        {isOwner && (
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Delete
          </button>
        )}
      </div>

      {/* Post Content */}
      <div className="px-4 pb-4">
        <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
        {post.image && (
          <img
            src={post.image}
            alt="Post"
            className="mt-4 rounded-lg w-full object-cover"
          />
        )}
      </div>

      {/* Like & Comment Count */}
      <div className="px-4 py-2 border-t border-gray-200 flex justify-between text-sm text-gray-600">
        <span>{likes.length} {likes.length === 1 ? 'Like' : 'Likes'}</span>
        <span>{comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}</span>
      </div>

      {/* Action Buttons */}
      <div className="border-t border-gray-200 flex">
        <button
          onClick={handleLike}
          className={`flex-1 py-3 text-center font-medium transition duration-200 ${
            isLiked ? 'text-blue-600' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          👍 {isLiked ? 'Liked' : 'Like'}
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex-1 py-3 text-center font-medium text-gray-600 hover:bg-gray-50 transition duration-200"
        >
          💬 Comment
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          {/* Add Comment */}
          <form onSubmit={handleComment} className="mb-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition duration-200"
              >
                Post
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {comments.map((comment, index) => (
              <div key={index} className="flex space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-semibold text-gray-600">
                    {comment.userName?.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div className="flex-1 bg-white rounded-lg p-3">
                  <p className="text-sm font-semibold text-gray-800">{comment.userName}</p>
                  <p className="text-sm text-gray-600 mt-1">{comment.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatDate(comment.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;