import { Link } from "react-router-dom";
import s from "./NotFoundPage.module.css";

const NotFoundPage = () => {
  return (
    <div className={`container ${s.wrap}`}>
      <p className={s.code}>404</p>
      <p className={s.text}>Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/" className={s.button}>
        Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
