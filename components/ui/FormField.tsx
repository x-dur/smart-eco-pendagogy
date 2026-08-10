import React from 'react';

export default function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-600 mb-1">{label}</label>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500 font-bold">{error}</span>}
    </div>
  );
}
