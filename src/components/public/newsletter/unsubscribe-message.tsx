import LayoutDefault from 'components/layout/layout-default';

const UnsubscribeMessage = ({ message }: { message: string }) => (
  <LayoutDefault>
    <div className="flex flex-1 items-center justify-center py-16">
      <h1 className="m-0 max-w-xl text-center font-display text-3xl font-semibold tracking-tight text-ink">{message}</h1>
    </div>
  </LayoutDefault>
);

export default UnsubscribeMessage;
