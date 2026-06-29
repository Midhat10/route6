import { Outlet } from "react-router-dom";
import CustomLink from "./CustomLink";

// type ActiveType = {
//   isActive: boolean;
// };

function Layout() {
  //   const setActive = ({ isActive }: ActiveType) =>
  //     isActive ? "active-link" : "";
  //   const setActive2 = ({ isActive }: ActiveType) => ({
  //     color: isActive ? "var(--color-active)" : "white",
  //   });
  return (
    <>
      <header>
        <CustomLink to="/">Homepage</CustomLink>
        <CustomLink to="/about">About</CustomLink>
        <CustomLink to="/blog">Blog</CustomLink>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="container">©️ Что-то о нас</footer>
    </>
  );
}

export default Layout;
