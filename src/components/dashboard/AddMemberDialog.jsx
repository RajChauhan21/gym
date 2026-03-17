import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// import { useToast } from "@/components/ui/use-toast"
import { toast } from "sonner"


export default function AddMemberDialog() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  // const { toast } = useToast()

  const calculateExpiry = (months) => {
    const date = new Date()
    date.setMonth(date.getMonth() + Number(months))
    return date.toISOString().split("T")[0]
  }

  const [form, setForm] = useState({
    name: "",
    phone: "",
    plan: "",
    amount: "",
    duration: "1", // months
  })

  const handleSubmit = () => {
    setLoading(true)
    const expiry = calculateExpiry(form.duration)

    const newMember = {
      ...form,
      expiry,
      due: Number(form.amount),
    }

    console.log("Smart Member:", newMember)
    // setOpen(false) // ✅ CLOSE MODAL

    setTimeout(() => {
      setLoading(false)
      toast.success("Member added successfully.")
      setOpen(false)
    }, 1000)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button onClick={() => setOpen(true)} className="mb-4 dark:bg-white dark:text-black">
          + Add Member
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[90%] max-w-md rounded-2xl p-6 shadow-xl">
        <DialogHeader>
          <DialogTitle>Add New Member</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-4">
          <div>
            <Label>Name</Label>
            <Input
              disabled={loading}
              placeholder="Enter name"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Plan</Label>
            <Input
              disabled={loading}
              placeholder="Gold / Silver"
              onChange={(e) =>
                setForm({ ...form, plan: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Duration (months)</Label>
            <Input
              disabled={loading}
              type="number"
              placeholder="1 / 3 / 6"
              onChange={(e) =>
                setForm({ ...form, duration: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Amount</Label>
            <Input
              disabled={loading}
              type="number"
              placeholder="Enter amount"
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
            />
          </div>

          <Button disabled={loading} onClick={handleSubmit}> {loading ? "Saving..." : "Save Member"}</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}