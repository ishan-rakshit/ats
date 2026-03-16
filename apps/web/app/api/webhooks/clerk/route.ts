import { headers } from "next/headers";
import { Webhook } from "svix";
import { eq } from "drizzle-orm";
import { organizations, users, orgMembers } from "@ats/db";
import { db } from "@/lib/db";

export async function POST(req: Request) {
	const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

	if (!WEBHOOK_SECRET) {
		throw new Error("Missing CLERK_WEBHOOK_SECRET environment variable");
	}

	const headerPayload = await headers();
	const svixId = headerPayload.get("svix-id");
	const svixTimestamp = headerPayload.get("svix-timestamp");
	const svixSignature = headerPayload.get("svix-signature");

	if (!svixId || !svixTimestamp || !svixSignature) {
		return new Response("Missing svix headers", { status: 400 });
	}

	const payload = await req.json();
	const body = JSON.stringify(payload);

	const wh = new Webhook(WEBHOOK_SECRET);
	let event: { type: string; data: Record<string, unknown> };

	try {
		event = wh.verify(body, {
			"svix-id": svixId,
			"svix-timestamp": svixTimestamp,
			"svix-signature": svixSignature,
		}) as typeof event;
	} catch {
		return new Response("Invalid webhook signature", { status: 400 });
	}

	const { type, data } = event;

	switch (type) {
		case "organization.created":
		case "organization.updated": {
			await db
				.insert(organizations)
				.values({
					clerkOrgId: data.id as string,
					name: data.name as string,
					slug: data.slug as string,
					logoUrl: (data.image_url as string) || null,
				})
				.onConflictDoUpdate({
					target: organizations.clerkOrgId,
					set: {
						name: data.name as string,
						slug: data.slug as string,
						logoUrl: (data.image_url as string) || null,
					},
				});
			break;
		}

		case "user.created":
		case "user.updated": {
			const emailAddresses = data.email_addresses as Array<{ email_address: string }>;
			const primaryEmail = emailAddresses?.[0]?.email_address ?? "";

			await db
				.insert(users)
				.values({
					clerkUserId: data.id as string,
					email: primaryEmail,
					firstName: (data.first_name as string) || null,
					lastName: (data.last_name as string) || null,
					avatarUrl: (data.image_url as string) || null,
				})
				.onConflictDoUpdate({
					target: users.clerkUserId,
					set: {
						email: primaryEmail,
						firstName: (data.first_name as string) || null,
						lastName: (data.last_name as string) || null,
						avatarUrl: (data.image_url as string) || null,
					},
				});
			break;
		}

		case "organizationMembership.created": {
			const membership = data;
			const orgData = membership.organization as { id: string };
			const userData = membership.public_user_data as { user_id: string };
			const role = (membership.role as string) || "viewer";

			const org = await db.query.organizations.findFirst({
				where: eq(organizations.clerkOrgId, orgData.id),
			});
			const user = await db.query.users.findFirst({
				where: eq(users.clerkUserId, userData.user_id),
			});

			if (org && user) {
				const memberRole = role === "org:admin" ? "admin" : "viewer";
				await db
					.insert(orgMembers)
					.values({
						organizationId: org.id,
						userId: user.id,
						role: memberRole,
					})
					.onConflictDoNothing();
			}
			break;
		}

		case "organizationMembership.deleted": {
			const membership = data;
			const orgData = membership.organization as { id: string };
			const userData = membership.public_user_data as { user_id: string };

			const org = await db.query.organizations.findFirst({
				where: eq(organizations.clerkOrgId, orgData.id),
			});
			const user = await db.query.users.findFirst({
				where: eq(users.clerkUserId, userData.user_id),
			});

			if (org && user) {
				await db
					.delete(orgMembers)
					.where(
						eq(orgMembers.organizationId, org.id) &&
							eq(orgMembers.userId, user.id),
					);
			}
			break;
		}
	}

	return new Response("OK", { status: 200 });
}
