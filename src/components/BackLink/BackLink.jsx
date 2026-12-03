import { Link, useLocation } from "react-router-dom";
import s from "./BackLink.module.css";

function BackLink({ fallback = "/" }) {
  const location = useLocation();
  const to = location.state?.from || fallback;

  return (
    <Link to={to} className={s.link}>
      ← Back
    </Link>
  );
}

export default BackLink;
