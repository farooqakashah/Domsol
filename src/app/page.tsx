import { redirect } from 'next/navigation';
import { DEFAULT_LOCALE } from '@/lib/constants/nav';

export default function RootPage() {
  redirect(`/${DEFAULT_LOCALE}`);
}
