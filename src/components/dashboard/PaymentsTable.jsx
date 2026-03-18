import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
export default function PaymentsTable() {
  const payments = [
    {
      name: "Rahul Sharma",
      amount: 1500,
      plan: "Gold",
      date: "2026-03-17",
      time: "10:30 AM",
      status: "Success",
    },
    {
      name: "Amit Verma",
      amount: 1200,
      plan: "Silver",
      date: "2026-03-16",
      time: "6:00 PM",
      status: "Success",
    },
    {
      name: "Priya Singh",
      amount: 2000,
      plan: "Platinum",
      date: "2026-03-15",
      time: "8:15 AM",
      status: "Failed",
    },
  ]

  return (
    <div className="p-3">
      <h2 className="text-xl font-semibold mb-4 dark:text-white">Payments</h2>

      {/* <div className="bg-white dark:bg-white-900 rounded-2xl shadow p-4"> */}
      <div className="bg-card text-card-foreground rounded-xl shadow border dark:border-gray-800 p-6 md:p-8">

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="sticky left-0 z-20 bg-card min-w-[150px] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] dark:shadow-[2px_0_5px_-2px_rgba(0,0,0,0.5)] dark:text-gray-500">Name</TableHead>
              <TableHead className="dark:text-gray-500">Plan</TableHead>
              <TableHead className="dark:text-gray-500">Amount</TableHead>
              <TableHead className="dark:text-gray-500">Date</TableHead>
              <TableHead className="dark:text-gray-500">Time</TableHead>
              <TableHead className="dark:text-gray-500">Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody >
            {payments.map((payment, index) => (
              <TableRow key={index} className="bg-red-50 hover:bg-yellow-50">
                <TableCell className={cn(
                  "sticky left-0 z-10 font-bold shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] dark:shadow-[2px_0_5px_-2px_rgba(0,0,0,0.5)] bg-card"
                  // Use standard bg for the sticky cell so it's opaque
                )}>{payment.name}</TableCell>
                <TableCell>{payment.plan}</TableCell>
                <TableCell>₹{payment.amount}</TableCell>
                <TableCell>{payment.date}</TableCell>
                <TableCell>{payment.time}</TableCell>

                <TableCell>
                  <Badge
                    className={
                      payment.status === "Success"
                        ? "bg-green-500 rounded-lg"
                        : "bg-red-500 rounded-lg"
                    }
                  >
                    {payment.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}