import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "ATS — Applicant Tracking System",
	description: "Modern applicant tracking system for growing teams",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<ClerkProvider>
			<html lang="en">
				<body className="min-h-screen bg-gray-50 antialiased">{children}</body>
			</html>
		</ClerkProvider>
	);
}
