// import React , {useContext, useEffect} from 'react'
// import noteContext from '../Context/notes/noteContext';


const About = () => {
  const paragraphStyle = {
    fontSize: '18px', // Use camelCase for the property name
    // You can add other styles here
  }
  return (
    <>
      <div className="container">
        <h1>About this project</h1>
        <p style={paragraphStyle}>Cloud Notebook is a web-based note-taking application that allows users to securely create, store, and manage their notes online. It helps users organize their thoughts, study materials, and daily tasks from anywhere with internet access.</p>
        <p style={paragraphStyle}>
          Traditional notebooks and offline note apps are limited to a single device and are prone to data loss. Users need a reliable, secure, and accessible platform to store their notes in the cloud and access them anytime, anywhere.
        </p>
        <p style={paragraphStyle}>
          Cloud Notebook solves this problem by providing a cloud-based solution where notes are stored securely on a server. Users can log in from any device, manage their notes efficiently, and never worry about losing their data.
        </p>
        <h4>Key Features</h4>
        <ul>
          <li>Create, edit, and delete notes</li>
          <li>Secure user authentication</li>
          <li>Cloud-based data storage</li>
          <li>Notes organized with tags</li>
          <li>Fast and responsive user interface</li>
        </ul>
        <h4>Technologies Used</h4>
        <ul>
          <li><b>Frontend:</b> React.js, HTML, CSS, JavaScript</li>
          <li><b>Backend:</b> Node.js & Express</li>
          <li><b>Database:</b> MongoDB</li>
          <li><b>Authentication:</b> JWT</li>
          <li><b>Deployment:</b> Cloud-based hosting</li>
        </ul>


      </div>
      <div className="d-flex justify-content-center">
      <div className="card mb-3 my-3" style={{"max-width": "500px"}}>
        <div className="row g-0">
          
          <div className="col-md-8">
            <div className="card-body">
              <h5 className="card-title">Dhruv Patel</h5>
              <p className="card-text">Cloud NoteBook A reactjs web app project with basic CRUD operations and database integration and use of APIs</p>
              <p className="card-text"><small className="text-body-secondary">12 December 2025</small></p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  )
}

export default About
