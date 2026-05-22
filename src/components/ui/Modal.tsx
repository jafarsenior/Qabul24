import { AlertTriangle } from 'lucide-react';
import Button from './Button';

export default function Modal({ open, title, text, onConfirm, onClose }: { open: boolean; title: string; text: string; onConfirm: () => void; onClose: () => void }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
      <div className="mb-3 flex items-center gap-3"><AlertTriangle className="text-amber-600" /><h3 className="font-semibold">{title}</h3></div>
      <p className="mb-5 text-sm text-gray-600">{text}</p>
      <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Yopish</Button><Button variant="danger" onClick={onConfirm}>Tasdiqlash</Button></div>
    </div>
  </div>;
}
