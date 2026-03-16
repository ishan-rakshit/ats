import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const orgPlanEnum = pgEnum("org_plan", ["free", "pro", "enterprise"]);

export const organizations = pgTable("organizations", {
	id: uuid("id").primaryKey().defaultRandom(),
	clerkOrgId: text("clerk_org_id").notNull().unique(),
	name: text("name").notNull(),
	slug: text("slug").notNull().unique(),
	plan: orgPlanEnum("plan").notNull().default("free"),
	logoUrl: text("logo_url"),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});
