import React from "react";
import { useRole } from "@/context/RoleContext";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

export default function GuestGate({
  children,
  action = "perform this action",
}) {
  const { isGuest } = useRole();
  const [showDialog, setShowDialog] = React.useState(false);
  const navigate = useNavigate();

  if (!isGuest) return children;

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowDialog(true);
  };

  return (
    <>
      <div onClick={handleClick} className="cursor-pointer">
        {children}
      </div>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="glass-card border-0">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Lock className="w-6 h-6 text-primary" />
              </div>
            </div>
            <DialogTitle className="text-center font-display">
              Sign in Required
            </DialogTitle>
            <DialogDescription className="text-center">
              You need to sign in to {action}. Create an account or log in to
              continue.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setShowDialog(false);
                navigate("/login");
              }}
            >
              Log In
            </Button>
            <Button
              className="flex-1 bg-primary hover:bg-primary/90"
              onClick={() => {
                setShowDialog(false);
                navigate("/signup");
              }}
            >
              Sign Up
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
