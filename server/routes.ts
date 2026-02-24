import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { type DownloadResponse } from "@shared/schema";

// Helper to determine platform from URL
function detectPlatform(url: string): string {
  const lowercaseUrl = url.toLowerCase();
  if (lowercaseUrl.includes('youtube.com') || lowercaseUrl.includes('youtu.be')) return 'YouTube';
  if (lowercaseUrl.includes('tiktok.com')) return 'TikTok';
  if (lowercaseUrl.includes('instagram.com')) return 'Instagram';
  if (lowercaseUrl.includes('twitter.com') || lowercaseUrl.includes('x.com')) return 'Twitter';
  if (lowercaseUrl.includes('facebook.com') || lowercaseUrl.includes('fb.watch')) return 'Facebook';
  return 'Unknown';
}

// Mock function to simulate a video downloader API since real ones require paid API keys
async function mockProcessVideo(url: string, platform: string): Promise<DownloadResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(result => resolve(result), 1500));
  
  if (platform === 'Unknown') {
    return {
      success: false,
      error: "Unsupported platform. Please enter a valid video URL from supported platforms."
    };
  }

  return {
    success: true,
    title: `Amazing ${platform} Video - Download Now`,
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=300&fit=crop",
    duration: "03:45",
    downloadLinks: [
      { quality: "1080p (HD)", format: "MP4", url: "#dummy-1080p-link", size: "45.2 MB" },
      { quality: "720p", format: "MP4", url: "#dummy-720p-link", size: "22.5 MB" },
      { quality: "Audio Only", format: "MP3", url: "#dummy-audio-link", size: "4.1 MB" }
    ]
  };
}

// Seed the database with some recent downloads for display
async function seedDatabase() {
  try {
    const existing = await storage.getRecentDownloads(1);
    if (existing.length === 0) {
      const sampleDownloads = [
        { url: "https://youtube.com/watch?v=sample1", platform: "YouTube", title: "Learn React in 10 Minutes", thumbnailUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop" },
        { url: "https://tiktok.com/@user/video/123", platform: "TikTok", title: "Funny Cat Video Compilation", thumbnailUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=250&fit=crop" },
        { url: "https://instagram.com/p/sample2", platform: "Instagram", title: "Travel VLOG - Paris", thumbnailUrl: "https://images.unsplash.com/photo-1502602898657-3e907600e129?w=400&h=250&fit=crop" },
        { url: "https://twitter.com/user/status/123", platform: "Twitter", title: "Tech News Update", thumbnailUrl: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=250&fit=crop" }
      ];
      
      for (const d of sampleDownloads) {
        await storage.createDownload(d);
      }
    }
  } catch (err) {
    console.error("Error seeding database:", err);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Run seed function in background
  seedDatabase();

  app.get(api.downloads.recent.path, async (_req, res) => {
    try {
      const recent = await storage.getRecentDownloads(8);
      res.json(recent);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch recent downloads" });
    }
  });

  app.post(api.downloads.process.path, async (req, res) => {
    try {
      const input = api.downloads.process.input.parse(req.body);
      const platform = detectPlatform(input.url);
      
      const result = await mockProcessVideo(input.url, platform);
      
      if (result.success) {
        // Track the download in DB asynchronously
        storage.createDownload({
          url: input.url,
          platform,
          title: result.title || "Unknown Title",
          thumbnailUrl: result.thumbnail
        }).catch(e => console.error("Failed to track download", e));
      }

      res.json(result);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error processing video" });
    }
  });

  return httpServer;
}