"use client";
import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();
  return (
    <div>
      <h1>About us, using router about/page.tsx</h1>
      <button
        onClick={() => router.push("/")}
        className="bg-amber-300 text-black rounded-md"
      >
        Go Home
      </button>
    </div>
  );
}
