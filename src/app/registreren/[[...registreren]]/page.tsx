import { SignUp } from "@clerk/nextjs";

export default function RegistrerenPagina() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50">
      <SignUp />
    </div>
  );
}
