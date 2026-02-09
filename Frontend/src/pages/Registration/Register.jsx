import React, {useState} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Register.css'
import axiosClient from '../../utils/axiosClient';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    name: '',
    email: '',
    password: ''
  });

  const updateFieldData = (fieldName, newValue) =>{
    setUserDetails(prevDetails =>({
      ...prevDetails,
      [fieldName]: newValue
    }))
  };

  const submitUserDetails = async() =>{
    try {
      const response = await axiosClient.post('/register-new-user', userDetails);
      console.log("Response: ", response);
      if(response.status === 200){
        alert("Registration successful!");
        setUserDetails({
          name: '',
          email: '',
          password: ''
        });
        navigate("/login");
      }
    } catch (error) {
      console.log("Error: ", error);
    }
    // console.log("User Details: ", userDetails);
    
  }

  return (
    <div className='d-flex' style={{height: '100vh'}}>
     <div className="signup-left-half w-50 d-flex flex-column justify-content-center align-items-center" style={{maxHeight: '100%', overflow: 'hidden'}}>
       <img src="/auth-cover.jpg" alt='Authentication cover' style={{width: '100%'}} />
     </div>
     <div className='signup-right-half w-50 d-flex flex-column justify-content-center align-items-center'>
        <div className='w-75'>
          <h1>Sign Up</h1>
          <Form>
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Control type="text" 
                            placeholder="Enter name" 
                            className='form-field' 
                            value={userDetails.name}
                            onChange={(e)=>{updateFieldData("name", e.target.value)}}
                            />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Control type="email" 
                            placeholder="Enter email" 
                            className='form-field' 
                            value={userDetails.email}
                            onChange={(e)=>{updateFieldData("email", e.target.value)}}
                            />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Control type="password" 
                            placeholder="Password" 
                            className='form-field' 
                            value={userDetails.password}
                            onChange={(e)=>{updateFieldData("password", e.target.value)}}
                            />
            </Form.Group>
            <Button variant="primary" type="button" className='w-100' onClick={submitUserDetails}>
              Signup
            </Button>
          </Form>
          <p className='text-center mt-3'>
            Already have an account? <Link to="/login" style={{textDecoration: 'underline'}}>Signin</Link>
          </p>
        </div>
     </div>
    </div>
  )
}

export default Signup