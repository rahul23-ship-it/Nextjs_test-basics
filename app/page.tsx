import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="text-lg w-screen h-screen flex items-center justify-center flex-col gap-4">
      <div className="text-5xl md:text-6xl font-semibold tracking-tight text-white drop-shadow-lg mb-3"
      >Todo Application </div>

      <Link href="/signin" className="text-md p-3 border rounded-md">Sign in</Link>
      <Link href="/signup" className="text-md p-3 border rounded-md">Sign up</Link>
    </div>
  );
}
