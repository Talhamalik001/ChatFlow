"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="container">
      <div className="sidebar">
        <h2>Chat App</h2>

        <div
          className="menu-item"
          onClick={() => router.push("/chat")}
        >
          💬 Messages
        </div>
      </div>

      <div className="main">
        <h1>Welcome 👋</h1>
      </div>
    </div>
  );
}