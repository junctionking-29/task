import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
	const { register } = useAuth();
	const navigate = useNavigate();
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');

	const onSubmit = async (e) => {
		e.preventDefault();
		setError('');
		try {
			await register(name, email, password);
			navigate('/');
		} catch (err) {
			setError(err.response?.data?.message || 'Registration failed');
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50">
			<form onSubmit={onSubmit} className="bg-white p-8 rounded shadow w-full max-w-sm">
				<h1 className="text-2xl font-semibold mb-6">Register</h1>
				{error && <div className="text-red-600 mb-2 text-sm">{error}</div>}
				<input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="w-full mb-3 border rounded px-3 py-2"/>
				<input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" type="email" className="w-full mb-3 border rounded px-3 py-2"/>
				<input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full mb-4 border rounded px-3 py-2"/>
				<button className="w-full bg-blue-600 text-white rounded py-2">Create account</button>
				<p className="mt-4 text-sm">Have an account? <Link to="/login" className="text-blue-600">Login</Link></p>
			</form>
		</div>
	);
}