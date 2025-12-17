import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = (props) => {

  let nav = useNavigate();
  const [details, setDetails] = useState({
    username: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/api/auth/createuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: details.username,
        email: details.email,
        password: details.password
      })
    })

    const json = await response.json();
    console.log(json)

    if(json.success){
      localStorage.setItem('auth_token', json.token);
      nav('/');
      props.showAlert("Account Created Successfully", "success");
    }else if(json.error){
      props.showAlert(json.error, "danger");
    }
  }

  return (
    <div className='container'>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">Username</label>
          <input type="username" className="form-control" name='username' id="username" onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" className="form-control" name='email' id="email" aria-describedby="emailHelp" onChange={handleChange} />
          <div id="email" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" name='password' id="password" onChange={handleChange} />
        </div>

        <button type="submit" className="btn btn-secondary">Submit</button>
      </form>
    </div>
  )
}

export default Signup
