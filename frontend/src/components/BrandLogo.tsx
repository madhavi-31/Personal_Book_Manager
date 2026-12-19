type BrandLogoProps = {
  compact?: boolean;
};

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-600 text-sm font-bold tracking-wide text-white shadow-sm shadow-indigo-200">
        PBM
      </div>
      {!compact && (
        <div className="leading-tight">
          <p className="font-semibold text-slate-950">Personal Book</p>
          <p className="text-xs font-medium text-emerald-600">Manager</p>
        </div>
      )}
    </div>
  );
}
