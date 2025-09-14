import React from "react";

function Note({ title, content, handleDelete, id }) {
  return (
    <div className="note">
      <h1>{title}</h1>
      <p>{content}</p>
      <button onClick={() => handleDelete(id)}>DELETE</button>
    </div>
  );
}

export default Note;
