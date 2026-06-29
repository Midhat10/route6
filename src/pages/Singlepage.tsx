import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

type PostType = {
  body: string;
  id: number;
  title: string;
  userId: string;
};

function Singlepage() {
  const { id } = useParams();
  const [post, setPost] = useState<PostType | null>();
  const navigate = useNavigate();
  const goBack = () => navigate(-1);
  const goHome = () => navigate("/", { replace: true });

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((post) => post.json())
      .then((json) => setPost(json));
  });
  return (
    <>
      <Link to={`/blog/${id}/edit`}>Edit post</Link>
      <div>
        <h2>{post?.title}</h2>
        <p>{post?.body}</p>
      </div>
      <button onClick={goBack}>Go Back</button>
      <button onClick={goHome}>Go home</button>
    </>
  );
}

export default Singlepage;
