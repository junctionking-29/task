import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Dashboard() {
	const [summary, setSummary] = useState({ total: 0, upcoming: [] });
	useEffect(() => {
		api.get('/tasks?limit=5&sortBy=dueDate&sortOrder=asc').then(res => {
			setSummary({ total: res.data.total, upcoming: res.data.tasks });
		}).catch(() => {});
	}, []);
	return (
		<div className="p-6">
			<h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="p-4 bg-white rounded shadow">
					<p className="text-sm text-gray-500">Total Tasks</p>
					<p className="text-3xl font-bold">{summary.total}</p>
				</div>
				<div className="md:col-span-2 p-4 bg-white rounded shadow">
					<p className="font-medium mb-2">Upcoming Tasks</p>
					<ul className="space-y-2">
						{summary.upcoming.map(t => (
							<li key={t._id} className="flex justify-between border-b pb-2">
								<span>{t.title}</span>
								<span className="text-sm text-gray-500">{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '-'}</span>
							</li>
						))}
						{summary.upcoming.length === 0 && <li className="text-sm text-gray-500">No upcoming tasks</li>}
					</ul>
				</div>
			</div>
		</div>
	);
}