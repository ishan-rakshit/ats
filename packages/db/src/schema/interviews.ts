import { integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { applications } from "./applications";
import { organizations } from "./organizations";
import { users } from "./users";

export const interviewTypeEnum = pgEnum("interview_type", [
	"phone",
	"video",
	"onsite",
	"take_home",
]);

export const interviews = pgTable("interviews", {
	id: uuid("id").primaryKey().defaultRandom(),
	organizationId: uuid("organization_id")
		.notNull()
		.references(() => organizations.id, { onDelete: "cascade" }),
	applicationId: uuid("application_id")
		.notNull()
		.references(() => applications.id, { onDelete: "cascade" }),
	interviewerId: uuid("interviewer_id").references(() => users.id, { onDelete: "set null" }),
	scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
	durationMinutes: integer("duration_minutes").default(60),
	type: interviewTypeEnum("type").notNull().default("video"),
	feedback: text("feedback"),
	rating: integer("rating"),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});
