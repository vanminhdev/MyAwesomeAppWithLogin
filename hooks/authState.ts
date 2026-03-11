import { useEffect, useState } from 'react';

// Module-level state shared across all hook instances
let _isLoggedIn = false;
const _users: Record<string, string> = {};
const _listeners = new Set<() => void>();

function notify() {
  _listeners.forEach((fn) => fn());
}

export function useAuthState() {
  const [isLoggedIn, setIsLoggedIn] = useState(_isLoggedIn);

  useEffect(() => {
    const update = () => setIsLoggedIn(_isLoggedIn);
    _listeners.add(update);
    return () => {
      _listeners.delete(update);
    };
  }, []);

  const login = (username: string, password: string): boolean => {
    if (_users[username] !== undefined && _users[username] === password) {
      _isLoggedIn = true;
      notify();
      return true;
    }
    return false;
  };

  const logout = () => {
    _isLoggedIn = false;
    notify();
  };

  const register = (username: string, password: string): boolean => {
    if (_users[username] !== undefined) return false;
    _users[username] = password;
    return true;
  };

  return { isLoggedIn, login, logout, register };
}
