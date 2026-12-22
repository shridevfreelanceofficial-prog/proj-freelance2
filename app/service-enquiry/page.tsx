import React, { Suspense } from "react";
import ServiceEnquiryClient from "@/components/ServiceEnquiryClient";

export default function ServiceEnquiryPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#eef6f5" }} />}>
      <ServiceEnquiryClient />
    </Suspense>
  );
}
