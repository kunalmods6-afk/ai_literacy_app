// The Alzara wordmark: the name on its own, in the site's one typeface.

export default function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`text-[1.375rem] leading-none font-bold tracking-[-0.035em] text-ink ${className}`}>Alzara</span>;
}
