import { Home, Users, CreditCard, Settings, Plane } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* Overlay (mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed md:static z-50 top-0 left-0 h-screen w-64 bg-black text-white p-5 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <h1 className="text-2xl font-bold mb-10">GymPro</h1>

        <nav className="flex flex-col gap-4">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800"
          >
            <Home size={18} /> Dashboard
          </Link>

          <Link
            to="/members"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800"
          >
            <Users size={18} /> Members
          </Link>

          <Link
            to="/payments"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800"
          >
            <CreditCard size={18} /> Payments
          </Link>

          <Link
            to="/settings"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800"
          >
            <Settings size={18} /> Settings
          </Link>

          <Link
            to="/plans"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800"
          >
            <Plane size={18} /> Plans
          </Link>
        </nav>
      </div>
    </>
  );
}
