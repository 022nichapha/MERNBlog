import React from "react";
import { Link } from "react-router-dom";

// รับค่าโดยตรงจากสิ่งที่ spread มาจาก Home.jsx
const Post = ({ title, createdAt, author, summary, cover, _id }) => {
  return (
    <div className="card card-side bg-base-100 shadow-sm border mb-4">
      <figure className="w-48">
        <img
          src={
            cover ||
            "https://www.blognone.com/sites/default/files/topics-images/gone.png"
          }
          alt={title}
          className="w-full h-full object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-2xl font-bold">{title}</h2>
        <p className="text-gray-600">{summary}</p>

        <div className="text-sm text-gray-500 mt-2">
          {/* ใช้ ?. เพื่อป้องกัน Error หากข้อมูล author ยังมาไม่ถึง */}
          <span>โดย {author?.username || "Unknown"}</span> |{" "}
          <span>{createdAt}</span>
        </div>

        <div className="card-actions justify-end">
          {/* ใช้ _id (ตัวเล็ก มีขีดล่าง) ตามมาตรฐาน MongoDB */}
          <Link to={`/post/${_id}`} className="btn btn-primary">
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Post;
