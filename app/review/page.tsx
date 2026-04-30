import Navbar from "@/components/Navbar";
import ReviewRunner from "./ReviewRunner";

export default function ReviewPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 pb-32">
        <ReviewRunner />
      </main>
    </>
  );
}
