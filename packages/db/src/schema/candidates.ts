import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { organizations } from "./organizations";

export const candidateSourceEnum = pgEnum("candidate_source", [
	"direct",
	"referral",
	"linkedin",
	"job_board",
	"agency",
	"careers_page",
	"other",
]);

export const candidates = pgTable("candidates", {
	id: uuid("id").primaryKey().defaultRandom(),
	organizationId: uuid("organization_id")
		.notNull()
		.references(() => organizations.id, { onDelete: "cascade" }),
	email: text("email").notNull(),
	firstName: text("first_name").notNull(),
	lastName: text("last_name").notNull(),
	phone: text("phone"),
	resumeUrl: text("resume_url"),
	linkedinUrl: text("linkedin_url"),
	source: candidateSourceEnum("source").default("direct"),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});
