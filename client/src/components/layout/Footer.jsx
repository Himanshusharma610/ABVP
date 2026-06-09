import { HiOutlineShieldCheck } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto w-full flex justify-center">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-orange-600 flex items-center justify-center">
              <HiOutlineShieldCheck className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-800">
              ABVP Amity University
            </span>
          </div>
          <p className="text-sm text-gray-500 text-center">
            © {new Date().getFullYear()} Akhil Bharatiya Vidyarthi Parishad, Amity Unit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
