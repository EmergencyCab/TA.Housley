import React, { useState } from "react";
import GlassCard from "@/components/shared/GlassCard";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { UserPlus, Shield, Search, Clock } from "lucide-react";
import { toast } from "sonner";

const STUDENTS_LIST = [
  { id: "1", name: "Alex Johnson", email: "alex@uni.edu", role: "student" },
  { id: "2", name: "Morgan Lee", email: "morgan@uni.edu", role: "student" },
  { id: "3", name: "Casey Kim", email: "casey@uni.edu", role: "student" },
  {
    id: "4",
    name: "Jordan Patel",
    email: "jordan@uni.edu",
    role: "student",
    pendingPromotion: true,
  },
  { id: "5", name: "Riley Chen", email: "riley@uni.edu", role: "student" },
  { id: "6", name: "Taylor Wright", email: "taylor@uni.edu", role: "student" },
];

export default function PeopleTAView() {
  const [search, setSearch] = useState("");
  const [promoteDialog, setPromoteDialog] = useState(null);
  const filtered = STUDENTS_LIST.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const handlePromote = () => {
    toast.success(
      `Promotion request sent for ${promoteDialog?.name}. Awaiting admin confirmation.`
    );
    setPromoteDialog(null);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary">
            People
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage role promotions
          </p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 glass-card border-0 w-60"
          />
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((person, i) => (
          <motion.div
            key={person.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <GlassCard className="p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary">
                      {person.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {person.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {person.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {person.pendingPromotion ? (
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <StatusBadge
                        status="pending"
                        label="TA Promotion Pending"
                      />
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs"
                      onClick={() => setPromoteDialog(person)}
                    >
                      <UserPlus className="w-3 h-3 mr-1" /> Promote to TA
                    </Button>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <Dialog
        open={!!promoteDialog}
        onOpenChange={() => setPromoteDialog(null)}
      >
        <DialogContent className="glass-card border-0">
          <DialogHeader>
            <DialogTitle className="font-display">Promote to TA</DialogTitle>
            <DialogDescription>
              This will send a promotion request for{" "}
              <strong>{promoteDialog?.name}</strong> to the admin for
              confirmation.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setPromoteDialog(null)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-primary hover:bg-primary/90"
              onClick={handlePromote}
            >
              <Shield className="w-4 h-4 mr-1" /> Send Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
