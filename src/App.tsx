import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
  RouterProvider,
} from "react-router-dom";
import Layout from "./components/Layout";
import Homepage from "./pages/Homepage";
import Aboutpage from "./pages/Aboutpage";
import Blogpage, { blogLoader } from "./pages/Blogpage";
import Notfoundpage from "./pages/Notfoundpage";
import Singlepage, { singleLoader } from "./pages/Singlepage";
import Editpage from "./pages/Editpage";
import Loginpage from "./pages/Loginpage";
import RequireAuth from "./hoc/RequireAuth";
import { AuthProvider } from "./hoc/AuthProvider";
import Createpage from "./pages/Createpage";
import Errorpage from "./pages/Errorpage";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Homepage />} />
      <Route path="about/" element={<Aboutpage />}>
        <Route path="contacts" element={<p>Our contact</p>} />
        <Route path="team" element={<p>Our team</p>} />
      </Route>
      <Route path="about-us" element={<Navigate to="/about" replace />} />
      <Route
        path="posts"
        element={<Blogpage />}
        loader={blogLoader}
        errorElement={<Errorpage />}
      />
      <Route path="posts/:id" element={<Singlepage />} loader={singleLoader} />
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
    </Route>,
  ),
);

function App() {
  return (
    <>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  );
}

export default App;
