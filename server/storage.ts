import { downloads, type Download, type InsertDownload } from "@shared/schema";
import { db } from "./db";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  getRecentDownloads(limit?: number): Promise<Download[]>;
  createDownload(download: InsertDownload): Promise<Download>;
  incrementDownloadCount(url: string, platform: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getRecentDownloads(limit: number = 10): Promise<Download[]> {
    return await db.select()
      .from(downloads)
      .orderBy(desc(downloads.createdAt))
      .limit(limit);
  }

  async createDownload(download: InsertDownload): Promise<Download> {
    const [result] = await db.insert(downloads).values(download).returning();
    return result;
  }

  async incrementDownloadCount(url: string, platform: string): Promise<void> {
    const existing = await db.select().from(downloads).where(eq(downloads.url, url)).limit(1);
    if (existing.length > 0) {
      await db.update(downloads)
        .set({ downloadCount: existing[0].downloadCount! + 1 })
        .where(eq(downloads.id, existing[0].id));
    }
  }
}

export const storage = new DatabaseStorage();