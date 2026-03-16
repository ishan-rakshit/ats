import { integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { organizations } from "./organizations";
import { users } from "./users";

export const jobStatusEnum = pgEnum("job_status", ["draft", "open", "paused", "closed"]);

export const employmentTypeEnum = pgEnum("employment_type", [
	"full_time",
	"part_time",
	"contract",
	"internship",
	"freelance",
]);

export const jobs = pgTable("jobs", {
	id: uuid("id").primaryKey().defaultRandom(),
	organizationId: uuid("organization_id")
		.notNull()
		.references(() => organizations.id, { onDelete: "cascade" }),
	title: text("title").notNull(),
	description: text("description"),
	department: text("department"),
	location: text("location"),
	employmentType: employmentTypeEnum("employment_type"),
	salaryMin: integer("salary_min"),
	salaryMax: integer("salary_max"),
	currency: text("currency").default("USD"),
	status: jobStatusEnum("status").notNull().default("draft"),
	createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
	publishedAt: timestamp("published_at", { withTimezone: true }),
	closesAt: timestamp("closes_at", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});
