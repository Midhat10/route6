import { useNavigate } from "react-router-dom";

function Createpostpage() {
  const navigate = useNavigate();
  const goBack = () => navigate(-1);
  return (
    <>
      <div>Createpostpage</div>
      <button onClick={goBack}>Go back</button>
    </>
  );
}

export default Createpostpage;
