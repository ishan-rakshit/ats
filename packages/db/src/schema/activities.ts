import { jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { organizations } from "./organizations";
import { users } from "./users";

export const activities = pgTable("activities", {
	id: uuid("id").primaryKey().defaultRandom(),
	organizationId: uuid("organization_id")
		.notNull()
		.references(() => organizations.id, { onDelete: "cascade" }),
	userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
	entityType: text("entity_type").notNull(),
	entityId: uuid("entity_id").notNull(),
	action: text("action").notNull(),
	metadata: jsonb("metadata"),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
