import React, { useState } from 'react';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthCard from '../../components/ui/AuthCard';
import InputField from '../../components/ui/InputField';
import PrimaryButton from '../../components/ui/PrimaryButton';
import RememberForgotRow from '../../components/auth/RememberForgotRow';

const Login = () => {
    const [email, setEmail] = useState('admin@kincore.com');
    const [password, setPassword] = useState('123456');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // Secondary backup redirect
    React.useEffect(() => {
        if (isAuthenticated) {
            navigate('/', { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setFieldErrors({});

        const errors = {};
        if (!email && !password) {
            setError('Please enter your email and password');
            return;
        }
        if (!email) {
            errors.email = 'Email is required';
        } else if (!validateEmail(email)) {
            errors.email = 'Enter a valid email address';
        }
        if (!password) {
            errors.password = 'Password is required';
        }

        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        setIsLoggingIn(true);
        console.log('Submitting login for:', email);

        // Strict validation logic according to rules
        if (email === 'admin@kincore.com' && password === '123456') {
            const result = login(email, password);
            if (result.success) {
                console.log('Login successful, redirecting to dashboard...');
                navigate('/', { replace: true });
            } else {
                setError(result.message);
                setIsLoggingIn(false);
            }
        } else if (email === 'admin@kincore.com' && password !== '123456') {
            setError('Incorrect password');
            setIsLoggingIn(false);
        } else if (email !== 'admin@kincore.com' && password === '123456') {
            setError('Email not found');
            setIsLoggingIn(false);
        } else {
            setError('Invalid credentials');
            setIsLoggingIn(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
            {/* Logo and Title Section */}
            <div className="text-center mb-8 w-full max-w-md">
                <h1 className="text-3xl font-bold text-primary-orange mb-2">Kincore</h1>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Admin Portal</h2>
                <p className="text-sm text-gray-500">Secure access for enterprise management</p>
            </div>

            {/* Login Card */}
            <AuthCard className="w-full max-w-md">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <InputField
                        label="Email Address"
                        icon={Mail}
                        type="email"
                        placeholder="admin@kincore.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        name="email"
                        error={fieldErrors.email}
                    />

                    <InputField
                        label="Password"
                        icon={Lock}
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        name="password"
                        error={fieldErrors.password}
                    />

                    <RememberForgotRow
                        rememberMe={rememberMe}
                        setRememberMe={setRememberMe}
                        onForgotClick={() => navigate('/auth/forgot-password')}
                    />

                    <div className="space-y-4">
                        {error && (
                            <div className="text-red-600 text-sm font-medium text-center">
                                {error}
                            </div>
                        )}

                        <PrimaryButton type="submit" disabled={isLoggingIn}>
                            {isLoggingIn ? (
                                <span className="flex items-center justify-center">
                                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                                    Processing...
                                </span>
                            ) : (
                                'Get Started'
                            )}
                        </PrimaryButton>
                    </div>
                </form>
            </AuthCard>
        </div>
    );
};

export default Login;
