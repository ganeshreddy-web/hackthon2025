import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { signIn, signOut, signUp } from '../api/auth';

const useAuth = () => {
    const { setUser } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSignIn = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const user = await signIn(email, password);
            setUser(user);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSignUp = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const user = await signUp(email, password);
            setUser(user);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSignOut = async () => {
        setLoading(true);
        setError(null);
        try {
            await signOut();
            setUser(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        handleSignIn,
        handleSignUp,
        handleSignOut,
    };
};

export default useAuth;