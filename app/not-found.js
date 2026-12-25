import Link from "next/link";
import Header from "./components/header";

export const metadata = { title: "Page not found | Chalo Riders" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap lost">
        <h1>Wrong turn</h1>
        <p>This page doesn&apos;t exist (error 404).</p>
        <Link className="btn btn-dark" href="/">Back to home</Link>
      </main>
    </>
  );
}
