import { useState, useEffect, useContext } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';
import UserContext from '../context/UserContext';

export default function Login() {
  const { user, login, token, setUser } = useContext(UserContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsActive(email !== '' && password !== '');
  }, [email, password]);

  async function authenticate(e) {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.access) {
        login(data.access); // save token and trigger user fetch in context

        setEmail('');
        setPassword('');
        alert('You are now logged in');
      } else if (data.message === 'Incorrect email or password') {
        alert('Incorrect email or password');
      } else {
        alert(`${email} does not exist`);
      }
    } catch (error) {
      alert('An error occurred. Please try again later.');
      console.error('Login error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Redirect if already logged in
  if (user.id !== null) {
    return <Navigate to="/products" />;
  }

  return (
    <Form onSubmit={authenticate}>
      <h1 className="my-5 text-center">Login</h1>

      <Form.Group>
        <Form.Label>Email address</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Form.Group>

      <Button
        variant={isActive ? 'primary' : 'danger'}
        type="submit"
        disabled={!isActive || isSubmitting}
      >
        {isSubmitting ? 'Logging in...' : 'Login'}
      </Button>
    </Form>
  );
}
