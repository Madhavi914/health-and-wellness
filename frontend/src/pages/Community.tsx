import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import AppHeader from "@/components/layout/AppHeader";
import { Users, MessageSquare, Plus, Send, Clock } from "lucide-react";

interface Post {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: string;
  likes: number;
  created_at: string;
}

interface Comment {
  id: string;
  content: string;
  user_id: string;
  created_at: string;
}

const categories = ["general", "nutrition", "fitness", "mental-health"];

const Community = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [posts, setPosts] = useState<Post[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("general");

  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const { data } = await api.get<Post[]>("/community/posts");
    if (data && Array.isArray(data)) setPosts(data);
  };

  const createPost = async () => {
    if (!user || !title || !content) return;

    const { error } = await api.post("/community/posts", {
      title,
      content,
      category,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }

    setTitle("");
    setContent("");
    setShowCreate(false);
    loadPosts();
  };

  const loadComments = async (postId: string) => {
    if (expandedPost === postId) {
      setExpandedPost(null);
      return;
    }

    setExpandedPost(postId);

    const { data } = await api.get<Comment[]>(`/community/comments/${postId}`);
    if (data && Array.isArray(data)) {
      setComments((prev) => ({ ...prev, [postId]: data }));
    }
  };

  const addComment = async (postId: string) => {
    if (!user || !commentText) return;

    const { error } = await api.post("/community/comments", {
      post_id: postId,
      content: commentText,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }

    setCommentText("");
    loadComments(postId);
  };

  if (loading) return null;

  return (
    <div className="min-h-screen relative overflow-hidden text-white">

      {/* 🌌 RESTORED LUXURY BACKGROUND */}
      <div className="absolute inset-0 -z-10 luxury-bg"></div>

      <AppHeader />

      <main className="relative z-10 container mx-auto px-4 py-10 max-w-3xl">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight heading-font flex items-center gap-3">
            <Users className="text-yellow-400" />
            Community
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Share ideas, connect, and grow together.
          </p>
        </div>

        {/* BUTTON */}
        <div className="mb-6">
          <Button className="luxury-btn" onClick={() => setShowCreate(!showCreate)}>
            <Plus className="w-4 h-4 mr-1" /> New Post
          </Button>
        </div>

        {/* CREATE */}
        {showCreate && (
          <div className="glass-box mb-6 space-y-3">

            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title..." />
            <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="What's on your mind?" rows={3} />

            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Button
                  key={c}
                  size="sm"
                  variant={category === c ? "default" : "outline"}
                  onClick={() => setCategory(c)}
                  className="category-btn"
                >
                  {c.replace("-", " ")}
                </Button>
              ))}
            </div>

            <Button onClick={createPost} className="luxury-btn w-full">
              Publish Post
            </Button>

          </div>
        )}

        {/* POSTS */}
        <div className="space-y-4">

          {posts.map((post) => (
            <div key={post.id} className="glass-box">

              <div className="flex justify-between mb-2">
                <span className="tag">{post.category}</span>

                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {new Date(post.created_at).toLocaleDateString()}
                </span>
              </div>

              <h3 className="text-xl font-semibold heading-font mb-1">
                {post.title}
              </h3>

              <p className="text-sm text-gray-300 mb-3">
                {post.content}
              </p>

              <button
                onClick={() => loadComments(post.id)}
                className="text-sm text-yellow-300 flex items-center gap-1"
              >
                <MessageSquare className="w-4 h-4" />
                Comments
              </button>

              {expandedPost === post.id && (
                <div className="mt-3 pt-3 border-t border-white/10 space-y-2">

                  {comments[post.id]?.map((c) => (
                    <div key={c.id} className="comment-box">
                      {c.content}
                    </div>
                  ))}

                  <div className="flex gap-2">
                    <Input
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write a comment..."
                    />

                    <Button size="icon" className="luxury-btn" onClick={() => addComment(post.id)}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>

                </div>
              )}

            </div>
          ))}

        </div>

      </main>

      {/* 🌌 BACKGROUND (FIXED + RESTORED) */}
      <style>{`
        .luxury-bg {
          background: linear-gradient(
            120deg,
            #000000,
            #1a001f,
            #2b0033,
            #3b0a45,
            #5c0011,
            #2c0a5a,
            #001f3f,
            #000000
          );
          background-size: 400% 400%;
          animation: luxuryMove 18s ease infinite;
          opacity: 0.9;
        }

        @keyframes luxuryMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .heading-font {
          font-family: "Poppins", "Inter", sans-serif;
        }

        .luxury-btn {
          background: linear-gradient(135deg, #ffcc00, #ff4d4d, #7b2ff7);
          color: white;
          font-weight: 600;
          border-radius: 12px;
          transition: 0.3s;
        }

        .luxury-btn:hover {
          transform: scale(1.05);
          filter: brightness(1.1);
        }

        .glass-box {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          border-radius: 16px;
          padding: 20px;
        }

        .category-btn {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #ddd;
        }

        .tag {
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(255, 204, 0, 0.15);
          color: #ffcc00;
        }

        .comment-box {
          background: rgba(0,0,0,0.35);
          border: 1px solid rgba(255,255,255,0.08);
          padding: 10px;
          border-radius: 10px;
          font-size: 13px;
        }
      `}</style>

    </div>
  );
};

export default Community;