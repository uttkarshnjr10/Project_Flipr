import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { loginAdmin, registerAdmin } from '../api/auth.service';

const AdminLogin = () => {
    const [isLoginMode, setIsLoginMode] = useState(true); // Toggle state
    const navigate = useNavigate();
    
    // React Hook Form setup
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

    // Toggle handler (clears form when switching)
    const toggleMode = () => {
        setIsLoginMode(!isLoginMode);
        reset();
    };

    const onSubmit = async (data) => {
        try {
            if (isLoginMode) {
                // --- LOGIN LOGIC ---
                const response = await loginAdmin(data);
                
                // 1. Save Token (Matches your httpClient interceptor)
                localStorage.setItem('adminToken', response.data.accessToken);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                
                toast.success("Welcome back, Admin!");
                navigate('/admin/dashboard'); // We will build this route later
            } else {
                // --- REGISTER LOGIC ---
                await registerAdmin(data);
                toast.success("Account created! Please login now.");
                setIsLoginMode(true); // Switch back to login view
            }
        } catch (error) {
            const msg = error.response?.data?.message || "Something went wrong";
            toast.error(msg);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                
                {/* Header Section */}
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                        {isLoginMode ? 'Sign in to Dashboard' : 'Create Admin Account'}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        {isLoginMode ? "Manage your projects and clients" : "Setup your secure admin access"}
                    </p>
                </div>

                {/* Card Container */}
                <div className="bg-white py-8 px-4 shadow-xl rounded-lg sm:px-10 border border-gray-100">
                    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                        
                        {/* Email Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <div className="mt-1">
                                <input
                                    type="email"
                                    {...register("email", { 
                                        required: "Email is required",
                                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                                    })}
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
                                />
                                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <div className="mt-1">
                                <input
                                    type="password"
                                    {...register("password", { 
                                        required: "Password is required",
                                        minLength: { value: 6, message: "Must be at least 6 chars" }
                                    })}
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
                                />
                                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                            >
                                {isSubmitting ? 'Processing...' : (isLoginMode ? 'Sign In' : 'Create Account')}
                            </button>
                        </div>
                    </form>

                    {/* Toggle Option */}
                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">
                                    {isLoginMode ? 'New here?' : 'Already have an account?'}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 text-center">
                            <button
                                onClick={toggleMode}
                                className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                            >
                                {isLoginMode ? 'Create an Admin Account' : 'Sign in to existing account'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;