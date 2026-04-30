import Navbar from "@/components/Navbar";
import ExamRunner from "./ExamRunner";

export default function ExamPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 pb-32">
        <ExamRunner />
      </main>
    </>
  );
}
