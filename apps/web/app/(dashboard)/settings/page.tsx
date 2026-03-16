import { OrganizationProfile } from "@clerk/nextjs";

export default function SettingsPage() {
	return (
		<div>
			<div>
				<h1 className="text-2xl font-bold text-gray-900">Settings</h1>
				<p className="mt-1 text-sm text-gray-500">
					Manage your organization settings and team members.
				</p>
			</div>
			<div className="mt-8">
				<OrganizationProfile />
			</div>
		</div>
	);
}
