'use client';

import { useEffect } from 'react';
import { Printer } from 'lucide-react';

export function PrinterButton() {
  useEffect(() => {
    // Automatically open the print dialog after a brief delay to allow rendering
    const timer = setTimeout(() => {
      window.print();
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <button
      onClick={() => window.print()}
      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-md"
    >
      <Printer size={14} /> Yazdır / PDF Kaydet
    </button>
  );
}
