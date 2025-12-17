import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = (props) => {

  const [credentials, setCredentials] = useState({email : "", password: ""});
  let nav = useNavigate();

  const Onchange = (e) =>{
    setCredentials({...credentials, [e.target.name] : e.target.value});
    // setCredentials({email : "", password: ""})
  }

  const handelClick = async (e) =>{
    e.preventDefault();
    const responce = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type":"application/json",
      },
      body: JSON.stringify({email: credentials.email,password: credentials.password})
    })

    const json = await responce.json();
    console.log(json);
    if(json.success){
      localStorage.setItem('auth_token', json.token);
      nav("/");
      props.showAlert("Logged in Successfully", "success");
    }else{
      props.showAlert("Invalid credentials. Login failed", "danger");
      
    }
  }


  return (
    <div className="container-sm">
      <form onClick={handelClick}>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input name="email" value={credentials.email} type="email" className="form-control" id="email" aria-describedby="emailHelp" onChange={Onchange}/>
            <div id="email" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input name="password" value={credentials.password} type="password" className="form-control" id="password" onChange={Onchange}/>
        </div>
        
        <button type="submit" className="btn btn-secondary">Submit</button>
      </form>
    </div>
  )
}

export default Login
