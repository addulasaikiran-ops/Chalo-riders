"use client";
export default function AdminError({ reset }) {
  return (
    <main className="admin-shell">
      <div className="form-card">
        <h1>That didn&apos;t save</h1>
        <p>Check that the vehicle is available, the dates are not already booked and the phone number is valid. Then try again.</p>
        <button className="btn btn-dark" onClick={reset}>Back to dashboard</button>
      </div>
    </main>
  );
}
