import { Children, Fragment, type ReactNode } from 'react';
import theme from './AboutTheme.module.css';

/**
 * Black (AgenticAiTestingSection) background behind the About-us
 * "Our story" and "Our testing expertise" sections, with a top divider
 * before each section like the other About-us sections.
 */
export default function AboutDarkBand({ children }: { children: ReactNode }) {
  return (
    <div className={`${theme.theme} ${theme.band}`}>
      {Children.toArray(children).map((child, index) => (
        <Fragment key={index}>
          <div className={theme.divider} aria-hidden="true" />
          {child}
        </Fragment>
      ))}
    </div>
  );
}
