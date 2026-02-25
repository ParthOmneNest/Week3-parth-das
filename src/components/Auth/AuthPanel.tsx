import React, { useState } from 'react';
import { useAuthStore } from '../../stores/useAuthStore';

export const AuthPanel: React.FC = () => {
    // Local state for form inputs
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [localError, setLocalError] = useState<string | null>(null);

    // Zustand store selectors
    const { login, logout, user, isLoggedIn, isLoading, error, clearError } = useAuthStore();

    const validateForm = () => {
        if (!email.includes('@')) {
            setLocalError('Please enter a valid email address.');
            return false;
        }
        if (password.length < 4) {
            setLocalError('Password must be at least 4 characters.');
            return false;
        }
        setLocalError(null);
        return true;
    };

    const handleSubmit = async (e: React.ChangeEvent) => {
        e.preventDefault();
        if (validateForm()) {
            await login(email, password);
            // if didn't used await then while stuff is in loading state the next line of code will be executing but with await only if login is authenticated then the next line will work i.e when loading state is false
        }
    };

    if (isLoggedIn && user) {
        return (
            <div style={{ padding: '20px', border: '1px solid #ccc' }}>
                <h2>Welcome, {user.name}!</h2>
                <p>Email: {user.email}</p>
                <button onClick={logout}>Log Out</button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h2>Login</h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input
                    type="email"
                    placeholder="Email (admin@test.com)"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); clearError(); }}
                    disabled={isLoading}
                />
                <input
                    type="password"
                    placeholder="Password (1234)"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); clearError(); }}
                    disabled={isLoading}
                />

                {(localError || error) && (
                    <p style={{ color: 'red', fontSize: '0.8rem' }}>
                        {localError || error}
                    </p>
                )}

                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Authenticating...' : 'Log In'}
                </button>
            </form>
        </div>
    );
};
