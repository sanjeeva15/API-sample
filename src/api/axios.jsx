import axios from "axios";

const Base_URL =
  import.meta.env.Mode === "development"
    ? "https://jsonplaceholder.typicode.com/posts"
    : "/api";
