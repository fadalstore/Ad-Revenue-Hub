import { pgTable, text, serial, timestamp, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const downloads = pgTable("downloads", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  platform: varchar("platform", { length: 50 }).notNull(),
  title: text("title"),
  thumbnailUrl: text("thumbnail_url"),
  downloadCount: integer("download_count").default(1),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDownloadSchema = createInsertSchema(downloads).omit({ 
  id: true, 
  createdAt: true,
  downloadCount: true 
});

export type Download = typeof downloads.$inferSelect;
export type InsertDownload = z.infer<typeof insertDownloadSchema>;

export const downloadRequestSchema = z.object({
  url: z.string().url("Please enter a valid URL")
});

export type DownloadRequest = z.infer<typeof downloadRequestSchema>;

export const downloadLinkSchema = z.object({
  quality: z.string(),
  format: z.string(),
  url: z.string(),
  size: z.string().optional()
});

export const downloadResponseSchema = z.object({
  success: z.boolean(),
  title: z.string().optional(),
  thumbnail: z.string().optional(),
  duration: z.string().optional(),
  downloadLinks: z.array(downloadLinkSchema).optional(),
  error: z.string().optional()
});

export type DownloadResponse = z.infer<typeof downloadResponseSchema>;