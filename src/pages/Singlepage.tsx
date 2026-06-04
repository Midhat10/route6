import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

type PostType = {
  body: string;
  id: number;
  title: string;
  userId: number;
};

function Singlepage() {
  const { id } = useParams();
  const [post, setPost] = useState<PostType | null>(null);
  const navigate = useNavigate();

  const goBack = () => navigate("/posts", { state: 123 });

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => setPost(data));
  }, [id]);
  return (
    <div>
      <button onClick={goBack}>Go back</button>
      {post && (
        <>
          <h1>{post.title}</h1>
          <p>{post.body}</p>
          <Link to={`/posts/${id}/edit`}>Edit this post</Link>
        </>
      )}
    </div>
  );
}

export default Singlepage;
