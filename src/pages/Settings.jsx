import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import EditProfileModal from "./EditProfileModal"

export default function Settings() {
  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      alert("Only image allowed")
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Max size 2MB")
      return
    }

    const url = URL.createObjectURL(file)

    setProfile({
      ...profile,
      logo: url,
      logoFile: file // for backend later
    })
  }

  const [open, setOpen] = useState(false)

  const [profile, setProfile] = useState({
    gymName: "Power Gym",
    owner: "Raj",
    phone: "9876543210",
    address: "Mumbai",
    logo: "https://via.placeholder.com/80"
  })

  return (
    <div className="p-6 space-y-6">

      <Card className="rounded-2xl shadow">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>Gym Profile</CardTitle>
          <Button onClick={() => setOpen(true)}>Edit</Button>
        </CardHeader>

        <CardContent className="flex items-center gap-4">

          {/* IMAGE UPLOAD AREA */}
          <label className="relative group w-16 h-16 cursor-pointer">

            <img
              src={profile.logo} alt="logo"
              className="w-16 h-16 rounded-full object-cover border"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-full transition">
              <span className="text-white text-xs">Change</span>
            </div>

            {/* Hidden input ONLY inside image */}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </label>

          {/* TEXT */}
          <div>
            <p className="font-semibold">{profile.gymName}</p>
            <p className="text-sm text-gray-500">{profile.owner}</p>
            <p className="text-sm">{profile.phone}</p>
          </div>

        </CardContent>
      </Card>

      <EditProfileModal
        open={open}
        setOpen={setOpen}
        profile={profile}
        setProfile={setProfile}
      />
    </div>
  )
}