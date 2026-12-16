import useI18n from 'i18n/use-i18n';
import ProductSection from 'components/public/product/product-section';
import type { YachtDef } from 'utils/shapes/product/yacht-shape';

const YachtSpecifications = ({ data }: { data: YachtDef }) => {
  const { t, locale } = useI18n();
  const measure = (value: number | undefined, unit: string) => (value ? `${value.toLocaleString(locale)} ${unit}` : undefined);
  const length = measure(data.model?.length, 'm');
  const model = [data.model?.builder?.name, data.model?.name].filter(Boolean).join(' ');
  const specs = [
    { label: t('yacht.spec.beam'), value: measure(data.model?.beam, 'm') },
    { label: t('yacht.spec.draught'), value: measure(data.draught, 'm') },
    { label: t('yacht.spec.engine'), value: measure(data.enginePower, 'hp') },
    { label: t('yacht.spec.fuel'), value: measure(data.fuelTank, 'L') },
    { label: t('yacht.spec.water'), value: measure(data.waterTank, 'L') },
    { label: t('yacht.spec.sail'), value: data.sailType?.name },
  ].filter(spec => spec.value);
  if (!model && !length && !specs.length) return null;

  return (
    <ProductSection title={t('yacht.specifications')}>
      <dl className="grid grid-cols-2 gap-5 sm:grid-cols-3">
        {(length || model) && (
          <div className="relative col-span-full flex min-h-36 flex-col justify-center overflow-hidden rounded-2xl bg-linear-to-br from-tint/60 to-tint-strong py-6 pr-[47%] pl-5 text-ink sm:min-h-44 sm:pl-8">
            <svg
              viewBox="0 0 310 180"
              aria-hidden="true"
              className="absolute right-0 bottom-0 h-full w-[52%] text-ink/80"
              preserveAspectRatio="xMidYMax meet"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
                <circle cx="185" cy="93" r="77" className="stroke-focus/20" strokeDasharray="2 6" />
                <circle cx="74" cy="75" r="24" className="fill-white/80 stroke-none" />
                <path d="M149 11v122M147 20 64 132M151 22l98 106" />
                <path d="M143 19Q118 55 95 111L143 115ZM155 31Q175 67 160 119L233 111Q212 74 155 31Z" className="fill-white" />
                <path d="m105 133 18-11h54l17 9M131 127h8m7 0h8m7 0h8M78 132v-9h23v10" />
                <path d="M54 132Q163 138 256 126L228 147H77Q62 142 54 132Z" className="fill-white" />
                <path d="M65 138Q153 143 242 135M94 144h121" />
                {[0, 9, 18].map(y => (
                  <path key={y} transform={`translate(${y - 10} ${y})`} d="M0 148q33-5 72-1t83 0t83 0t83 0" className="stroke-focus/50" />
                ))}
              </g>
            </svg>
            {model && <div className="mb-1 text-[15px] font-bold">{model}</div>}
            {length && (
              <>
                <dt className="text-sm text-muted">{t('yacht.spec.length')}</dt>
                <dd className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{length}</dd>
              </>
            )}
          </div>
        )}
        {specs.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 text-base font-bold text-ink sm:text-lg">{value}</dd>
          </div>
        ))}
      </dl>
    </ProductSection>
  );
};

export default YachtSpecifications;
