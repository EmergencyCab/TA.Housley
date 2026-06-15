import React, { useState } from "react";
import { Link } from "react-router-dom";
import GlassCard from "@/components/shared/GlassCard";
import StatusBadge from "@/components/shared/StatusBadge";
import WeekSelector from "@/components/shared/WeekSelector";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  FileText,
  Pencil,
  History,
  MessageSquare,
  Plus,
} from "lucide-react";

const MOCK_BLOGS = [
  {
    id: "1",
    week: 7,
    title: "Transformational Leadership Styles",
    status: "not_submitted",
    comments: 0,
    commentsMet: false,
    version: 0,
  },
  {
    id: "2",
    week: 6,
    title: "Conflict Resolution in Teams",
    status: "submitted",
    comments: 3,
    commentsMet: true,
    version: 2,
  },
  {
    id: "3",
    week: 5,
    title: "Emotional Intelligence",
    status: "submitted",
    comments: 2,
    commentsMet: true,
    version: 1,
  },
  {
    id: "4",
    week: 4,
    title: "Building Trust",
    status: "submitted",
    comments: 1,
    commentsMet: false,
    version: 1,
  },
  {
    id: "5",
    week: 3,
    title: "The Art of Servant Leadership",
    status: "submitted",
    comments: 3,
    commentsMet: true,
    version: 3,
  },
];

export default function MyBlog() {
  const [selectedWeek, setSelectedWeek] = useState(0);
  const filtered =
    selectedWeek === 0
      ? MOCK_BLOGS
      : MOCK_BLOGS.filter((b) => b.week === selectedWeek);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary">
            My Blog
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your weekly blog submissions
          </p>
        </div>
        <div className="flex items-center gap-3">
          <WeekSelector value={selectedWeek} onChange={setSelectedWeek} />
          <Link to="/editor/new?type=blog">
            <Button className="bg-primary hover:bg-primary/90" size="sm">
              <Plus className="w-4 h-4 mr-1" /> New Post
            </Button>
          </Link>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No blog posts"
          description="No posts found for this week."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((blog, i) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="p-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/5 mt-0.5">
                      <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {blog.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="text-xs text-muted-foreground">
                          Week {blog.week}
                        </span>
                        <StatusBadge status={blog.status} />
                        <StatusBadge
                          status={blog.commentsMet ? "met" : "not_met"}
                          label={`${blog.comments} comments`}
                        />
                        {blog.version > 0 && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <History className="w-3 h-3" /> v{blog.version}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link to={`/editor/${blog.id}?type=blog`}>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Pencil className="w-3 h-3 mr-1" />
                        {blog.status === "not_submitted" ? "Write" : "Edit"}
                      </Button>
                    </Link>
                    {blog.status === "submitted" && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-xs text-muted-foreground"
                      >
                        <MessageSquare className="w-3 h-3 mr-1" />{" "}
                        {blog.comments}
                      </Button>
                    )}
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
