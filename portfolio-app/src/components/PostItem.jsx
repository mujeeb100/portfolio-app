import React from "react";

const PostItem = ({ post }) => (
  <div className="pb-8">
    <p className="text-xs font-medium text-gray-500 mb-1">{post.date}</p>
    <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-indigo-600 transition-colors cursor-pointer leading-snug">
      {post.title}
    </h3>
    <p className="text-sm text-gray-600 mb-3">{post.summary}</p>
    <a
      href="#"
      className="text-indigo-600 text-sm font-medium hover:text-indigo-700 transition-colors"
    >
      Read full post
    </a>
  </div>
);

export default PostItem;
