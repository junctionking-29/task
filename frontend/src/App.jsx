import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Login from './pages/Login';
import Register from './pages/Register';

function Layout({ children }) {
	const { user, logout } = useAuth();
	return (
		<div className="min-h-screen bg-gray-100">
			<header className="bg-white border-b">
				<div className="container mx-auto px-4 py-3 flex justify-between items-center">
					<Link to="/" className="font-semibold">PKM</Link>
					<nav className="space-x-4">
						<Link to="/">Dashboard</Link>
						<Link to="/tasks">Tasks</Link>
						{user && <button onClick={logout} className="ml-4 text-sm bg-gray-200 rounded px-2 py-1">Logout</button>}
					</nav>
				</div>
			</header>
			<main className="container mx-auto px-4 py-6">{children}</main>
		</div>
	);
}

export default function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<Routes>
					<Route path="/login" element={<Login/>} />
					<Route path="/register" element={<Register/>} />
					<Route path="/" element={<ProtectedRoute><Layout><Dashboard/></Layout></ProtectedRoute>} />
					<Route path="/tasks" element={<ProtectedRoute><Layout><Tasks/></Layout></ProtectedRoute>} />
				</Routes>
			</BrowserRouter>
		</AuthProvider>
	);
}
