import { AppBand, AppStrip } from './AppAd';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppStrip />
      <SiteHeader />
      <main id="main">{children}</main>
      <AppBand />
      <SiteFooter />
    </>
  );
}
