import { Toaster } from 'react-hot-toast';

export default function Toast() {
  return <Toaster position="top-right" toastOptions={{ duration: 2600, style: { borderRadius: '10px', fontSize: '14px' } }} />;
}
