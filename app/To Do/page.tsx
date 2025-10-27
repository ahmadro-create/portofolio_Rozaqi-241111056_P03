"use client";
import Image from "next/link";
import Navbar from "../components/Navbar";

export default function ToDoPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <Navbar />
      <h1 className="text-3xl font-bold mb-4">To Do List</h1>
      <p>This is the To Do page.</p>
    </main>
  );
}