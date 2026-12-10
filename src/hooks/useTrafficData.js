import { useState } from 'react';
import { parseFile } from '../utils/parseFile';

export function useTrafficData() {
	const [data, setData] = useState([]);
	const [fileName, setFileName] = useState('');
	const [error, setError] = useState('');

	async function handleFileUpload(event) {
		const file = event.target.files[0];

		if (!file) return;

		try {
			const result = await parseFile(file);

			setData(result.data);
			setFileName(file.name);
			setError('');
		} catch (err) {
			setError('Unable to read file: ' + err.message);
		}

		event.target.value = '';
	}

	return {
		data,
		fileName,
		error,
		handleFileUpload,
	};
}
