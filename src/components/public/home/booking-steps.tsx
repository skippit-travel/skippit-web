import useI18n from 'i18n/use-i18n';

const STEPS = [1, 2, 3];

const BookingSteps = () => {
  const { t } = useI18n();
  return (
    <section className="mx-auto w-full max-w-page px-4 py-16 sm:px-6 lg:px-12 lg:py-20">
      <div className="grid gap-10 rounded-3xl bg-tint p-6 sm:p-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">{t('home.steps.title')}</h2>
          <p className="mt-3 text-muted">{t('home.steps.note')}</p>
        </div>
        <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-3">
          {STEPS.map(step => (
            <li key={step} className="flex flex-col items-start">
              <span className="flex size-9 items-center justify-center rounded-full bg-white font-display font-bold text-ink">{step}</span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{t(`home.steps.${step}.title`)}</h3>
              <p className="mt-2 text-[15px] text-muted">{t(`home.steps.${step}.text`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default BookingSteps;
