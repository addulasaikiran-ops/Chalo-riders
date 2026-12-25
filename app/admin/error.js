"use client";
export default function AdminError({ reset }) {
  return (
    <main className="admin-shell">
      <div className="form-card">
        <h1>That didn&apos;t save</h1>
        <p>For bookings, check the vehicle, dates and phone number. For prices, fill both boxes with whole rupees, or leave both empty. Then try again.</p>
        <button className="btn btn-dark" onClick={reset}>Back to dashboard</button>
      </div>
    </main>
  );
}
