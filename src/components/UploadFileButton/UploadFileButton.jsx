import './UploadFileButton.css';

export default function UploadFileButton({ onChange }) {
	return (
		<label className="upload-button">
			Upload traffic file
			<input
				type="file"
				accept=".csv,.xlsx,.xls"
				onChange={onChange}
				hidden
			/>
		</label>
	);
}
