import Image from 'next/image';
import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import { useAuthenticated } from 'auth/auth-store';
import useCreateDraftSkipper from 'hooks/listings/use-create-draft-skipper';
import Permission from 'auth/permission';

const POINTS = ['price', 'choice', 'pay'];

const buttonClass =
  'inline-flex cursor-pointer items-center rounded-control bg-white px-5 py-3 font-sans text-[15px] font-semibold text-ink no-underline hover:bg-tint';

const BecomeSkipperBand = () => {
  const { t } = useI18n();
  const { isAuthenticated, authorities } = useAuthenticated();
  const createDraftSkipper = useCreateDraftSkipper();
  if (authorities.includes(Permission.BUSINESS)) return null;
  return (
    <section className="grid bg-ink lg:grid-cols-2">
      <div className="relative min-h-64 lg:min-h-[480px]">
        <Image src="/img/boat.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="px-4 py-12 sm:px-10 lg:px-16 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-white lg:text-4xl">{t('home.join.title')}</h2>
        <p className="mt-4 max-w-md text-white/80">{t('home.join.text')}</p>
        <dl className="mt-8 max-w-lg divide-y divide-white/15 border-y border-white/15">
          {POINTS.map(point => (
            <div key={point} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="font-semibold text-white">{t(`home.join.${point}.title`)}</dt>
              <dd className="m-0 text-white/75">{t(`home.join.${point}.text`)}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          {isAuthenticated ? (
            <button type="button" onClick={createDraftSkipper} className={buttonClass}>
              {t('header.become.skipper')}
            </button>
          ) : (
            <Link href={ROUTES.REGISTER_SKIPPER} className={buttonClass}>
              {t('header.become.skipper')}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default BecomeSkipperBand;
