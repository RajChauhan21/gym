import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function EditProfileModal({
  open,
  setOpen,
  profile,
  setProfile,
}) {
  const [form, setForm] = useState(profile);
  const [preview, setPreview] = useState(profile.logo);
  const [errors, setErrors] = useState({});

  // Sync when modal opens
  useEffect(() => {
    setForm(profile);
    setPreview(profile.logo);
  }, [profile, open]);

  const resetForm = () => {
    setForm(profile);
    setPreview(profile.logo);
    setErrors({});
  };

  const handleSave = () => {
    if (!validate()) return;

    setProfile(form);
    resetForm();
    setOpen(false);
  };

  const validate = () => {
    let newErrors = {};

    // Gym Name
    if (!form.gymName || !/^[A-Za-z\s]+$/.test(form.gymName)) {
      newErrors.gymName = "Only letters allowed";
    }

    // Owner
    if (!form.owner || !/^[A-Za-z\s]+$/.test(form.owner)) {
      newErrors.owner = "Only letters allowed";
    }

    // Phone
    if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Enter valid 10-digit number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        if (!val) resetForm();
        setOpen(val);
      }}
    >
      {/* FIX: Changed h-[520px] to max-h-[520px] and added overflow-hidden */}
      <DialogContent className="w-[90%] max-w-md max-h-[520px] rounded-2xl p-0 flex flex-col overflow-hidden">
        {/* Header: shrink-0 keeps it from squishing */}
        <DialogHeader className="p-4 border-b shrink-0">
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>

        {/* Body: Removed flex-1 so it doesn't force a gap. Added overflow-y-auto */}
        <div className="overflow-y-auto p-4 space-y-4">
          {/* Owner Name */}
          <div className="space-y-1">
            <Input
              placeholder="Owner Name"
              value={form.owner}
              onChange={(e) => setForm({ ...form, owner: e.target.value })}
            />
            <div className="min-h-[20px]">
              {errors.owner && (
                <p className="text-red-500 text-sm">{errors.owner}</p>
              )}
            </div>
          </div>

          {/* Gym Name */}
          <div className="space-y-1">
            <Input
              placeholder="Gym Name"
              value={form.gymName}
              onChange={(e) => setForm({ ...form, gymName: e.target.value })}
            />
            <div className="min-h-[20px]">
              {errors.gymName && (
                <p className="text-red-500 text-sm">{errors.gymName}</p>
              )}
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <Input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <div className="min-h-[20px]">
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer: shrink-0 and mt-auto ensures it sits right under the inputs or at the very bottom */}
        <div className="p-4 border-t shrink-0 bg-white dark:bg-zinc-950 mt-auto">
          <Button className="w-full" onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
