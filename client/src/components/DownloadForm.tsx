import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Search, ArrowRight, Loader2, Link as LinkIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  url: z.string().url("Please enter a valid URL (e.g., https://youtube.com/...)"),
});

type FormValues = z.infer<typeof formSchema>;

interface DownloadFormProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

export function DownloadForm({ onSubmit, isLoading }: DownloadFormProps) {
  const [isFocused, setIsFocused] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { url: "" },
  });

  const handleSubmit = (data: FormValues) => {
    onSubmit(data.url);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="w-full max-w-3xl mx-auto"
    >
      <form onSubmit={form.handleSubmit(handleSubmit)} className="relative group">
        <div className={`
          relative flex items-center p-2 rounded-2xl bg-card border-2 transition-all duration-300
          ${isFocused ? 'border-primary shadow-[0_0_40px_-10px_rgba(6,182,212,0.3)]' : 'border-border shadow-2xl hover:border-primary/50'}
        `}>
          <div className="pl-4 pr-2 text-muted-foreground flex items-center justify-center">
            <LinkIcon className="w-6 h-6" />
          </div>
          
          <Input
            {...form.register("url")}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Paste your video link here..."
            className="flex-1 border-0 bg-transparent text-lg md:text-xl focus-visible:ring-0 focus-visible:ring-offset-0 px-2 h-14 placeholder:text-muted-foreground/50"
            disabled={isLoading}
          />
          
          <Button 
            type="submit" 
            disabled={isLoading}
            className="h-14 px-6 md:px-8 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-primary-foreground font-semibold text-lg hover-elevate transition-all border-0"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Processing
              </>
            ) : (
              <>
                Download
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>
        </div>
        
        {form.formState.errors.url && (
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-8 left-4 text-destructive font-medium text-sm"
          >
            {form.formState.errors.url.message}
          </motion.p>
        )}
      </form>
    </motion.div>
  );
}
