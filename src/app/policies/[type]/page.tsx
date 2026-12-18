import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const POLICIES: Record<
  string,
  {
    title: string;
    subtitle: string;
    sections: { heading: string; body: string }[];
  }
> = {
  "lifetime-exchange": {
    title: "Lifetime Exchange & Buyback Policy",
    subtitle: "Unconditional value protection for every Gunvantlal & Sons creation.",
    sections: [
      {
        heading: "100% Gold Exchange Value",
        body: "All BIS 916 (22K) and 750 (18K) gold jewellery purchased from Gunvantlal & Sons qualifies for 100% exchange value on net gold weight at the prevailing Surat market bullion rate on the day of exchange, with zero melting deductions.",
      },
      {
        heading: "Diamond & Solitaire Upgrade",
        body: "IGI and GIA certified natural diamond jewellery receives 100% exchange value (on prevailing diamond rate) or 90% cash buyback when accompanied by the original lab certificate and tax invoice.",
      },
      {
        heading: "Making Charges & GST",
        body: "In accordance with industry standards, making charges and GST paid on the original purchase are not included in exchange or buyback calculations.",
      },
    ],
  },
  "insured-shipping": {
    title: "Insured Shipping & Vault Transit Policy",
    subtitle: "100% transit insurance from our Surat vault to your doorstep.",
    sections: [
      {
        heading: "Complimentary Pan-India Vault Delivery",
        body: "Every online order is shipped complimentary via Sequel Logistics or BlueDart Air Vault in tamper-evident security packaging. All shipments are 100% insured by Gunvantlal & Sons until signed handover.",
      },
      {
        heading: "OTP & Government ID Verification",
        body: "To prevent unauthorized handover, the recipient must present a valid Government Photo ID (Aadhaar / Passport / Driving Licence) and verify the delivery OTP sent to the registered mobile number.",
      },
      {
        heading: "Dispatch Timelines",
        body: "Ready-to-ship pieces dispatch within 24–48 business hours. Made-to-order bridal and bespoke pieces typically ship within 10–21 days after BIS HUID hallmarking.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "How we protect your personal, KYC, and order information.",
    sections: [
      {
        heading: "Data Collection & Purpose",
        body: "We collect only the contact, shipping, and statutory KYC details (such as PAN for orders exceeding ₹2,00,000 under Income Tax Act Rule 114B) required to fulfill your order, insure transit, and issue GST invoices.",
      },
      {
        heading: "PAN & Payment Security",
        body: "PAN numbers are masked at rest, and all card/UPI/netbanking transactions are processed directly by PCI-DSS compliant Razorpay servers. Gunvantlal & Sons never stores your card or UPI credentials.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    subtitle: "Conditions governing purchases from Gunvantlal & Sons.",
    sections: [
      {
        heading: "Live Bullion Pricing & Weight Tolerance",
        body: "Because fine jewellery is handcrafted, final net gold weight may vary by ±0.05g to ±0.15g. Any difference is transparently adjusted prior to dispatch. Online orders are locked at the live metal rate at checkout.",
      },
      {
        heading: "Jurisdiction",
        body: "All transactions are subject to the exclusive jurisdiction of the courts of Surat, Gujarat, India.",
      },
    ],
  },
};

async function PolicyContent({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const policy = POLICIES[type];

  if (!policy) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#064E3B]">
        <ShieldCheck className="h-4 w-4" />
        Patron Assurance
      </div>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1917]">
        {policy.title}
      </h1>
      <p className="mt-2 text-sm text-[#1C1917]/70">{policy.subtitle}</p>

      <div className="mt-10 space-y-6">
        {policy.sections.map((s) => (
          <section key={s.heading} className="border border-[#E6DFD3] bg-white p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              {s.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#1C1917]/80">
              {s.body}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/collections/all"
          className="text-xs font-semibold uppercase tracking-widest text-[#B8860B] hover:underline"
        >
          ← Back to Collections
        </Link>
      </div>
    </div>
  );
}

export default function PolicyPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-14 text-sm text-[#1C1917]/60">
          Loading policy...
        </div>
      }
    >
      <PolicyContent params={params} />
    </Suspense>
  );
}
