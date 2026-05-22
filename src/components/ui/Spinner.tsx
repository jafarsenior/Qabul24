export default function Spinner() {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-[rgba(0,229,160,0.1)]" />
        <div className="absolute inset-0 rounded-full border-2 border-t-[#00E5A0] animate-spin" />
      </div>
    </div>
  );
}
