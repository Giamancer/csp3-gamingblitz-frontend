import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

export default function Register() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [password, setPassword] = useState('');
  const [verifyPassword, setVerifyPassword] = useState('');

  const navigate = useNavigate();

  function handleRegister(e) {
    e.preventDefault();

    if (password !== verifyPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Passwords do not match!',
      });
      return;
    }

    fetch(`${process.env.REACT_APP_API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        mobileNo,
        password
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.message && data.message === "Email already exists") {
        Swal.fire({
          icon: 'error',
          title: 'Registration Failed',
          text: data.message,
        });
      } else if (data.message) {
        Swal.fire({
          icon: 'success',
          title: 'Registration Successful!',
          text: data.message,
        }).then(() => {
          navigate('/login');
        });

        // Clear inputs
        setFirstName('');
        setLastName('');
        setEmail('');
        setMobileNo('');
        setPassword('');
        setVerifyPassword('');
      }
    })
    .catch(error => {
      console.error('Error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Something went wrong',
        text: 'Please try again later.',
      });
    });
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Form onSubmit={handleRegister} style={{ width: '360px' }}>
        <h2 className="mb-4 text-center">Register</h2>

        <Form.Group className="mb-3" controlId="firstName">
          <Form.Label>First Name</Form.Label>
          <Form.Control 
            type="text" 
            value={firstName} 
            onChange={e => setFirstName(e.target.value)} 
            required 
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="lastName">
          <Form.Label>Last Name</Form.Label>
          <Form.Control 
            type="text" 
            value={lastName} 
            onChange={e => setLastName(e.target.value)} 
            required 
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="mobileNo">
          <Form.Label>Mobile Number</Form.Label>
          <Form.Control 
            type="tel"
            pattern="[0-9]{11}"
            placeholder="Enter 11-digit mobile number"
            value={mobileNo}
            onChange={e => setMobileNo(e.target.value)}
            required 
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="password">
          <Form.Label>Password</Form.Label>
          <Form.Control 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="verifyPassword">
          <Form.Label>Verify Password</Form.Label>
          <Form.Control 
            type="password" 
            value={verifyPassword} 
            onChange={e => setVerifyPassword(e.target.value)} 
            required 
          />
        </Form.Group>

        <div className="d-grid">
          <Button variant="primary" type="submit">Register</Button>
        </div>

        <p className="mt-3 text-center">
          Already have an account? <Link to="/login">Click here to log in</Link>
        </p>
      </Form>
    </div>
  );
}
