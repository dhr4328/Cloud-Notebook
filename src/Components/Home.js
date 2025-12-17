import React, { useContext } from 'react'
import NoteContext from '../Context/notes/noteContext';
import Notes from './Notes'


const Home = (props ) => {
  const context = useContext(NoteContext);
  const {notes, setNotes} = context
  const {showAlert} = props;

  return (
    <div>
     <Notes showAlert={showAlert} />
    </div>
  )
}

export default Home
