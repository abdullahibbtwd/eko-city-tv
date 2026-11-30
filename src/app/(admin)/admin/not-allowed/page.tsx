import Link from "next/link";

export default function NotAllowedPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Not allowed</h1>
      <p className="text-muted-foreground">
        You do not have permission to view this page.
      </p>
      <Link href="/admin" className="underline underline-offset-4">
        Back to admin
      </Link>
    </div>
  );
}
