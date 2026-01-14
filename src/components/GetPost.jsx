import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./TryDemo.css";

const GetPost = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const deletePost = (id) => {
    setLoadingId(id);

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          setData((prev) => prev.filter((item) => item.id !== id));
        }
        setLoadingId(null);
      })
      .catch((err) => {
        console.log("Error:", err);
        setLoadingId(null);
      });
  };

  if (loading) {
    return <p>Loading posts...</p>;
  }

  return (
    <div>
      <ul className="mb-4 flex gap-4">
        <li>
          <Link to="/create">Create Post</Link>
        </li>
        <li>
          <Link to="/update-post">Update Post</Link>
        </li>
        <li>
          <Link to="/step">steper</Link>
        </li>
      </ul>

      <div className="grid grid-cols-2 md:grid-cols-3">
        {data.map((item) => (
          <div
            key={item.id}
            className="max-w-md p-4 border rounded-lg shadow bg-white m-6"
          >
            <p className="text-sm text-gray-500">User ID: {item.userId}</p>
            <p className="text-sm text-gray-500">Post ID: {item.id}</p>

            <h2 className="text-lg font-semibold mt-2">{item.title}</h2>

            <p className="text-gray-700 mt-2 whitespace-pre-line">
              {item.body}
            </p>

            <button
              onClick={() => deletePost(item.id)}
              disabled={loadingId === item.id}
              className="mt-3 px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
            >
              {loadingId === item.id ? (
                <div className="spinner"></div>
              ) : (
                "Delete"
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetPost;
