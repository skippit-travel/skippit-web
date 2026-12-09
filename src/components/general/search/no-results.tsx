const NoResults = ({ label }: { label: string }) => (
  <div className="flex flex-1 items-center justify-center rounded-panel bg-tint px-6 py-16 text-center font-sans">
    <p className="m-0 max-w-sm text-lg text-muted">{label}</p>
  </div>
);

export default NoResults;
