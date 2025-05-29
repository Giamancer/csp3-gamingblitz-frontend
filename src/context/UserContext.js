import React, { createContext, useState, useEffect, useCallback } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState({ id: null, isAdmin: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch user details when token changes
  useEffect(() => {
    if (!token) {
      setUser({ id: null, isAdmin: null });
      return;
    }

    async function fetchUserDetails() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/users/details`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch user details');
        }

        const data = await res.json();
        setUser({ id: data._id, isAdmin: data.isAdmin });
      } catch (err) {
        setUser({ id: null, isAdmin: null });
        setToken(null);
        localStorage.removeItem('token');
        setError(err.message || 'Error fetching user details');
      } finally {
        setLoading(false);
      }
    }

    fetchUserDetails();
  }, [token]);

  // Login: save token, set state, fetch user handled by useEffect above
  const login = useCallback((newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  }, []);

  // Logout: clear everything
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser({ id: null, isAdmin: null });
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UserContext;
