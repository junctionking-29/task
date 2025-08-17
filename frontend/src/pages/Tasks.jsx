import { useEffect, useState } from 'react';
import api from '../services/api';

const priorities = ['High','Medium','Low'];
const statuses = ['To Learn','Learning','Completed','To Revise'];

export default function Tasks() {
	const [tasks, setTasks] = useState([]);
	const [filters, setFilters] = useState({ search: '', subject: '', priority: '', status: '' });

	const load = async () => {
		const params = new URLSearchParams(Object.entries(filters).filter(([,v])=>v));
		const res = await api.get(`/tasks?${params.toString()}`);
		setTasks(res.data.tasks);
	};

	useEffect(()=>{ load().catch(() => {}); }, []);

	const onFilterChange = (k, v) => setFilters(prev => ({ ...prev, [k]: v }));
	const applyFilters = () => load().catch(()=>{});

	return (
		<div className="p-6">
			<h1 className="text-2xl font-semibold mb-4">Tasks</h1>
			<div className="bg-white rounded shadow p-4 mb-4 grid grid-cols-1 md:grid-cols-5 gap-3">
				<input value={filters.search} onChange={e=>onFilterChange('search', e.target.value)} placeholder="Search" className="border rounded px-3 py-2"/>
				<input value={filters.subject} onChange={e=>onFilterChange('subject', e.target.value)} placeholder="Subject" className="border rounded px-3 py-2"/>
				<select value={filters.priority} onChange={e=>onFilterChange('priority', e.target.value)} className="border rounded px-3 py-2">
					<option value="">Priority</option>
					{priorities.map(p=> <option key={p} value={p}>{p}</option>)}
				</select>
				<select value={filters.status} onChange={e=>onFilterChange('status', e.target.value)} className="border rounded px-3 py-2">
					<option value="">Status</option>
					{statuses.map(s=> <option key={s} value={s}>{s}</option>)}
				</select>
				<button onClick={applyFilters} className="bg-blue-600 text-white rounded px-3 py-2">Apply</button>
			</div>
			<div className="bg-white rounded shadow divide-y">
				{tasks.map(t => (
					<div key={t._id} className="p-4 flex items-center justify-between">
						<div>
							<div className="font-medium">{t.title}</div>
							<div className="text-sm text-gray-500">{t.subject} · {t.priority} · {t.status}</div>
						</div>
						<div className="text-sm text-gray-500">{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '-'}</div>
					</div>
				))}
				{tasks.length === 0 && <div className="p-4 text-sm text-gray-500">No tasks</div>}
			</div>
		</div>
	);
}