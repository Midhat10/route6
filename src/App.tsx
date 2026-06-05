import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Homepage from "./pages/Homepage";
import Aboutpage from "./pages/Aboutpage";
import Blogpage from "./pages/Blogpage";
import Notfoundpage from "./pages/Notfoundpage";
import Singlepage from "./pages/Singlepage";
import Editpage from "./pages/Editpage";
import Loginpage from "./pages/Loginpage";
import RequireAuth from "./hoc/RequireAuth";
import { AuthProvider } from "./hoc/AuthProvider";
import Createpage from "./pages/Createpage";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Homepage />} />
            <Route path="about/" element={<Aboutpage />}>
              <Route path="contacts" element={<p>Our contact</p>} />
              <Route path="team" element={<p>Our team</p>} />
            </Route>
            <Route path="about-us" element={<Navigate to="/about" replace />} />
            <Route path="posts" element={<Blogpage />} />
            <Route path="posts/:id" element={<Singlepage />} />
            <Route
              path="posts/new"
              element={
                <RequireAuth>
                  <Createpage />
                </RequireAuth>
              }
            />
            <Route path="posts/:id/edit" element={<Editpage />} />
            <Route path="login" element={<Loginpage />} />
            <Route path="*" element={<Notfoundpage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
