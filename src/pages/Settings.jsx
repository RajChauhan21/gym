import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import EditProfileModal from "./EditProfileModal";
import EditPaymentModal from "./EditPaymentModal";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Checkbox } from "@/components/ui/checkbox";

export default function Settings() {
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState({
    gymName: "Paramount Gym",
    owner: "Raj",
    phone: "9876543210",
    address: "Sector 9, Delhi",
  });
  const [payOpen, setPayOpen] = useState(false);
  const [payments, setPayments] = useState({
    upiId: "paramount@okupi",
    bankAccount: "1234567890",
    ifscCode: "HDFC0001234",
    holderName: "Raj Sharma",
  });
  // const [notifications, setNotifications] = useState({
  //   reminders: true,
  //   expiry: true,
  //   newMember: false,
  // });
  const [notifications, setNotifications] = useState({
    reminders: true,
    expiry: true,
    newMember: false,
    reminderDays: "3", // Default: 3 days before
  });
  const [preferences, setPreferences] = useState({
    darkMode: false,
    currency: "INR",
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* PROFILE */}
      <Card className="rounded-2xl shadow">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>Gym Profile</CardTitle>
          <Button onClick={() => setOpen(true)}>Edit</Button>
          <EditProfileModal
            open={open}
            setOpen={setOpen}
            profile={profile}
            setProfile={setProfile}
          />
        </CardHeader>

        <CardContent className="space-y-2 text-sm">
          <p>
            <span className="font-medium">Gym:</span> Paramount Gym
          </p>
          <p>
            <span className="font-medium">Owner:</span> Raj
          </p>
          <p>
            <span className="font-medium">Phone:</span> 9876543210
          </p>
          <p>
            <span className="font-medium">Address:</span> Sector 9, Delhi
          </p>
        </CardContent>
      </Card>

      {/* PAYMENTS */}
      <Card className="rounded-2xl shadow">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>Payment Settings</CardTitle>
          <Button onClick={() => setPayOpen(true)}>Update</Button>
          <EditPaymentModal
            open={payOpen}
            setOpen={setPayOpen}
            payments={payments}
            setPayments={setPayments}
          />
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <Label className="mb-3">UPI ID</Label>
            <Input placeholder="example@upi" />
          </div>

          <div>
            <Label className="mb-3">Bank Account</Label>
            <Input placeholder="Account Number" />
          </div>

          <div>
            <Label className="mb-3">IFSC Code</Label>
            <Input placeholder="IFSC Code" />
          </div>

          <div>
            <Label className="mb-3">Account Holder Name</Label>
            <Input placeholder="IFSC Code" />
          </div>
        </CardContent>
      </Card>

      {/* NOTIFICATIONS */}
      <Card className="rounded-2xl shadow border dark:border-zinc-800">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <p className="text-sm text-muted-foreground">
            Select the events you want to be alerted about.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* CHECKBOX SECTION */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="newMember"
                checked={notifications.newMember}
                onCheckedChange={(val) =>
                  setNotifications({ ...notifications, newMember: val })
                }
              />
              <label
                htmlFor="newMember"
                className="text-sm font-medium leading-none cursor-pointer"
              >
                New Member Registration
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="expiry"
                checked={notifications.expiry}
                onCheckedChange={(val) =>
                  setNotifications({ ...notifications, expiry: val })
                }
              />
              <label
                htmlFor="expiry"
                className="text-sm font-medium leading-none cursor-pointer"
              >
                Membership Expiry
              </label>
            </div>
          </div>

          <Separator />

          {/* SELECT SECTION (The Reminder Logic) */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Reminder Threshold</Label>
            <p className="text-xs text-muted-foreground">
              Send automated WhatsApp reminders to members before their plan
              ends.
            </p>

            <Select
              value={notifications.reminderDays}
              onValueChange={(val) =>
                setNotifications({ ...notifications, reminderDays: val })
              }
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select threshold" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Day before</SelectItem>
                <SelectItem value="3">3 Days before</SelectItem>
                <SelectItem value="7">1 Week before</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* PREFERENCES */}
      <Card className="rounded-2xl shadow">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Dark Mode</span>
            <Switch
              checked={preferences.darkMode}
              onCheckedChange={(val) =>
                setPreferences({ ...preferences, darkMode: val })
              }
            />
          </div>

          <div>
            <Label className="mb-2">Currency</Label>
            <Input
              value={preferences.currency}
              onChange={(e) =>
                setPreferences({ ...preferences, currency: e.target.value })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* SECURITY */}
      <Card className="rounded-2xl shadow">
        <CardHeader>
          <CardTitle>Security</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <Button className="mr-2">Change Password</Button>
          <Button>Logout from all devices</Button>
        </CardContent>
      </Card>

      {/* DANGER ZONE */}
      <Card className="rounded-2xl shadow border-red-500">
        <CardHeader>
          <CardTitle className="text-red-500">Danger Zone</CardTitle>
        </CardHeader>

        <CardContent>
          <Button variant="destructive">Delete Account</Button>
        </CardContent>
      </Card>
    </div>
  );
}
