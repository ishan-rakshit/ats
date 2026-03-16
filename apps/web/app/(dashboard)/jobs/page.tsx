export default function JobsPage() {
	return (
		<div>
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Jobs</h1>
					<p className="mt-1 text-sm text-gray-500">
						Manage your open positions and job listings.
					</p>
				</div>
				<button
					type="button"
					className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
				>
					Create Job
				</button>
			</div>
			<div className="mt-8 rounded-lg border border-gray-200 bg-white p-12 text-center">
				<p className="text-gray-500">No jobs yet. Create your first job posting to get started.</p>
			</div>
		</div>
	);
}
