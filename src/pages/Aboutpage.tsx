import { Route, Routes, Link, Outlet } from "react-router-dom";

function Aboutpage() {
  return (
    <>
      <h1>About us</h1>
      <p>This is a demo website about React-router-dom library</p>
      <ul>
        <li>
          <Link to="contacts">Contacts</Link>
        </li>
        <li>
          <Link to="team">Our Team</Link>
        </li>
      </ul>
      {/* <Routes>
        <Route path="contacts" element={<p>Our contact</p>} />
        <Route path="team" element={<p>Our team</p>} />
      </Routes> */}
      <Outlet />
    </>
  );
}

export default Aboutpage;
