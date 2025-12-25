import React, { useEffect, useState } from "react";
import Post from "../component/Post";
import Swal from "sweetalert2";
import { PostService } from "../services/Post.service";
const Home = () => {
  // 3. รูปแบบที่ถูกต้องของ useState คือ [ค่า, ฟังก์ชันเซตค่า] = useState(ค่าเริ่มต้น)
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchAllPosts = async () => {
      try {
        const response = await PostService.getALLPost();
        if (response.status === 200) {
          setPosts(response.data);
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: error.response?.data?.message || error.message,
        });
      }
    };

    fetchAllPosts();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold mb-6 text-center"></h1>

      {posts.length > 0 ? (
        posts.map((post, index) => <Post key={post._id || index} {...post} />)
      ) : (
        <div className="text-center py-20 text-gray-500">
          <p className="text-xl">No posts </p>
        </div>
      )}
    </div>
  );
};

export default Home;
