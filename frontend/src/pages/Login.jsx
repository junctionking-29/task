import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
	const { login } = useAuth();
	const navigate = useNavigate();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');

	const onSubmit = async (e) => {
		e.preventDefault();
		setError('');
		try {
			await login(email, password);
			navigate('/');
		} catch (err) {
			setError(err.response?.data?.message || 'Login failed');
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50">
			<form onSubmit={onSubmit} className="bg-white p-8 rounded shadow w-full max-w-sm">
				<h1 className="text-2xl font-semibold mb-6">Login</h1>
				{error && <div className="text-red-600 mb-2 text-sm">{error}</div>}
				<input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" type="email" className="w-full mb-3 border rounded px-3 py-2"/>
				<input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full mb-4 border rounded px-3 py-2"/>
				<button className="w-full bg-blue-600 text-white rounded py-2">Login</button>
				<p className="mt-4 text-sm">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
			</form>
		</div>
	);
}