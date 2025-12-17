import { useState } from "react";
import NoteContext from "./noteContext";
// import { useState } from "react";

const NoteState = (props) => {
  const host = "http://localhost:5000"
  const initialNotes = [];

  const [notes, setNotes] = useState(initialNotes);

  //fetch all notes
  const fetchNotes = async () => {
    const response = await fetch(`${host}/api/notes/fetchnotes`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "auth-token":localStorage.getItem('auth_token'),
      },
      
    });
    const j = await response.json();
    setNotes(j);
  }


  //Add a note
  const addNote = async (title, description, tag) => {

    const response = await fetch(`${host}/api/notes/addnote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token":localStorage.getItem('auth_token'),
      },
      body: JSON.stringify({title, description, tag}),
    });

    const json = await response.json();
    setNotes(notes.concat(json));


    
  }

  //delete a note
  const deleteNote =  async (id) => {
    const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "auth-token":localStorage.getItem('auth_token'),
      },
      
    });
    const j = await response.json();
    const newNote = notes.filter((note) => { return note._id !== id })
    setNotes(newNote)
  }

  //update a note
  const updateNote = async (id, title, description, tag) => {

    const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "auth-token":localStorage.getItem('auth_token'),
      },
      body: JSON.stringify({title, description, tag}),
    });
    const json = await response.json();

    let newNotes = JSON.parse(JSON.stringify(notes))

    for (let i = 0; i < newNotes.length; i++) {
      const element = newNotes[i];
      if (element._id === id) {
        newNotes[i] = { ...newNotes[i], title, description, tag };
        break;
      }
    }
    setNotes(newNotes);
  }


  return (
    <NoteContext.Provider value={{ notes, addNote, deleteNote, updateNote, fetchNotes }} >
      {props.children}
    </NoteContext.Provider>
  )
}

export default NoteState;