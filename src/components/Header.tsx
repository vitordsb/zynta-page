import Link from "next/link";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="container-x flex items-center justify-center py-7">
        <Link href="/" aria-label="Zynta" className="text-3xl">
          <Logo />
        </Link>
      </div>
    </header>
  );
}
