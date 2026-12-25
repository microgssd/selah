import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
