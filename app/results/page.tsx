import Navbar from "@/components/Navbar";
import Report from "./Report";

export default function ResultsPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 pb-32">
        <Report />
      </main>
    </>
  );
}
