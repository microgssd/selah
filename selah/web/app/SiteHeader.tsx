import SearchPalette from '@/components/SearchPalette';
import { AppBar, Tabs } from './AppShell';
/** Pages that use the site's header without its Shell get the app's bar and tabs instead. */
export { ThemeButton } from 'real:header';
export default function Header() { return <><AppBar /><Tabs /><SearchPalette translation="kjv" /></>; }
