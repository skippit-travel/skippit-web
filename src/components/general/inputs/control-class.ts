export const controlClass = (error?: boolean) =>
  `w-full rounded-control border bg-white px-3.5 font-sans text-base text-body outline-none placeholder:text-muted focus:border-primary focus:ring-3 focus:ring-primary/20 ${error ? 'border-danger' : 'border-line'}`;
