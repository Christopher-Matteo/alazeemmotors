import { Link } from "wouter";
import { motion } from "framer-motion";
import { AlertTriangle, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      
      <motion.div 
        className="text-center relative z-10 px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-center mb-6">
          <div className="bg-destructive/10 p-4 rounded-full">
            <AlertTriangle className="h-16 w-16 text-destructive" />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tight">404 <span className="text-primary">Not Found</span></h1>
        <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
          The page you are looking for doesn't exist or has been moved. Let's get you back on the road.
        </p>
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-none skew-x-[-10deg]">
          <Link href="/">
            <div className="skew-x-[10deg] flex items-center gap-2">
              <Home className="w-5 h-5" />
              Back to Home
            </div>
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}
