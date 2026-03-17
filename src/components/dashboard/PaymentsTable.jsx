import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Badge } from "@/components/ui/badge"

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
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4 dark:text-white">Payments</h2>

      <div className="bg-white dark:bg-white-900 rounded-2xl shadow p-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody >
            {payments.map((payment, index) => (
              <TableRow key={index}  className="bg-red-50 hover:bg-yellow-50">
                <TableCell>{payment.name}</TableCell>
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