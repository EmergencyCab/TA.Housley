import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRole } from "@/context/RoleContext";
import GlassCard from "@/components/shared/GlassCard";
import GuestGate from "@/components/shared/GuestGate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save, Send, Eye, History } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function Editor() {
  const navigate = useNavigate();
  const { isGuest } = useRole();
  const params = new URLSearchParams(window.location.search);
  const type = params.get("type") || "blog";

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [preview, setPreview] = useState(false);

  const handleSave = () => {
    if (isGuest) return;
    toast.success("Draft saved");
  };

  const handleSubmit = () => {
    if (isGuest) return;
    toast.success(
      `${type === "blog" ? "Blog" : "Paperwork"} submitted successfully!`
    );
    navigate(type === "blog" ? "/blog" : "/paperwork");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="glass-panel border-b sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm font-medium text-foreground capitalize">
              {type} Editor
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPreview(!preview)}
            >
              <Eye className="w-4 h-4 mr-1" />
              {preview ? "Edit" : "Preview"}
            </Button>
            {isGuest ? (
              <GuestGate action="save your work">
                <Button size="sm" variant="outline">
                  <Save className="w-4 h-4 mr-1" /> Save
                </Button>
              </GuestGate>
            ) : (
              <>
                <Button size="sm" variant="outline" onClick={handleSave}>
                  <Save className="w-4 h-4 mr-1" /> Save Draft
                </Button>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90"
                  onClick={handleSubmit}
                >
                  <Send className="w-4 h-4 mr-1" /> Submit
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {preview ? (
            <GlassCard hover={false} className="p-8">
              <h1 className="text-3xl font-display font-bold text-primary mb-4">
                {title || "Untitled"}
              </h1>
              <div className="prose prose-slate max-w-none text-foreground/80 whitespace-pre-wrap">
                {content || "No content yet..."}
              </div>
            </GlassCard>
          ) : (
            <div className="space-y-6">
              <GlassCard hover={false} className="p-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">
                      Title
                    </Label>
                    <Input
                      placeholder={
                        type === "blog"
                          ? "Your blog post title..."
                          : "Reflection title..."
                      }
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="text-xl font-display border-0 bg-transparent p-0 h-auto focus-visible:ring-0 placeholder:text-muted-foreground/40"
                    />
                  </div>
                  <div className="border-t border-border/30 pt-4">
                    <Textarea
                      placeholder="Start writing..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="min-h-[400px] border-0 bg-transparent p-0 focus-visible:ring-0 text-foreground/80 leading-relaxed resize-none placeholder:text-muted-foreground/40"
                    />
                  </div>
                </div>
              </GlassCard>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <History className="w-3.5 h-3.5" />
                <span>Version history is saved automatically on submit</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
