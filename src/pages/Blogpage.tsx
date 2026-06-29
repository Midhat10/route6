import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

type PostType = {
  body: string;
  id: number;
  title: string;
  userId: string;
};

function Blogpage() {
  const [posts, setPosts] = useState([]);
  console.log(useLocation());
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((json) => setPosts(json));
  }, []);
  return (
    <>
      <Link to={"/blog/new"}>New post</Link>
      <ul>
        {posts.map((value: PostType) => (
          <li key={value.id}>
            <Link to={`/blog/${value.id}`}>{value.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Blogpage;
