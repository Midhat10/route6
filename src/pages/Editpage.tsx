import { useParams } from "react-router-dom";

function Editpage() {
  const { id } = useParams();

  return <h1>Edit post {id}</h1>;
}

export default Editpage;
