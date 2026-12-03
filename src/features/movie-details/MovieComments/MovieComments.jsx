import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  loadAuthorName,
  loadComments,
  saveAuthorName,
  saveComments,
} from "@/services/commentsStorage";
import { formatDate } from "@/utils/format";
import s from "./MovieComments.module.css";

const MAX_NAME = 40;
const MAX_TEXT = 500;

function MovieComments() {
  const { movieId } = useParams();

  const [comments, setComments] = useState(() => loadComments(movieId));
  const [loadedFor, setLoadedFor] = useState(movieId);
  const [author, setAuthor] = useState(loadAuthorName);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  // another movie opened: show its own comments (state reset while rendering)
  if (loadedFor !== movieId) {
    setLoadedFor(movieId);
    setComments(loadComments(movieId));
    setText("");
    setError("");
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = author.trim();
    const message = text.trim();

    if (!name) return setError("Please enter your name.");
    if (!message) return setError("Please write a comment.");

    const comment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      author: name,
      text: message,
      createdAt: new Date().toISOString(),
    };

    const next = [comment, ...comments];
    setComments(next);
    saveComments(movieId, next);
    saveAuthorName(name);
    setText("");
    setError("");
  };

  const handleDelete = (id) => {
    const next = comments.filter((comment) => comment.id !== id);
    setComments(next);
    saveComments(movieId, next);
  };

  return (
    <div className={s.wrap}>
      <form className={s.form} onSubmit={handleSubmit} noValidate>
        <h3 className={s.heading}>Leave a comment</h3>

        <label className={s.label} htmlFor="comment-name">
          Your name
        </label>
        <input
          id="comment-name"
          className={s.input}
          type="text"
          value={author}
          maxLength={MAX_NAME}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="e.g. Anna"
          autoComplete="nickname"
        />

        <label className={s.label} htmlFor="comment-text">
          Comment
        </label>
        <textarea
          id="comment-text"
          className={s.textarea}
          value={text}
          maxLength={MAX_TEXT}
          rows={4}
          onChange={(e) => setText(e.target.value)}
          placeholder="What did you think of this movie?"
        />

        <div className={s.row}>
          <span className={s.counter}>
            {text.length}/{MAX_TEXT}
          </span>
          <button className={s.submit} type="submit">
            Post comment
          </button>
        </div>

        <p className={s.error} role="alert">
          {error}
        </p>
        <p className={s.note}>Comments are stored in this browser only.</p>
      </form>

      <div className={s.listWrap}>
        <h3 className={s.heading}>
          Comments {comments.length > 0 && <span>({comments.length})</span>}
        </h3>

        {comments.length === 0 ? (
          <p className={s.empty}>No comments yet. Be the first to share your thoughts.</p>
        ) : (
          <ul className={s.list}>
            {comments.map(({ id, author: name, text: message, createdAt }) => (
              <li key={id} className={s.comment}>
                <div className={s.avatar} aria-hidden="true">
                  {name.charAt(0).toUpperCase()}
                </div>
                <div className={s.body}>
                  <div className={s.head}>
                    <span className={s.author}>{name}</span>
                    <time className={s.date} dateTime={createdAt}>
                      {formatDate(createdAt)}
                    </time>
                  </div>
                  <p className={s.text}>{message}</p>
                  <button
                    type="button"
                    className={s.delete}
                    onClick={() => handleDelete(id)}
                    aria-label={`Delete comment by ${name}`}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default MovieComments;
