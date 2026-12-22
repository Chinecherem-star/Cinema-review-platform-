export default function Notice({ text }: { text: string }) {
  return <p className="mx-auto max-w-7xl px-4 py-16 text-center text-white/60">{text}</p>;
}
