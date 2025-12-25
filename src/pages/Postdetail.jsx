import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const Postdetail = () => {
  const { id } = useParams(); // ดึง :id จาก URL
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      const data = {
        id,
        title: `Test Title`,
        createAt: "8 ธันวาคม 2025 11:11 น.",
        author: "Chtipat",
        content: `Test Content.`,
      };
      setPost(data);
      setLoading(false);
    };

    fetchPost();
  }, [id]);

  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (!post) return <p className="text-center mt-20">Post not found</p>;

  return (
    <div className="post-page min-h-screen flex items-center justify-center p-4 pt-20 ">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl w-full ">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        <div className="text-sm text-gray-500 mb-4">
          <time>{post.createAt}</time> by {post.author}
        </div>
        <p className="text-gray-700">{post.content}</p>
        <p className="text-gray-700">{post.content}</p>
      </div>
    </div>
  );
};

export default Postdetail;
