type Props = {
  title: string;
};

const LayoutTitle = ({ title }: Props) => (
  <h1 className="mb-8 font-display text-4xl font-bold tracking-tight text-ink">{title}</h1>
);

export default LayoutTitle;
