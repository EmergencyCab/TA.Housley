import React from "react";
import GlassCard from "@/components/shared/GlassCard";
import StatusBadge from "@/components/shared/StatusBadge";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check, X, Shield, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const MOCK_APPROVALS = [
  {
    id: "1",
    user_name: "Jordan Patel",
    user_email: "jordan@uni.edu",
    from_role: "student",
    to_role: "ta",
    course_name: "Leadership Seminar A",
    requested_by_name: "Jamie Rivera",
    status: "pending",
    date: "Oct 14, 2025",
  },
  {
    id: "2",
    user_name: "Casey Kim",
    user_email: "casey@uni.edu",
    from_role: "student",
    to_role: "ta",
    course_name: "Leadership Seminar B",
    requested_by_name: "Sasha Kim",
    status: "pending",
    date: "Oct 12, 2025",
  },
];

export default function PendingApprovals() {
  const handleApprove = (name) => {
    toast.success(`${name} has been promoted to TA`);
  };

  const handleReject = (name) => {
    toast.info(`Promotion for ${name} was rejected`);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-primary">
          Pending Approvals
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review and confirm role promotions
        </p>
      </div>

      {MOCK_APPROVALS.length === 0 ? (
        <EmptyState
          icon={Shield}
          title="No pending approvals"
          description="All promotion requests have been processed."
        />
      ) : (
        <div className="space-y-3">
          {MOCK_APPROVALS.map((approval, i) => (
            <motion.div
              key={approval.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="p-5">
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">
                        {approval.user_name}
                      </h3>
                      <StatusBadge status="pending" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {approval.user_email}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="capitalize">{approval.from_role}</span>
                      <ArrowRight className="w-3 h-3" />
                      <span className="font-medium text-secondary capitalize">
                        {approval.to_role}
                      </span>
                      <span>·</span>
                      <span>{approval.course_name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Requested by {approval.requested_by_name} ·{" "}
                      {approval.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs text-red-600 hover:bg-red-50"
                      onClick={() => handleReject(approval.user_name)}
                    >
                      <X className="w-3.5 h-3.5 mr-1" /> Reject
                    </Button>
                    <Button
                      size="sm"
                      className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
                      onClick={() => handleApprove(approval.user_name)}
                    >
                      <Check className="w-3.5 h-3.5 mr-1" /> Approve
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
