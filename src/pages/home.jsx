import {useState, useEffect} from "react";
import Notes from "../component/notes";

function Home() {
  const [notes, setNotes] = useState(()=>{
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() =>{
    localStorage.setItem("notes",JSON.stringify(notes));
  },[notes]);
  const [note, setNote] = useState("");

   const handleDelete = (id) => {
    const updated = notes.filter((note) => note.id !== id);
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  return (
    <div>
      <h1 style={{
          display: "flex",
          justifyContent: "center",
        }}>Add Notes </h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "5px",
          marginTop: "30px",
        }}
      >
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button
          onClick={() => {
            if(!note.trim()) return;
            setNotes([
              ...notes, 
              {id: Date.now(), text: note}
            ]);
            setNote("");
          }}
        >
          Add Note
        </button>
      </div>
      <Notes notes={notes} setNotes={setNotes} handleDelete={handleDelete}/>
    </div>
  );
}

export default Home;
