import { useNavigate, useParams } from "react-router-dom";

function Editpage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const goBack = () => navigate(-1);
  return (
    <>
      <div>Edit page {id}</div>
      <button onClick={goBack}>Go Back</button>
    </>
  );
}

export default Editpage;
