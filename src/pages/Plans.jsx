import { useState } from "react"
import { Button } from "@/components/ui/button"
import AddPlanModal from "@/components/dashboard/AddPlanModal"

export default function Plans() {
  const [plans, setPlans] = useState([
    { name: "Gold", duration: 3, price: 1500 },
    { name: "Silver", duration: 1, price: 500 },
  ])
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="p-6">
      {/* Header + Add Button */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Plans</h2>
        <AddPlanModal open={modalOpen} setOpen={setModalOpen} plans={plans} setPlans={setPlans} />
      </div>

      {/* Plans Table */}
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2">Plan Name</th>
              <th className="px-4 py-2">Duration (months)</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan, idx) => (
              <tr key={idx} className="border-t hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-4 py-2">{plan.name}</td>
                <td className="px-4 py-2">{plan.duration}</td>
                <td className="px-4 py-2">{plan.price}</td>
                <td className="px-4 py-2 space-x-2">
                  <Button size="sm" variant="outline">Edit</Button>
                  <Button size="sm" variant="destructive">Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}