import React, {useContext, useState} from 'react'
import NoteContext from '../Context/notes/noteContext';

const AddNote = () => {
    const context = useContext(NoteContext);
    const {addNote} = context;
    const [note, setNote] = useState({title: "", description: "", tag: ""})

    const submitNote = (e) =>{
       e.preventDefault();
        addNote(note.title, note.description, note.tag)
        setNote({title: "", description: "", tag: ""});
    }

    const Onchange = (e) =>{
        setNote({...note, [e.target.name]: e.target.value})
    }

    return (
        <div>
            <div className="container my-3">
                <h1>Add Note</h1>
                <form>
                    <div className="mb-3">
                        <label htmlFor="title" className="form-label">Title</label>
                        <input value={note.title} type="text" className="form-control" name="title" id="title" aria-describedby="emailHelp" onChange={Onchange} minLength={5} required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="description" className="form-label">Description</label>
                        <input value={note.description} type="textbox" className="form-control" name='description' id="description" onChange={Onchange} minLength={5} required/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="tag" className="form-label">Tag</label>
                        <input value={note.tag} type="text" className="form-control" name="tag" id="tag" aria-describedby="emailHelp" onChange={Onchange} />
                    </div>

                    
                    <button type="submit" disabled={note.title.length < 6 || note.description.length < 6} className="btn btn-secondary" onClick={submitNote}>Add Note</button>
                </form>
            </div>
            
        </div>
    )
}

export default AddNote
