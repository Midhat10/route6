import { Link, useMatch } from "react-router-dom";

function CustomLink({
  children,
  to,
  ...props
}: {
  children: React.ReactNode;
  to: string;
}) {
  const match = useMatch(to);
  return (
    <>
      <Link
        to={to}
        style={{ color: match ? "var(--color-active)" : "white" }}
        {...props}
      >
        {children}
      </Link>
    </>
  );
}

export default CustomLink;
