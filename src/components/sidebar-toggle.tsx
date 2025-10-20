"use client";
import React from "react";

interface SidebarToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function SidebarToggle({ isOpen, onToggle }: SidebarToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="p-2 rounded-md bg-gray-800 text-white hover:bg-gray-700 transition"
      aria-label="Toggle sidebar"
    >
      {isOpen ? "✖" : "☰"}
    </button>
  );
}
