const mongoose = require('mongoose');

async function connectToDatabase() {
	const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern_knowledge';
	try {
		mongoose.set('strictQuery', true);
		await mongoose.connect(mongoUri, {
			bufferCommands: false,
		});
		console.log('MongoDB connected');
	} catch (error) {
		console.error('MongoDB connection error:', error.message);
		process.exit(1);
	}
}

module.exports = connectToDatabase;