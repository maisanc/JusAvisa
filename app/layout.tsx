import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className="text-white justify-center flex-col align-middle bg-blue-600/90"
    >
      <body className="">
        <Header />

        <main className="flex-col h-full w-full justify-center ">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
