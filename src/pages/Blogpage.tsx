import {
  Await,
  defer,
  json,
  Link,
  useLoaderData,
  useSearchParams,
} from "react-router-dom";
import BlogFilter from "../components/BlogFilter";
import { Suspense } from "react";

function Blogpage() {
  const { posts } = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();
  const postQuery = searchParams.get("post") || "";
  const latest = searchParams.has("latest");

  const startsFrom = latest ? 80 : 1;

  return (
    <div>
      <h1>Our news</h1>
      <BlogFilter
        setSearchParams={setSearchParams}
        postQuery={postQuery}
        latest={latest}
      />
      <Link to="/posts/new">Add new post</Link>
      <Suspense fallback={<h2 style={{ textAlign: "center" }}>Loading...</h2>}>
        <Await resolve={posts}>
          {(resolvedPosts) => (
            <>
              {resolvedPosts
                .filter(
                  (post) =>
                    post.title.includes(postQuery) && post.id >= startsFrom,
                )
                .map((post) => (
                  <Link key={post.id} to={`/posts/${post.id}`}>
                    <li>{post.title}</li>
                  </Link>
                ))}
            </>
          )}
        </Await>
      </Suspense>
      {/* {posts
        .filter(
          (post) => post.title.includes(postQuery) && post.id >= startsFrom,
        )
        .map((post) => (
          <Link key={post.id} to={`/posts/${post.id}`}>
            <li>{post.title}</li>
          </Link>
        ))} */}
    </div>
  );
}

async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  // if (!res.ok) {
  //   throw new Response("", { status: res.status, statusText: "Not found" });
  // }
  return res.json();
}

export const blogLoader = async () => {
  const posts = await getPosts();
  if (!posts.length) {
    throw json({ message: "Not Found", reason: "Wrong url" }, { status: 404 });
  }
  return defer({ posts: getPosts() });
};

export default Blogpage;
