import { ReactNode } from 'react';

type Props = { facts: { label: string; value?: ReactNode }[] };

const FactList = ({ facts }: Props) => (
  <dl className="m-0 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
    {facts.filter(fact => fact.value).map(fact => (
      <div key={fact.label}>
        <dt className="text-sm text-muted">{fact.label}</dt>
        <dd className="m-0 mt-0.5 text-base font-medium text-ink">{fact.value}</dd>
      </div>
    ))}
  </dl>
);

export default FactList;
