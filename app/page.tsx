// D:\profilex\profilex-fe\app\page.tsx
import { redirect } from 'next/navigation';
import HomePage from './Home/page';

export default function RootPage() {
  return (
    <div>
      <HomePage/>
    </div>
  );
}