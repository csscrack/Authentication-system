import React, {useState} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Login.css'
import axiosClient from '../../utils/axiosClient';
import { Link } from 'react-router-dom';

const Login = () => {
    const [userDetails, setUserDetails] = useState({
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
        const response = await axiosClient.post('/user-login', userDetails);
        if(response.status === 200){
            setUserDetails({
                email: '',
                password: ''
            });
            alert("Login successful!");
        }
        } catch (error) {
        alert("Login failed. Please check your credentials and try again.");
        }
        // console.log("User Details: ", userDetails); 
    };

  return (
    <div className='d-flex' style={{height: '100vh'}}>
     <div className="signup-left-half w-50 d-flex flex-column justify-content-center align-items-center" style={{maxHeight: '100%', overflow: 'hidden'}}>
       <img src="/auth-cover.jpg" alt='Authentication cover' style={{width: '100%'}} />
     </div>
     <div className='signup-right-half w-50 d-flex flex-column justify-content-center align-items-center'>
        <div className='w-75'>
          <h1>Signin</h1>
          <Form>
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
              Signin
            </Button>
          </Form>
          <p className='text-center mt-3'>
            Don't have an account? <Link to="/signup" style={{textDecoration: 'underline'}}>Signup</Link>
          </p>
        </div>
     </div>
    </div>
  )
}

export default Login