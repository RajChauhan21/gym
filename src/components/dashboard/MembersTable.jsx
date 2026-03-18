import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import AddMemberDialog from "./AddMemberDialog"

export default function MembersTable() {

  const sendWhatsAppReminder = (member) => {
    const message = `Hello ${member.name}, your gym payment of ₹${member.due} is pending. Please pay before ${member.expiry}.`

    const url = `https://wa.me/${member.phone}?text=${encodeURIComponent(message)}`

    window.open(url, "_blank")
  }

  const members = [
    {
      name: "Rahul Sharma",
      plan: "Gold",
      status: "Active",
      due: 0,
      expiry: "2026-04-10",
      phone: "919876543210",
    },
    {
      name: "Amit Verma",
      plan: "Silver",
      status: "Pending",
      due: 1500,
      expiry: "2026-04-10",
      phone: "919876543210",
    },
    {
      name: "Priya Singh",
      plan: "Platinum",
      status: "Active",
      due: 2000,
      expiry: "2026-01-20",
      phone: "919876543210",
    },
  ]

  return (
    <div className="p-3">
      <h2 className="text-xl font-semibold mb-4 dark:text-white">Members</h2>
      <AddMemberDialog />
      {/* <div className="bg-white rounded-xl shadow p-6 md:p-8"> */}
      <div className="bg-card text-card-foreground rounded-xl shadow border dark:border-gray-800 p-6 md:p-8">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="sticky left-0 z-20 bg-card min-w-[150px] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] dark:shadow-[2px_0_5px_-2px_rgba(0,0,0,0.5)] dark:text-gray-500">Name</TableHead>
              <TableHead className="dark:text-gray-500">Plan</TableHead>
              <TableHead className="dark:text-gray-500">Status</TableHead>
              <TableHead className="dark:text-gray-500">Due Amount</TableHead>
              <TableHead className="dark:text-gray-500">Expiry</TableHead>
              <TableHead className="dark:text-gray-500">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {members.map((member, index) => (
              <TableRow
                key={index}
                className={member.due > 0 ? "bg-blue-50" : "bg-yellow-50"}
              >
                <TableCell className={cn(
                  "sticky left-0 z-10 font-bold shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] dark:shadow-[2px_0_5px_-2px_rgba(0,0,0,0.5)]",
                  // Use standard bg for the sticky cell so it's opaque
                  member.due > 0 ? "bg-[#fff5f5] dark:bg-[#1a0a0a]" : "bg-card"
                )}>{member.name}</TableCell>
                <TableCell>{member.plan}</TableCell>

                <TableCell>
                  {/* <Badge
                    className={
                      member.status === "Active"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }
                  >
                    {member.status}
                  </Badge> */}
                  <Badge
                    className={
                      member.due === 0
                        ? "bg-green-500 rounded-full text-black"
                        : "bg-red-500 rounded-full text-black"
                    }
                  >
                    {member.due === 0 ? "Paid" : "Pending"}
                  </Badge>
                </TableCell>

                <TableCell>{member.due}</TableCell>
                <TableCell>{member.expiry}</TableCell>
                <TableCell>
                  {member.due > 0 && (
                    <button
                      onClick={() => sendWhatsAppReminder(member)}
                      className="bg-green-500 text-white px-3 py-1 rounded-lg"
                    >
                      Remind
                    </button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}