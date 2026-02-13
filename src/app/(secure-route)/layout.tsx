import LayoutProvider from "@/components/layout/layout-provider";

export default function SecureLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <LayoutProvider>{children}</LayoutProvider>
    </>
  );
}
