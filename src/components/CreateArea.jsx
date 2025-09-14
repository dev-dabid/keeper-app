import React from "react";

function CreateArea({ title, content, setTextArea, handleSubmit }) {
  return (
    <div>
      <form>
        <input
          value={title}
          onChange={setTextArea}
          name="title"
          placeholder="Title"
        />
        <textarea
          value={content}
          onChange={setTextArea}
          name="content"
          placeholder="Take a note..."
          rows="3"
        />
        <button onClick={handleSubmit}>Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
