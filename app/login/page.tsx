import Navbar from "@/components/Navbar";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="px-5 pb-32">
        <LoginForm />
      </main>
    </>
  );
}
