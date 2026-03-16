import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { organizations } from "@ats/db";
import { db } from "./db";

export async function getOrganization() {
	const { orgId } = await auth();

	if (!orgId) {
		throw new Error("No organization selected. Please select or create an organization.");
	}

	const org = await db.query.organizations.findFirst({
		where: eq(organizations.clerkOrgId, orgId),
	});

	if (!org) {
		throw new Error("Organization not found in database.");
	}

	return org;
}

export async function getOrganizationId() {
	const org = await getOrganization();
	return org.id;
}
