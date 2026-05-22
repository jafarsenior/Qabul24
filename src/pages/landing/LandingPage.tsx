import {
  CalendarCheck,
  FileCheck,
  Lock,
  Mail,
  Phone,
  Shield,
  Stethoscope,
  TicketCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Input, { Field, Textarea } from "../../components/ui/Input";
import { contactService, statsService } from "../../services/apiService";

type LandingStats = {
  doctors: number;
  patients: number;
  today: number;
  pending: number;
};

const features = [
  {
    icon: CalendarCheck,
    title: "Qabulga yozilish",
    desc: "Bemor tizimga kirgandan keyin shifokorni tanlaydi, mavjud vaqtni band qiladi va elektron talon oladi.",
    gradient: "from-emerald-500/20 to-teal-500/10",
    iconColor: "text-emerald-400",
  },
  {
    icon: Lock,
    title: "Rolga asoslangan kirish",
    desc: "Admin, shifokor va bemor uchun alohida kabinetlar bor. Har bir foydalanuvchi o'ziga tegishli bo'limni ko'radi.",
    gradient: "from-sky-500/20 to-blue-500/10",
    iconColor: "text-sky-400",
  },
  {
    icon: FileCheck,
    title: "Elektron tashxis",
    desc: "Shifokor qabul yakunida tashxis va tavsiyalarni kiritadi, bemor esa ularni o'z kabinetida ko'radi.",
    gradient: "from-violet-500/20 to-purple-500/10",
    iconColor: "text-violet-400",
  },
];

const steps = [
  { n: "01", title: "Ro'yxatdan o'tish", desc: "Bemor akkaunt yaratadi yoki tizimga kiradi" },
  { n: "02", title: "Qabulni band qilish", desc: "Shifokor, sana va vaqt tanlanadi" },
  { n: "03", title: "Talon va tashxis", desc: "Talon yaratiladi, tashxis qabuldan keyin ko'rinadi" },
];

const processRows = [
  { label: "1-qadam", value: "Bemor tizimga kiradi", accent: true },
  { label: "2-qadam", value: "Shifokor va vaqt tanlanadi" },
  { label: "3-qadam", value: "Elektron talon yaratiladi" },
  { label: "4-qadam", value: "Qabul shifokor panelida ko'rinadi" },
  { label: "5-qadam", value: "Tashxis bemor kabinetiga tushadi" },
];

export default function LandingPage() {
  const [stats, setStats] = useState<LandingStats | null>(null);
  const [statsError, setStatsError] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    statsService.dashboard()
      .then((data) => {
        setStats(data);
        setStatsError(false);
      })
      .catch(() => {
        setStats(null);
        setStatsError(true);
      });
  }, []);

  const publicStats = [
    { value: stats?.doctors, label: "Shifokorlar" },
    { value: stats?.patients, label: "Bemorlar" },
    { value: stats?.today, label: "Bugungi qabullar" },
    { value: stats?.pending, label: "Kutilayotgan qabullar" },
  ];

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);

    try {
      await contactService.send(contactForm);
      setContactForm({ name: "", email: "", message: "" });
      toast.success("Xabaringiz adminga yuborildi");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Xabar yuborilmadi");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#0A0F1A]">
      <section id="home" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-[#0E7C5A] opacity-10 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#00E5A0] opacity-5 blur-[100px]" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="animate-fadeUp">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00E5A0]/20 bg-[#00E5A0]/5 px-4 py-1.5 text-xs font-semibold text-[#00E5A0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0] animate-pulse" />
                Tibbiy qabul boshqaruv tizimi
              </div>
              <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#F0F6FF] md:text-6xl" style={{ fontFamily: "Sora, sans-serif" }}>
                Qabul jarayoni<br />
                <span className="bg-gradient-to-r from-[#00E5A0] to-[#12A478] bg-clip-text text-transparent">
                  bir tizimda
                </span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-[#8FA8C8]">
                Shifokorlar ro'yxati, qabul vaqtlari, elektron talonlar va tashxislar bitta platformada boshqariladi.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/register">
                  <Button className="h-12 px-8 text-base">Bepul boshlash</Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" className="h-12 px-8 text-base">Tizimga kirish</Button>
                </Link>
              </div>
              <div className="mt-12 flex flex-wrap gap-8">
                {publicStats.map((item) => (
                  <div key={item.label}>
                    <div className="text-2xl font-bold text-[#F0F6FF]" style={{ fontFamily: "Sora,sans-serif" }}>
                      {statsError ? "-" : item.value ?? "..."}
                    </div>
                    <div className="text-sm text-[#8FA8C8]">{item.label}</div>
                  </div>
                ))}
              </div>
              {statsError && (
                <p className="mt-4 text-sm text-amber-300">
                  Real statistika server ulanmagani uchun hozircha yuklanmadi.
                </p>
              )}
            </div>

            <div className="animate-float">
              <div className="relative rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0F1827] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[#00E5A0]/50 to-transparent" />
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#F0F6FF]">Platforma jarayoni</span>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">Real vaqt</span>
                </div>
                <div className="space-y-3">
                  {processRows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 rounded-xl bg-[#162135] px-4 py-3">
                      <span className="shrink-0 text-xs text-[#8FA8C8]">{row.label}</span>
                      <span className={`text-right text-xs font-semibold ${row.accent ? "text-[#00E5A0]" : "text-[#F0F6FF]"}`}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-[#00E5A0]/20 bg-[#00E5A0]/5 p-3 text-center">
                  <p className="text-xs font-medium text-[#00E5A0]">
                    Talon va tashxis faqat login qilingan bemor kabinetida ko'rsatiladi
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#00E5A0]">Imkoniyatlar</p>
            <h2 className="text-3xl font-bold text-[#F0F6FF] md:text-4xl" style={{ fontFamily: "Sora,sans-serif" }}>
              Qabul24 nimalarni boshqaradi?
            </h2>
            <p className="mt-4 text-[#8FA8C8]">Loyihada mavjud funksiyalar</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, desc, gradient, iconColor }) => (
              <Card key={title} className="group relative overflow-hidden transition-all duration-300 hover:border-[rgba(255,255,255,0.12)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A0F1A]">
                    <Icon className={iconColor} size={22} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-[#F0F6FF]">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#8FA8C8]">{desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#00E5A0]">Jarayon</p>
            <h2 className="text-3xl font-bold text-[#F0F6FF] md:text-4xl" style={{ fontFamily: "Sora,sans-serif" }}>
              Qanday ishlaydi?
            </h2>
          </div>
          <div className="relative grid gap-6 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-[rgba(0,229,160,0.2)] to-transparent md:block" />
            {steps.map(({ n, title, desc }) => (
              <div key={n} className="relative text-center">
                <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[rgba(0,229,160,0.2)] bg-[#0F1827]">
                  <span className="text-lg font-bold text-[#00E5A0]" style={{ fontFamily: "Sora,sans-serif" }}>{n}</span>
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#F0F6FF]">{title}</h3>
                <p className="text-sm text-[#8FA8C8]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[rgba(255,255,255,0.06)] bg-[#0F1827] py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-8 md:grid-cols-3">
            {[
              { icon: Shield, text: "Admin, shifokor va bemor uchun alohida rollar" },
              { icon: TicketCheck, text: "Qabul yaratilganda elektron talon raqami beriladi" },
              { icon: Stethoscope, text: "Shifokor tashxisni qabul yakunida bemorga yuboradi" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0E7C5A]/10">
                  <Icon className="text-[#00E5A0]" size={20} />
                </div>
                <p className="text-sm font-medium text-[#8FA8C8]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20">
        <div className="mx-auto max-w-2xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#00E5A0]">Aloqa</p>
            <h2 className="text-3xl font-bold text-[#F0F6FF] md:text-4xl" style={{ fontFamily: "Sora,sans-serif" }}>
              Bog'laning
            </h2>
            <p className="mt-4 text-[#8FA8C8]">Savollaringiz bo'lsa xabar qoldiring</p>
          </div>
          <Card>
            <form onSubmit={submitContact} className="space-y-5">
              <Field label="Ism">
                <Input
                  placeholder="Ismingizni kiriting"
                  value={contactForm.name}
                  onChange={(event) => setContactForm((form) => ({ ...form, name: event.target.value }))}
                  required
                />
              </Field>
              <Field label="Email">
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={contactForm.email}
                  onChange={(event) => setContactForm((form) => ({ ...form, email: event.target.value }))}
                  required
                />
              </Field>
              <Field label="Xabar">
                <Textarea
                  rows={4}
                  placeholder="Xabaringizni yozing..."
                  value={contactForm.message}
                  onChange={(event) => setContactForm((form) => ({ ...form, message: event.target.value }))}
                  required
                />
              </Field>
              <Button className="h-12 w-full" disabled={sending}>
                <Mail size={16} />
                {sending ? "Yuborilmoqda..." : "Yuborish"}
              </Button>
            </form>
            <div className="flex items-center justify-center gap-2 text-sm text-[#8FA8C8]">
              <Phone size={14} />
              Aloqa ma'lumotlari admin tomonidan sozlanadi
            </div>
          </Card>
        </div>
      </section>

      <footer className="border-t border-[rgba(255,255,255,0.06)] px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 md:flex-row md:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#0E7C5A] to-[#00E5A0]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <span className="font-bold text-[#F0F6FF]">Qabul24</span>
          </div>
          <p className="text-sm text-[#8FA8C8]">2026 Qabul24. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </div>
  );
}
