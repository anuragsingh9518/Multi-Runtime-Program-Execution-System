import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiBriefcase } from 'react-icons/fi';

function Register() {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        username: "",
        email: "",
        password: "",
        cpassword: "",
        role: ""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    }

    const PostData = async (e) => {
        e.preventDefault();
        setLoading(true);
        const { username, email, password, cpassword, role } = user;

        try {
            const res = await fetch("http://localhost:5000/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password, cpassword, role })
            });

            const data = await res.json();

            if (res.status === 422 || !data) {
                toast.error("Please Fill All Details Properly.");
            } else if (res.status === 421) {
                toast.error("Email is Already Registered");
            } else if (res.status === 420) {
                toast.error('Passwords do not match');
            } else {
                toast.success('Registration Successful');
                navigate("/login");
            }
        } catch (error) {
            toast.error("Something went wrong.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex items-center justify-center min-h-[80vh] py-10">
            <div className="glass-panel p-8 md:p-12 w-full max-w-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 to-pink-500"></div>

                <h2 className="text-3xl font-bold text-white mb-2 text-center">Create Account</h2>
                <p className="text-gray-400 text-center mb-8">Join the community of developers</p>

                <form className="space-y-5">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-300 ml-1">Username</label>
                        <div className="relative">
                            <input
                                type="text"
                                name="username"
                                className="glass-input w-full pl-10"
                                placeholder="Enter username"
                                value={user.username}
                                onChange={handleChange}
                            />
                            <FiUser className="absolute left-3 top-3 text-gray-400" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-300 ml-1">Email</label>
                        <div className="relative">
                            <input
                                type="email"
                                name="email"
                                className="glass-input w-full pl-10"
                                placeholder="name@example.com"
                                value={user.email}
                                onChange={handleChange}
                            />
                            <FiMail className="absolute left-3 top-3 text-gray-400" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-300 ml-1">Password</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    name="password"
                                    className="glass-input w-full pl-10"
                                    placeholder="Password"
                                    value={user.password}
                                    onChange={handleChange}
                                />
                                <FiLock className="absolute left-3 top-3 text-gray-400" />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-300 ml-1">Confirm</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    name="cpassword"
                                    className="glass-input w-full pl-10"
                                    placeholder="Confirm"
                                    value={user.cpassword}
                                    onChange={handleChange}
                                />
                                <FiLock className="absolute left-3 top-3 text-gray-400" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-300 ml-1">Profession</label>
                        <div className="relative">
                            <input
                                type="text"
                                name="role"
                                className="glass-input w-full pl-10"
                                placeholder="e.g. Web Developer"
                                value={user.role}
                                onChange={handleChange}
                            />
                            <FiBriefcase className="absolute left-3 top-3 text-gray-400" />
                        </div>
                    </div>

                    <button
                        type="submit"
                        onClick={PostData}
                        disabled={loading}
                        className="w-full glass-button bg-purple-600/20 hover:bg-purple-600/40 text-white font-bold py-3 mt-4 disabled:opacity-50 border-purple-500/30 hover:border-purple-500/50"
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-400">
                    Already have an account?{' '}
                    <NavLink to="/login" className="text-purple-400 hover:text-purple-300 font-medium hover:underline">
                        Login Now
                    </NavLink>
                </div>
            </div>
        </div>
    )
}

export default Register
