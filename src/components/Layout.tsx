import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <header>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/posts">Blog</NavLink>
      </header>

      <main className="container">
        {" "}
        <Outlet />
      </main>
      <footer className="container">2026 C</footer>
    </>
  );
}

export default Layout;
