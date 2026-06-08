import { Suspense } from "react";
import {
  Await,
  defer,
  Link,
  useAsyncValue,
  useLoaderData,
  useNavigate,
} from "react-router-dom";

const Post = () => {
  const post = useAsyncValue();
  return (
    <>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </>
  );
};

type Comment = {
  email: string;
  name: string;
  body: string;
  id: number;
};

const Comments = () => {
  const comments: Comment[] = useAsyncValue();

  return (
    <div>
      <h2>Comments</h2>
      {comments.map((comment) => (
        <div key={comment.id}>
          <h3>{comment.email}</h3>
          <h4>{comment.name}</h4>
          <p>{comment.body}</p>
        </div>
      ))}
    </div>
  );
};

function Singlepage() {
  const { post, comments, id } = useLoaderData();
  const navigate = useNavigate();

  const goBack = () => navigate("/posts", { state: 123 });

  return (
    <div>
      <button onClick={goBack}>Go back</button>
      <Suspense
        fallback={<h2 style={{ textAlign: "center" }}>Loading of post...</h2>}
      >
        <Await resolve={post}>
          <Post />
          {/* {(resolvePost) => (
            <>
              <h1>{resolvePost.title}</h1>
              <p>{resolvePost.body}</p>
            </>
          )} */}
        </Await>
      </Suspense>

      <Suspense
        fallback={
          <h2 style={{ textAlign: "center" }}>Loading of comments...</h2>
        }
      >
        <Await resolve={comments}>
          <Comments />
        </Await>
      </Suspense>
      <Link to={`/posts/${id}/edit`}>Edit this post</Link>
    </div>
  );
}

async function getPost(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  return res.json();
}

async function getCommentsById(id) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
  );

  return res.json();
}

export const singleLoader = async ({ params }) => {
  const id = params.id;

  return defer({ post: await getPost(id), id, comments: getCommentsById(id) });
};

export default Singlepage;
