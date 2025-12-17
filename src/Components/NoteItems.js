import React ,{useContext} from 'react'
import NoteContext from '../Context/notes/noteContext';

const NoteItems = (props) => {
    const context = useContext(NoteContext)
    const {deleteNote} = context;
    const { note , updateNote} = props;
    return (
        <div className="col-md-5">
            <div className="card my-2">
                <div className="card-body">
                    <h5 className="card-title">{note.title}</h5>
                    <p className="card-text">{note.description}</p>
                    <div className="d-flex justify-content-center">
                    <i className="fa-solid fa-trash-can mx-2" onClick={()=>{deleteNote(note._id)}}></i>
                    <i className="fa-solid fa-pen-to-square mx-2" onClick={()=>{updateNote(note)}}></i>

                    </div>
                </div>
            </div>
        </div>

    )
}

export default NoteItems
