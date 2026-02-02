import React, { useState } from 'react';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AuthCard from '../../components/ui/AuthCard';
import InputField from '../../components/ui/InputField';
import PrimaryButton from '../../components/ui/PrimaryButton';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const navigate = useNavigate();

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

        if (!email) {
            setError('Email is required');
            return;
        } else if (!validateEmail(email)) {
            setError('Enter a valid email address');
            return;
        }

        setIsProcessing(true);

        // Mock success behavior
        setTimeout(() => {
            setIsProcessing(false);
            setSuccess(true);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
            {/* Logo and Title Section */}
            <div className="text-center mb-8 w-full max-w-md">
                <h1 className="text-3xl font-bold text-primary-orange mb-2">Kincore</h1>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Forgot Password</h2>
                <p className="text-sm text-gray-500">Enter your email to reset your account password</p>
            </div>

            {/* Forgot Password Card */}
            <AuthCard className="w-full max-w-md">
                {success ? (
                    <div className="text-center py-4">
                        <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-6 text-sm font-medium">
                            Password reset link sent (mock)
                        </div>
                        <button
                            onClick={() => navigate('/login')}
                            className="flex items-center justify-center w-full text-primary-orange font-semibold hover:text-primary-orange-hover transition-colors cursor-pointer"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Login
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <InputField
                            label="Email Address"
                            icon={Mail}
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            name="email"
                            error={error}
                        />

                        <div className="space-y-4">
                            <PrimaryButton type="submit" disabled={isProcessing}>
                                {isProcessing ? (
                                    <span className="flex items-center justify-center">
                                        <Loader2 className="h-5 w-5 animate-spin mr-2" />
                                        Processing...
                                    </span>
                                ) : (
                                    'Reset Password'
                                )}
                            </PrimaryButton>

                            <button
                                type="button"
                                onClick={() => navigate('/login')}
                                className="flex items-center justify-center w-full text-gray-500 font-medium hover:text-gray-700 transition-colors cursor-pointer text-sm"
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Back to Login
                            </button>
                        </div>
                    </form>
                )}
            </AuthCard>
        </div>
    );
};

export default ForgotPassword;
