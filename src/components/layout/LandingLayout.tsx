import { Link, Outlet } from 'react-router-dom';

export default function LandingLayout() {
  return <>
    <nav className="sticky top-0 z-40 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(10,15,26,0.85)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center">
          <img className="w-[180px] h-[auto]" src="/public/logo.png"/>
        </Link>
        <div className="hidden gap-8 text-sm font-medium text-[#8FA8C8] md:flex">
          <a href="/#home" className="hover:text-[#F0F6FF] transition-colors">Bosh sahifa</a>
          <a href="/#about" className="hover:text-[#F0F6FF] transition-colors">Imkoniyatlar</a>
          <a href="/#contact" className="hover:text-[#F0F6FF] transition-colors">Aloqa</a>
        </div>
        <Link className="rounded-xl bg-gradient-to-r from-[#0E7C5A] to-[#12A478] px-5 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,229,160,0.2)] hover:shadow-[0_0_30px_rgba(0,229,160,0.35)] transition-all duration-200" to="/login">Kirish</Link>
      </div>
    </nav>
    <Outlet />
  </>;
}
