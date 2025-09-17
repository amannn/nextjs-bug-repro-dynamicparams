export function generateStaticParams() {
  return [{locale: 'en'}];
}

export const dynamicParams = false;

export default async function Home({params}: PageProps<'/[locale]'>) {
  const {locale} = await params;

  return (
    <main>
      <div>Hello {locale}!</div>
    </main>
  );
}
