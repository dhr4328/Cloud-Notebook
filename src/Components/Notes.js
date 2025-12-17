import React, { useContext, useEffect, useRef, useState } from 'react'
import NoteContext from '../Context/notes/noteContext';
import NoteItems from './NoteItems';
import AddNote from './AddNote';
import { useNavigate } from 'react-router-dom';


const Notes = () => {
    let nav = useNavigate();
    const context = useContext(NoteContext);
    const { notes, fetchNotes, updateNote } = context
    const [note, setNote] = useState({ id: "", etitle: "", edescription: "", etag: "" })
    useEffect(() => {
        if (localStorage.getItem('auth_token')) {
            fetchNotes();
        } else {
            nav('/login');
        }
        // eslint-disable-next-line
    }, [])

    const ref = useRef(null);
    const refclose = useRef(null);
    const updateN = (currentNote) => {
        ref.current.click();
        setNote({ id: currentNote._id, etitle: currentNote.title, edescription: currentNote.description, etag: currentNote.tag });
    }


    const submitNote = (e) => {
        console.log("Updating the note " + note);
        updateNote(note.id, note.etitle, note.edescription, note.etag)
        refclose.current.click();

    }

    const Onchange = (e) => {
        setNote({ ...note, [e.target.id]: e.target.value })
    }

    return (
        <>

            <AddNote />
            <button type="button" ref={ref} className="btn btn-primary d-none" data-bs-toggle="modal" data-bs-target="#exampleModal">
                Launch demo modal
            </button>

            <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit Note</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="title" className="form-label">Title</label>
                                    <input type="text" className="form-control" name="title" id="etitle" aria-describedby="emailHelp" value={note.etitle} onChange={Onchange} minLength={5} required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="description" className="form-label">Description</label>
                                    <input type="textbox" className="form-control" name='description' id="edescription" value={note.edescription} onChange={Onchange} minLength={5} required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="tag" className="form-label">Tag</label>
                                    <input type="text" className="form-control" name="tag" id="etag" aria-describedby="emailHelp" value={note.etag} onChange={Onchange} />
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" ref={refclose}>Close</button>
                            <button disabled={note.etitle.length < 6 && note.edescription.length < 6} type="button" className="btn btn-primary" onClick={submitNote}>Update Note</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className='row my-3'>
                <h1>Your Notes</h1>
                <div className="container mx-2" style={{"font-size": "18px"}}>
                    

                        {notes.length === 0 && 'no notes to display'}
                    
                </div>
                {
                    Array.isArray(notes) &&
                    notes.map((note) => {
                        return <NoteItems key={note._id} updateNote={updateN} note={note} />
                    })
                }


            </div>

        </>)
}

export default Notes
