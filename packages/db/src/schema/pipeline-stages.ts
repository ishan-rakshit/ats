import { integer, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { jobs } from "./jobs";
import { organizations } from "./organizations";

export const pipelineStages = pgTable("pipeline_stages", {
	id: uuid("id").primaryKey().defaultRandom(),
	organizationId: uuid("organization_id")
		.notNull()
		.references(() => organizations.id, { onDelete: "cascade" }),
	jobId: uuid("job_id")
		.notNull()
		.references(() => jobs.id, { onDelete: "cascade" }),
	name: text("name").notNull(),
	order: integer("order").notNull().default(0),
	color: text("color").default("#6366f1"),
});
