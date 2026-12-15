import { AyvorLogo } from "@/components/brand/AyvorLogo";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory">
      <div className="flex flex-col items-center gap-6">
        <AyvorLogo variant="descriptor" size="lg" />
        <div className="h-[1.5px] w-36 overflow-hidden rounded-full bg-charcoal/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-terracotta" />
        </div>
        <p className="font-ui text-[11px] uppercase tracking-[0.26em] text-charcoal-soft">
          Engineered for Impact
        </p>
      </div>
    </div>
  );
}
