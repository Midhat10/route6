import { isRouteErrorResponse, useRouteError } from "react-router-dom";

function Errorpage() {
  const error = useRouteError();
  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>{error.status}</h1>
        <h2>{error.data.message || "Something goes wrong!"}</h2>
        <h2>{error.data.reason}</h2>
      </div>
    );
  }

  throw error;
}

export default Errorpage;
