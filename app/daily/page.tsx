import Navbar from "@/components/Navbar";
import DailyRunner from "./DailyRunner";

export default function DailyPage() {
  return (
    <>
      <Navbar />
      <main className="px-5 pb-32">
        <DailyRunner />
      </main>
    </>
  );
}
