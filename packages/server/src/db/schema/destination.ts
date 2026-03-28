import { relations } from "drizzle-orm";
import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { nanoid } from "nanoid";
import { z } from "zod";
import { organization } from "./account";
import { backups } from "./backups";

export const destinations = pgTable("destination", {
	destinationId: text("destinationId")
		.notNull()
		.primaryKey()
		.$defaultFn(() => nanoid()),
	name: text("name").notNull(),
	destinationType: text("destinationType").notNull().default("s3"),
	provider: text("provider"),
	accessKey: text("accessKey").notNull(),
	secretAccessKey: text("secretAccessKey").notNull(),
	bucket: text("bucket").notNull(),
	region: text("region").notNull(),
	endpoint: text("endpoint").notNull(),
	host: text("host"),
	port: integer("port"),
	username: text("username"),
	password: text("password"),
	basePath: text("basePath"),
	organizationId: text("organizationId")
		.notNull()
		.references(() => organization.id, { onDelete: "cascade" }),
	createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const destinationsRelations = relations(
	destinations,
	({ many, one }) => ({
		backups: many(backups),
		organization: one(organization, {
			fields: [destinations.organizationId],
			references: [organization.id],
		}),
	}),
);

const createSchema = createInsertSchema(destinations, {
	destinationId: z.string(),
	name: z.string().min(1),
	destinationType: z.string(),
	provider: z.string(),
	accessKey: z.string(),
	bucket: z.string(),
	endpoint: z.string(),
	secretAccessKey: z.string(),
	region: z.string(),
	host: z.string(),
	port: z.number(),
	username: z.string(),
	password: z.string(),
	basePath: z.string(),
});

export const apiCreateDestination = createSchema
	.pick({
		name: true,
	})
	.required()
	.extend({
		destinationType: z.string().default("s3"),
		provider: z.string().default(""),
		accessKey: z.string().default(""),
		secretAccessKey: z.string().default(""),
		bucket: z.string().default(""),
		region: z.string().default(""),
		endpoint: z.string().default(""),
		host: z.string().optional(),
		port: z.number().optional(),
		username: z.string().optional(),
		password: z.string().optional(),
		basePath: z.string().optional(),
		serverId: z.string().optional(),
	});

export const apiFindOneDestination = z.object({
	destinationId: z.string().min(1),
});

export const apiRemoveDestination = createSchema
	.pick({
		destinationId: true,
	})
	.required();

export const apiUpdateDestination = createSchema
	.pick({
		name: true,
		destinationId: true,
	})
	.required()
	.extend({
		destinationType: z.string().default("s3"),
		provider: z.string().default(""),
		accessKey: z.string().default(""),
		secretAccessKey: z.string().default(""),
		bucket: z.string().default(""),
		region: z.string().default(""),
		endpoint: z.string().default(""),
		host: z.string().optional(),
		port: z.number().optional(),
		username: z.string().optional(),
		password: z.string().optional(),
		basePath: z.string().optional(),
		serverId: z.string().optional(),
	});
