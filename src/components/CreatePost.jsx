import React, { useState } from "react";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const createPost = (e) => {
    e.preventDefault();
    setLoading(true);

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        body,
        userId: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("craeted post", data);
        setTitle("");
        setBody("");
        setLoading(false);
      })
      .catch((err) => {
        console.log("err ==>", err);
        setLoading(false);
      });
  };

  return (
    <form
      onSubmit={createPost}
      className="max-w-md mx-auto p-4 border rounded shadow"
    >
      <h2 className="text-xl font-bold mb-4">Create Post</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border rounded mb-3"
        required
      />

      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="w-full p-2 border rounded mb-3"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
      >
        {loading ? "Posting..." : "Create Post"}
      </button>
    </form>
  );
};

export default CreatePost;
