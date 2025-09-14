import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [textArea, setTextArea] = useState({
    title: "",
    content: "",
  });

  const [notes, setNotes] = useState([]);

  const handleContent = (e) => {
    const { name, value } = e.target;
    setTextArea((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!textArea.title || !textArea.content) return;
    setNotes((prev) => [...prev, textArea]);
    setTextArea({
      title: "",
      content: "",
    });
  };

  const handleDelete = (id) => {
    setNotes((prev) =>
      prev.filter((item, index) => {
        return index !== id;
      })
    );
  };

  return (
    <div>
      <Header />
      <CreateArea
        title={textArea.title}
        content={textArea.content}
        setTextArea={handleContent}
        handleSubmit={handleSubmit}
      />

      {notes.map(({ title, content }, index) => {
        return (
          <Note
            id={index}
            key={index}
            title={title}
            content={content}
            handleDelete={handleDelete}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
