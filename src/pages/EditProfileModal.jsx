import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export default function EditProfileModal({ open, setOpen, profile, setProfile }) {
    const [form, setForm] = useState(profile)
    const [preview, setPreview] = useState(profile.logo)
    const [errors, setErrors] = useState({})

    // Sync when modal opens
    useEffect(() => {
        setForm(profile)
        setPreview(profile.logo)
    }, [profile, open])

    const resetForm = () => {
        setForm(profile)
        setPreview(profile.logo)
        setErrors({})
    }

    const handleSave = () => {
        if (!validate()) return

        setProfile(form)
        resetForm()
        setOpen(false)
    }

    const validate = () => {
        let newErrors = {}

        // Gym Name
        if (!form.gymName || !/^[A-Za-z\s]+$/.test(form.gymName)) {
            newErrors.gymName = "Only letters allowed"
        }

        // Owner
        if (!form.owner || !/^[A-Za-z\s]+$/.test(form.owner)) {
            newErrors.owner = "Only letters allowed"
        }

        // Phone
        if (!/^[0-9]{10}$/.test(form.phone)) {
            newErrors.phone = "Enter valid 10-digit number"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    return (
        <Dialog open={open} onOpenChange={(val) => {
            if (!val) resetForm() // when closing
            setOpen(val)
        }}
        >
            <DialogContent className="w-[90%] max-w-md h-[520px] rounded-2xl p-0 flex flex-col">

                {/* Header */}
                <DialogHeader className="p-4 border-b">
                    <DialogTitle>Edit Profile</DialogTitle>
                </DialogHeader>

                {/* Body (scrollable) */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {/* Image */}
                    {/* <label className="relative group w-20 h-20 mx-auto cursor-pointer">
                        <img
                            src={preview}
                            className="w-20 h-20 rounded-full object-cover border"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-full transition">
                            <span className="text-white text-xs">Change</span>
                        </div>
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={null}
                        />
                    </label> */}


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
                    <div className="space-y-1 mb-2">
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

                {/* Footer (fixed) */}
                <div className="p-4 border-t">
                    <Button className="w-full" onClick={handleSave}>
                        Save Changes
                    </Button>
                </div>

            </DialogContent>
        </Dialog >
    )
}

