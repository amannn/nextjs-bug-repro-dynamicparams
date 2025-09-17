import {headers} from 'next/headers';

export function generateStaticParams() {
  return [{locale: 'en'}];
}

export const dynamicParams = false;

export default async function Home({params}: PageProps<'/[locale]'>) {
  const {locale} = await params;
  const list = await headers();

  return (
    <main>
      <div>Hello {locale}!</div>
      <div>{JSON.stringify(list)}</div>
    </main>
  );
}
