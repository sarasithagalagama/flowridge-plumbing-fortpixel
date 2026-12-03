import React from "react";
import type { Metadata } from "next";
import { RequestSummaryClient } from "@/components/booking/RequestSummaryClient";

export const metadata: Metadata = {
  title: "Service Request Summary",
  description: "Review and print your locally generated FLOWRIDGE service request summary.",
};

export default function RequestSummaryPage() {
  return (
    <div className="py-12 md:py-16 bg-[#F5F6F8]">
      <div className="container-flowridge">
        <RequestSummaryClient />
      </div>
    </div>
  );
}
