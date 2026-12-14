import type { Metadata } from 'next';
import ClientSlider from '@/components/Common/Slider/Slider';
import SectionDivider from '@/components/Common/SectionDivider/SectionDivider';
import classes from './page.module.css';

// Temporary preview page to compare logo-slider background options. Delete when decided.
export const metadata: Metadata = {
  title: 'Logo glow preview',
  robots: { index: false, follow: false },
};

const options = [
  { label: 'Option 1 — Blue-grey card + blue glow (current)', className: '' },
  { label: 'Option 5 — Option 1 glow, deeper blue like Option 2 (black card)', className: classes.deepBlack },
  { label: 'Option 2 — Black card + blue band behind the logo row only', className: classes.band },
  { label: 'Option 3 — Black card + glow rising from the bottom edge', className: classes.rising },
  { label: 'Option 4 — No card, blue glow floating behind the logos', className: classes.noCard },
  { label: 'Option 6 — Option 1 glow, deeper blue on a dark navy card', className: classes.deepNavy },
];

export default function LogoGlowPreviewPage() {
  return (
    <div className={classes.page}>
      {options.map((option, i) => (
        <div key={option.label}>
          {i > 0 && <SectionDivider />}
          <p className={classes.label}>{option.label}</p>
          <div className={option.className}>
            <ClientSlider heading="Trusted by 60+ global teams" />
          </div>
        </div>
      ))}
    </div>
  );
}
