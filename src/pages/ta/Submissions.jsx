import React, { useState } from "react";
import GlassCard from "@/components/shared/GlassCard";
import StatusBadge from "@/components/shared/StatusBadge";
import WeekSelector from "@/components/shared/WeekSelector";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import {
  Eye,
  CheckCircle,
  XCircle,
  MessageSquare,
  History,
} from "lucide-react";

const MOCK_GRID = [
  {
    id: "1",
    name: "Alex Johnson",
    submitted: true,
    commentsMet: true,
    comments: 3,
    version: 2,
  },
  {
    id: "2",
    name: "Morgan Lee",
    submitted: true,
    commentsMet: true,
    comments: 2,
    version: 1,
  },
  {
    id: "3",
    name: "Casey Kim",
    submitted: true,
    commentsMet: false,
    comments: 1,
    version: 1,
  },
  {
    id: "4",
    name: "Jordan Patel",
    submitted: true,
    commentsMet: false,
    comments: 0,
    version: 1,
  },
  {
    id: "5",
    name: "Riley Chen",
    submitted: false,
    commentsMet: false,
    comments: 0,
    version: 0,
  },
  {
    id: "6",
    name: "Taylor Wright",
    submitted: false,
    commentsMet: false,
    comments: 0,
    version: 0,
  },
  {
    id: "7",
    name: "Sam Martinez",
    submitted: true,
    commentsMet: true,
    comments: 4,
    version: 3,
  },
  {
    id: "8",
    name: "Quinn Brooks",
    submitted: true,
    commentsMet: true,
    comments: 2,
    version: 1,
  },
];

export default function Submissions() {
  const [week, setWeek] = useState(7);
  const [type, setType] = useState("blog");
  const [viewingStudent, setViewingStudent] = useState(null);

  const submitted = MOCK_GRID.filter((s) => s.submitted).length;
  const commentsMet = MOCK_GRID.filter((s) => s.commentsMet).length;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary">
            Submissions
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Review student work and completeness
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Tabs value={type} onValueChange={setType}>
            <TabsList className="glass-card border-0">
              <TabsTrigger value="blog">Blog</TabsTrigger>
              <TabsTrigger value="paperwork">Paperwork</TabsTrigger>
            </TabsList>
          </Tabs>
          <WeekSelector value={week} onChange={setWeek} />
        </div>
      </div>

      {/* Summary */}
      <div className="flex flex-wrap gap-4">
        <div className="glass-card rounded-xl px-4 py-2 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-medium">
            {submitted}/{MOCK_GRID.length} submitted
          </span>
        </div>
        <div className="glass-card rounded-xl px-4 py-2 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium">
            {commentsMet}/{MOCK_GRID.length} comments met
          </span>
        </div>
      </div>

      {/* Grid */}
      <GlassCard hover={false} className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left text-xs font-medium text-muted-foreground p-4">
                  Student
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Submitted
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Comments
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Version
                </th>
                <th className="text-right text-xs font-medium text-muted-foreground p-4">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {MOCK_GRID.map((s, i) => (
                <motion.tr
                  key={s.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors"
                >
                  <td className="p-4 text-sm font-medium text-foreground">
                    {s.name}
                  </td>
                  <td className="p-4 text-center">
                    {s.submitted ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500 mx-auto" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-400 mx-auto" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    <StatusBadge
                      status={s.commentsMet ? "met" : "not_met"}
                      label={`${s.comments}`}
                      className="mx-auto"
                    />
                  </td>
                  <td className="p-4 text-center">
                    {s.version > 0 && (
                      <span className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                        <History className="w-3 h-3" /> v{s.version}
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    {s.submitted && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs"
                        onClick={() => setViewingStudent(s)}
                      >
                        <Eye className="w-3 h-3 mr-1" /> Open
                      </Button>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* View Dialog */}
      <Dialog
        open={!!viewingStudent}
        onOpenChange={() => setViewingStudent(null)}
      >
        <DialogContent className="glass-card border-0 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display">
              {viewingStudent?.name}'s Submission
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="flex items-center gap-2 flex-wrap">
              <StatusBadge status="submitted" />
              <StatusBadge
                status={viewingStudent?.commentsMet ? "met" : "not_met"}
                label={`${viewingStudent?.comments} comments`}
              />
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <History className="w-3 h-3" /> Version{" "}
                {viewingStudent?.version}
              </span>
            </div>
            <div className="bg-muted/30 rounded-xl p-6 prose prose-sm max-w-none">
              <p className="text-foreground/80">
                This week's topic explored the nuances of transformational
                leadership and how it contrasts with transactional approaches.
                The key insight was understanding that true transformation
                requires both vision and empathy...
              </p>
              <p className="text-foreground/80 mt-3">
                Through our group discussions, I realized that leadership isn't
                about having all the answers, but about asking the right
                questions and creating an environment where others feel safe to
                contribute...
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
