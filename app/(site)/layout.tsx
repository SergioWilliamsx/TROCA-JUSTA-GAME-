import { Rodap } from "../../components/layout/Footer";
import { Navbar } from "../../components/layout/Navbar";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="page-container">
      <Navbar />
      {children}
      <Rodap />
    </div>
  );
}
