import React from 'react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ProgressBarProps {
  progress: number;
  label?: string;
  className?: string;
  colorClass?: string;
}

export default function ProgressBar({ progress, label, className, colorClass = "bg-nav-green" }: ProgressBarProps) {
  const safeProgress = Math.min(Math.max(progress, 0), 100);
  
  return (
    <div className={cn("w-full", className)}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold text-eco-brown text-sm">{label}</span>
          <span className="font-bold text-eco-brown text-sm">{safeProgress}%</span>
        </div>
      )}
      <div className="h-4 w-full bg-white rounded-full border-2 border-eco-sky shadow-inner overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-500 ease-out", colorClass)}
          style={{ width: `${safeProgress}%` }}
        />
      </div>
    </div>
  );
}
