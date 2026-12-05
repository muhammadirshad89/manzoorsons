"use client";
export default function AdminError({ reset }: { reset: () => void }) {
  return <div className="panel" role="alert"><h1>Something went wrong</h1><p>The data could not be loaded or saved. Check the database connection and that migrations have been applied.</p><button className="abtn" onClick={reset}>Try again</button></div>;
}
