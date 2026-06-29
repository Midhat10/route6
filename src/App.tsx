import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Homepage from "./pages/Homepage";
import Aboutpage from "./pages/Aboutpage";
import Blogpage from "./pages/Blogpage";
import Notfoundpage from "./pages/Notfoundpage";
import Singlepage from "./pages/Singlepage";
import Createpostpage from "./pages/Createpostpage";
import Editpage from "./pages/Editpage";
import Loginpage from "./pages/Loginpage";
import RequireAuth from "./hoc/RequireAuth";
import AuthProvider from "./hoc/AuthProvider";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Homepage />} />
            <Route path="about" element={<Aboutpage />} />
            <Route path="blog" element={<Blogpage />} />
            <Route path="blog/:id" element={<Singlepage />} />
            <Route path="blog/:id/edit" element={<Editpage />} />
            <Route
              path="blog/new/edit"
              element={<Navigate to={"/*"} replace />}
            />
            <Route
              path="blog/new"
              element={
                <RequireAuth>
                  <Createpostpage />
                </RequireAuth>
              }
            />
            <Route path="login" element={<Loginpage />} />
            <Route path="*" element={<Notfoundpage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
