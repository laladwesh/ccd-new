"use client";

import { useEffect } from "react";
import { withBase } from "../../lib/basePath";

// This route was renamed to /placement-procedure (to match /students/internship-procedure).
// Kept here as a redirect, rather than removed, so any existing link to /procedure still works.
export default function ProcedureRedirectPage() {
  useEffect(() => {
    window.location.replace(withBase("/placement-procedure"));
  }, []);

  return (
    <>
      <title>Redirecting… — Centre for Career Development, IIT Guwahati</title>
      <meta name="robots" content="noindex, follow" />
      <section className="section">
        <div className="container">
          <p className="type-body">
            This page has moved to <a href={withBase("/placement-procedure")}>Placement Procedure</a>.
          </p>
        </div>
      </section>
    </>
  );
}
