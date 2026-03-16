import { pgEnum, pgTable, timestamp, uuid } from "drizzle-orm/pg-core";
import { candidates } from "./candidates";
import { jobs } from "./jobs";
import { organizations } from "./organizations";

export const applicationStatusEnum = pgEnum("application_status", [
	"applied",
	"screening",
	"interview",
	"offer",
	"hired",
	"rejected",
]);

export const applications = pgTable("applications", {
	id: uuid("id").primaryKey().defaultRandom(),
	organizationId: uuid("organization_id")
		.notNull()
		.references(() => organizations.id, { onDelete: "cascade" }),
	jobId: uuid("job_id")
		.notNull()
		.references(() => jobs.id, { onDelete: "cascade" }),
	candidateId: uuid("candidate_id")
		.notNull()
		.references(() => candidates.id, { onDelete: "cascade" }),
	status: applicationStatusEnum("status").notNull().default("applied"),
	appliedAt: timestamp("applied_at", { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});
