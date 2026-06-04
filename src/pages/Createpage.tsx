import { useNavigate } from "react-router-dom";
import { useAuth } from "../hook/useAuth";

function Createpage() {
  const { signout } = useAuth();
  const navigate = useNavigate();
  return (
    <>
      <h1>Create a post</h1>
      <button onClick={() => signout(() => navigate("/", { replace: true }))}>
        Log Out
      </button>
    </>
  );
}

export default Createpage;
