import { Mail, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import { contactService } from '../../services/apiService';
import type { ContactMessage } from '../../types';
import { formatDateTime } from '../../utils/formatDate';

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contactService.getAll()
      .then(setMessages)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#F0F6FF]" style={{ fontFamily: 'Sora,sans-serif' }}>Aloqa xabarlari</h1>
        <p className="mt-1 text-sm text-[#8FA8C8]">Landing page orqali yuborilgan xabarlar</p>
      </div>

      <div className="grid gap-4">
        {messages.length ? messages.map((message) => (
          <Card key={message.id} className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F0F6FF]">
                  <UserRound size={16} className="text-[#00E5A0]" />
                  {message.name}
                </div>
                <a className="flex items-center gap-2 text-sm text-[#8FA8C8] transition-colors hover:text-[#00E5A0]" href={`mailto:${message.email}`}>
                  <Mail size={15} />
                  {message.email}
                </a>
              </div>
              <span className="rounded-full bg-[#162135] px-3 py-1 text-xs font-medium text-[#8FA8C8]">
                {formatDateTime(message.createdAt)}
              </span>
            </div>
            <p className="whitespace-pre-wrap rounded-xl bg-[#0A0F1A] p-4 text-sm leading-6 text-[#F0F6FF]">
              {message.message}
            </p>
          </Card>
        )) : (
          <Card className="py-12 text-center text-sm text-[#8FA8C8]">Hozircha xabar yo'q</Card>
        )}
      </div>
    </div>
  );
}
