import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — BusinessOS",
  description:
    "Read the Terms of Service that govern your use of the BusinessOS app for managing sales, expenses, inventory, customers, and invoices.",
};

const effectiveDate = "November 27, 2026";

export default function BusinessOSTermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-slate-500">Effective: {effectiveDate}</p>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the
        BusinessOS mobile application for Android and iOS (the
        &ldquo;App&rdquo; or &ldquo;Service&rdquo;), operated by Bhizchat Inc
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;). Please
        read them carefully.
      </p>

      <div className="prose-legal mt-10 space-y-10 text-slate-700">
        <section>
          <h2 className="text-xl font-bold text-slate-900">
            1. Acceptance of These Terms &amp; Eligibility
          </h2>
          <p className="mt-3 leading-relaxed">
            By creating an account or using BusinessOS, you agree to be bound
            by these Terms and our{" "}
            <Link
              href="/businessos/privacy-policy"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              Privacy Policy
            </Link>
            . If you do not agree, do not use the App. You must be at least
            18 years old to use BusinessOS. If you use the App on behalf of a
            business, you confirm that you are authorized to accept these
            Terms for that business.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            2. Your Account
          </h2>
          <p className="mt-3 leading-relaxed">
            You agree to provide accurate, current, and complete information
            when registering and to keep it up to date. You are responsible
            for keeping your login credentials and device secure, and for all
            activity that occurs under your account by you or anyone you
            authorize. Notify us promptly at{" "}
            <Link
              href="mailto:victoredochie10@gmail.com?subject=BusinessOS%20Account%20Security"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              victoredochie10@gmail.com
            </Link>{" "}
            if you suspect unauthorized use of your account.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            3. The Service
          </h2>
          <p className="mt-3 leading-relaxed">
            BusinessOS helps you manage your business by recording sales,
            expenses, inventory, customers, payments, and invoices, storing
            receipt images and supporting documents you upload, and answering
            business questions through an AI assistant. The App is a
            record-keeping and productivity tool: it reflects the information
            you and your authorized users enter or confirm, and it may not
            suit every business or satisfy every record-keeping requirement
            that applies to you. Features may change over time as described
            in Section 12.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            4. AI Features &amp; Your Duty to Verify
          </h2>
          <p className="mt-3 leading-relaxed">
            The AI assistant can interpret your messages and photos, extract
            details from receipts and documents, and propose actions such as
            recording a sale or expense. AI outputs may be incomplete,
            outdated, or inaccurate. Before confirming any proposed action,
            you must check the extracted details — including amounts, dates,
            item names, classifications, cost prices, and stock quantities —
            and correct anything that is wrong. Financial transactions are
            recorded only after you confirm them, and you are responsible for
            the accuracy of everything you confirm.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            5. No Professional Advice
          </h2>
          <p className="mt-3 leading-relaxed">
            BusinessOS, including its AI assistant, does not provide
            accounting, bookkeeping, tax, legal, investment, or other
            professional or financial advice. Outputs are for general
            informational purposes only. You remain solely responsible for
            your business records, filings, and compliance with the laws that
            apply to your business, and you should consult a qualified
            professional for advice specific to your situation.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            6. Your Content &amp; Our License
          </h2>
          <p className="mt-3 leading-relaxed">
            You own the business data, receipt images, documents, and other
            content you upload or create in BusinessOS (&ldquo;Your
            Content&rdquo;). You grant us a limited, non-exclusive,
            worldwide, royalty-free license to host, store, process, and
            display Your Content solely to operate, maintain, support, and
            improve the Service as described in our{" "}
            <Link
              href="/businessos/privacy-policy"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              Privacy Policy
            </Link>
            . This license ends when Your Content is deleted from our
            systems, except where limited retention is required by law.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            7. Responsibility for Uploaded Content
          </h2>
          <p className="mt-3 leading-relaxed">
            You are responsible for Your Content. You confirm that you have
            the rights and permissions needed to upload it, including any
            documents belonging to others and any personal information about
            third parties such as customers, suppliers, or employees, and
            that your use of that information in the App complies with
            applicable law.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            8. Acceptable Use
          </h2>
          <p className="mt-3 leading-relaxed">
            You agree not to use BusinessOS to commit fraud, launder money,
            evade taxes, or record transactions you know to be false; upload
            unlawful, infringing, or harmful content; attempt to gain
            unauthorized access to the Service, other users&apos; accounts,
            or our systems; probe, disrupt, overload, or reverse engineer the
            Service; misuse the AI assistant to generate unlawful or abusive
            content; or resell or provide the Service to third parties
            without our permission. We may suspend or terminate accounts that
            violate this section.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            9. Third-Party Services
          </h2>
          <p className="mt-3 leading-relaxed">
            BusinessOS relies on third-party providers to operate: your data
            is stored using Firebase (Google Cloud), and messages and photos
            you send to the AI assistant are processed by our third-party AI
            provider, in each case as described in our{" "}
            <Link
              href="/businessos/privacy-policy"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              Privacy Policy
            </Link>
            . Your download and use of the App through the Apple App Store or
            Google Play is also subject to those stores&apos; terms. We are
            not responsible for third-party services we do not control.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">10. Fees</h2>
          <p className="mt-3 leading-relaxed">
            BusinessOS is currently provided free of charge, with no
            subscriptions or in-app purchases. If we introduce paid features
            in the future, we will tell you the pricing and terms in advance,
            any purchases will follow the applicable app store&apos;s billing
            rules, and nothing will limit mandatory consumer rights you have
            under applicable law. You are responsible for your own network
            and data charges.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            11. Intellectual Property
          </h2>
          <p className="mt-3 leading-relaxed">
            The App, including its software, design, logos, and content we
            provide (excluding Your Content), is owned by Bhizchat Inc or its
            licensors and is protected by intellectual-property laws. We
            grant you a limited, non-exclusive, non-transferable, revocable
            license to use the App for managing your own business in
            accordance with these Terms. You may not copy, modify,
            distribute, sell, or create derivative works from the App except
            as permitted by law.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            12. Availability, Changes &amp; Your Records
          </h2>
          <p className="mt-3 leading-relaxed">
            We work to keep BusinessOS available, but the Service may be
            interrupted for maintenance, updates, technical issues, or events
            beyond our control, and we do not guarantee uninterrupted or
            error-free operation. We may add, change, or remove features, and
            will use reasonable efforts to notify you of changes that
            materially reduce the Service&apos;s core functionality. Because
            BusinessOS may hold records that matter to your business, you
            should keep your own independent copies of important documents
            and records rather than relying on the App as your only store.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            13. Suspension, Termination &amp; Deletion
          </h2>
          <p className="mt-3 leading-relaxed">
            You can stop using BusinessOS at any time and permanently delete
            your account and data from the app via Settings → Delete Account,
            or by following the steps on our{" "}
            <Link
              href="/businessos/delete-account"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              account deletion page
            </Link>
            . We may suspend or terminate your access if you materially
            breach these Terms, if required by law, or if we discontinue the
            Service, and where reasonably possible we will give you notice.
            On deletion, your data is removed as described in our{" "}
            <Link
              href="/businessos/privacy-policy"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              Privacy Policy
            </Link>
            , except where retention is required by law.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            14. Disclaimers &amp; Limitation of Liability
          </h2>
          <p className="mt-3 leading-relaxed">
            To the maximum extent permitted by applicable law, BusinessOS is
            provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
            without warranties of any kind, express or implied, including
            fitness for a particular purpose and accuracy of AI outputs. To
            the same extent, we will not be liable for indirect, incidental,
            consequential, or punitive damages, or for loss of profits,
            revenue, data, or business opportunity, arising from your use of
            or inability to use the Service, and our total liability for all
            claims will not exceed the greater of the amount you paid us for
            the Service in the 12 months before the claim or ₦50,000. Nothing
            in these Terms excludes or limits liability that cannot be
            excluded under applicable law, including mandatory consumer
            rights, or liability for fraud or for death or personal injury
            caused by negligence.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            15. Governing Law &amp; Disputes
          </h2>
          <p className="mt-3 leading-relaxed">
            These Terms are governed by the laws of the Federal Republic of
            Nigeria. If a dispute arises, please contact us first at{" "}
            <Link
              href="mailto:victoredochie10@gmail.com?subject=BusinessOS%20Terms%20of%20Service"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              victoredochie10@gmail.com
            </Link>{" "}
            so we can try to resolve it informally. Disputes that cannot be
            resolved informally are subject to the jurisdiction of the courts
            of Nigeria, without prejudice to any mandatory consumer
            protections that entitle you to bring claims in your place of
            residence.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">
            16. Changes to These Terms &amp; Contact
          </h2>
          <p className="mt-3 leading-relaxed">
            We may update these Terms from time to time. If we make material
            changes, we will notify you through the App or by other
            reasonable means before the changes take effect, and the
            &ldquo;Effective&rdquo; date above will be updated. Your
            continued use of BusinessOS after changes take effect means you
            accept the updated Terms. Questions about these Terms? Reach us
            at{" "}
            <Link
              href="mailto:victoredochie10@gmail.com?subject=BusinessOS%20Terms%20of%20Service"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              victoredochie10@gmail.com
            </Link>{" "}
            or visit{" "}
            <Link
              href="/businessos/support"
              className="font-semibold text-[#2F6FE4] hover:text-blue-700"
            >
              BusinessOS Support
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
