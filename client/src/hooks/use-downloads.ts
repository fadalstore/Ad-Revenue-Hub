import { useMutation, useQuery } from "@tanstack/react-query";
import { api, type DownloadResponse } from "@shared/routes";
import type { Download } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// POST /api/downloads/process
export function useProcessDownload() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: { url: string }) => {
      const res = await fetch(api.downloads.process.path, {
        method: api.downloads.process.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      const json = await res.json();
      
      if (!res.ok) {
        throw new Error(json.message || "Failed to process video url");
      }
      
      return json as DownloadResponse;
    },
    onError: (error: Error) => {
      toast({
        title: "Processing Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

// GET /api/downloads/recent
export function useRecentDownloads() {
  return useQuery({
    queryKey: [api.downloads.recent.path],
    queryFn: async () => {
      const res = await fetch(api.downloads.recent.path);
      if (!res.ok) {
        throw new Error("Failed to fetch recent downloads");
      }
      return (await res.json()) as Download[];
    },
    // We can fallback to an empty array if the endpoint is not yet fully implemented
    retry: false,
  });
}
