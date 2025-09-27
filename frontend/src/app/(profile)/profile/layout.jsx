import "../../globals.css";
import SideBar from "./SideBar";

export const metadata = {
  title: "Next Shop Admin Panel",
  description: "Next.js Profile Course",
};

export default function ProfileLayout({ children }) {
  return (
    <div className="grid grid-cols-4 bg-white h-screen">
      <div className="col-span-4 sm:col-span-1 bg-gray-100 overflow-y-auto p-4">
        <SideBar />
      </div>
      <div className="col-span-4 sm:col-span-3  overflow-y-auto p-4">
        {children}
      </div>
    </div>
  );
}
