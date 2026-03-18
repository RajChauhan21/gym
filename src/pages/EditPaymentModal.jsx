import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function EditPaymentModal({
  open,
  setOpen,
  payments,
  setPayments,
}) {
  const [form, setForm] = useState(payments);

  // Sync state when modal opens
  useEffect(() => {
    setForm(payments);
  }, [payments, open]);

  const handleSave = () => {
    // Add basic validation here if needed
    setPayments(form);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[90%] max-w-md h-[520px] flex flex-col rounded-2xl">
        <DialogHeader>
          <DialogTitle>Update Payment Details</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          <div className="grid gap-2">
            <Label htmlFor="upi">UPI ID</Label>
            <Input
              id="upi"
              placeholder="e.g. gymname@okaxis"
              value={form.upiId}
              onChange={(e) => setForm({ ...form, upiId: e.target.value })}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="acc">Bank Account Number</Label>
            <Input
              id="acc"
              placeholder="Enter Account Number"
              value={form.bankAccount}
              onChange={(e) =>
                setForm({ ...form, bankAccount: e.target.value })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="ifsc">IFSC Code</Label>
            <Input
              id="ifsc"
              placeholder="SBIN0001234"
              className="uppercase"
              value={form.ifscCode}
              onChange={(e) =>
                setForm({ ...form, ifscCode: e.target.value.toUpperCase() })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="holder">Account Holder Name</Label>
            <Input
              id="holder"
              placeholder="Gym Name or Owner Name"
              value={form.holderName}
              onChange={(e) => setForm({ ...form, holderName: e.target.value })}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Details</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
