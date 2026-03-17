import { useEffect, useState } from "react"
import StatsCards from "../components/dashboard/Statscard"
import Loader from "@/components/ui/Loader"
export default function Dashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setLoading(false), 1200)
  }, [])

  if (loading) {
    return (
      <Loader text="Loading dashboard...."/>
    )
  }

  return <StatsCards />
}