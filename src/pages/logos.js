import WaveWithSail from '../components/logos/WaveWithSail';
import LayoutDefault from '../components/layout/LayoutDefault';
import NewLogoProposals from '../components/logos/NewLogoProposals';
import ModernMinimalistLogos from '../components/logos/ModernMinimalistLogos';
import BalancedMinimalistLogos from '../components/logos/BalancedMinimalistLogos';
import GPTLogos from '../components/logos/GPTLogos';

export default function Home() {
  return (
    <LayoutDefault fullWidth>
      <WaveWithSail />
      <NewLogoProposals />
      <ModernMinimalistLogos />
      <BalancedMinimalistLogos />
      <GPTLogos />
    </LayoutDefault>
  );
}
