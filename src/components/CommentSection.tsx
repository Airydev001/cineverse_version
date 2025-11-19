import { useState } from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useMovieContext, Comment } from '../context/MovieContext';

interface CommentSectionProps {
  movieId: number;
}

export default function CommentSection({ movieId }: CommentSectionProps) {
  const { comments, addComment } = useMovieContext();
  const [newComment, setNewComment] = useState('');
  const [username, setUsername] = useState('');
  
  const movieComments = comments[movieId] || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && username.trim()) {
      addComment(movieId, username, newComment);
      setNewComment('');
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-white">Comments</h3>
      
      <div className="space-y-4">
        {movieComments.length === 0 ? (
          <p className="text-neutral-500 text-center py-8">
            No comments yet. Be the first to share your thoughts!
          </p>
        ) : (
          movieComments.map((comment, index) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-3"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                <span className="text-white">{getInitials(comment.user)}</span>
              </div>
              <div className="flex-1 bg-neutral-900 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-white">{comment.user}</span>
                  <span className="text-neutral-500">•</span>
                  <span className="text-neutral-500">{comment.timestamp}</span>
                </div>
                <p className="text-neutral-300">{comment.text}</p>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full bg-neutral-900 text-white rounded-lg px-4 py-3 border border-neutral-800 focus:border-emerald-500 focus:outline-none transition-colors"
          required
        />
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 bg-neutral-900 text-white rounded-lg px-4 py-3 border border-neutral-800 focus:border-emerald-500 focus:outline-none transition-colors"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors flex items-center gap-2"
          >
            <Send className="w-5 h-5" />
            <span className="hidden sm:inline">Post</span>
          </button>
        </div>
      </form>
    </div>
  );
}
