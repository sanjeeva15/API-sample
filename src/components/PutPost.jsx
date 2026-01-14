import React, { useState } from "react";

const PutPost = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const updatePost = (e) => {
    e.preventDefault();
    setLoading(true);

    fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "PUT",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify({
        id: 1,
        title,
        body,
        userId: 1,
      }),
    })
      .then((res) => res.json())
      .then((result) => {
        console.log("craeted post", result);
        setData(result);
        setLoading(false);
      })
      .catch((err) => console.log("err ==>", err));
  };

  return (
    <div>
      <form
        onSubmit={updatePost}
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
          {loading ? "Updateing..." : "update Post"}
        </button>
      </form>
      <div>
        <div className="max-w-md p-4 border rounded-lg shadow bg-white m-6">
          <p className="text-sm text-gray-500">user Id: {data.userId}</p>
          <p className="text-sm text-gray-500">Id: {data.id}</p>
          <h2 className="text-lg font-semibold mt-2">{data.title}</h2>
          <p className="text-gray-700 mt-2 whitespace-pre-line">{data.body}</p>
        </div>
      </div>
    </div>
  );
};

export default PutPost;
