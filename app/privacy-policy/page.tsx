import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Nelishka AI Solutions collects, uses, shares, and protects personal data across its products and services, including Swarnix on WhatsApp, website chat, and automated Facebook and Instagram chat.",
  alternates: { canonical: "/privacy-policy" },
};

// Swap this when the Policy is published or revised.
const LAST_UPDATED = "2026-06-23";

// Section order drives both the rendered content and the table of contents.
// A non-developer can edit the `title` and `body` text below without touching
// any layout code; keep each `id` stable so existing anchor links keep working.
type Section = {
  id: string;
  title: string;
  /** Each entry is a block of content rendered in order. */
  body: Block[];
};

type Block =
  | { type: "p"; text: React.ReactNode }
  | { type: "ul"; items: React.ReactNode[] };

const TermsLink = (
  <a
    href="/terms-of-service"
    className="text-cyan-300 underline underline-offset-2 transition-colors hover:text-cyan-200"
  >
    /terms-of-service
  </a>
);

const sections: Section[] = [
  {
    id: "introduction",
    title: "1. Introduction and Scope",
    body: [
      {
        type: "p",
        text: "This Privacy Policy explains how Nelishka AI Solutions (“Nelishka”, “we”, “us”, or “our”) collects, uses, shares, and protects personal data when you use our products and services, including Swarnix. It applies to our websites and to all Nelishka products and services.",
      },
      {
        type: "p",
        text: (
          <>
            This Policy works alongside our Terms of Service at {TermsLink}. If
            you do not agree with this Policy, do not use the Services.
          </>
        ),
      },
      { type: "p", text: "This Policy covers two groups of people:" },
      {
        type: "ul",
        items: [
          <>
            <strong>Account Holders</strong> — jewellery store owners and their
            personnel who register for an account and upload inventory data; and
          </>,
          <>
            <strong>End Customers</strong> — people who chat with a Swarnix AI
            agent operated by an Account Holder, whether on WhatsApp, an
            Account Holder&rsquo;s website chat widget, or an automated chatbot
            on Facebook Messenger or Instagram.
          </>,
        ],
      },
      {
        type: "p",
        text: "For data we handle on behalf of an Account Holder (such as End Customer chat data), the Account Holder decides how that data is used in its business. We process that data to operate the Services and as described in this Policy.",
      },
    ],
  },
  {
    id: "who-we-are",
    title: "2. Who We Are",
    body: [
      {
        type: "p",
        text: (
          <>
            Nelishka AI Solutions is a company based in Mumbai, Maharashtra,
            India. For the purposes of the Digital Personal Data Protection Act,
            2023 (the &ldquo;DPDP Act&rdquo;), Nelishka acts as a{" "}
            <strong>Data Fiduciary</strong> in respect of the personal data it
            determines the purpose and means of processing.
          </>
        ),
      },
      {
        type: "p",
        text: "You can reach us using the contact details in the Grievance Officer and Contact section below.",
      },
    ],
  },
  {
    id: "definitions",
    title: "3. Definitions",
    body: [
      {
        type: "ul",
        items: [
          <>
            <strong>&ldquo;DPDP Act&rdquo;</strong> means the Digital Personal
            Data Protection Act, 2023.
          </>,
          <>
            <strong>&ldquo;Personal Data&rdquo;</strong> means any data about an
            individual who is identifiable by or in relation to that data.
          </>,
          <>
            <strong>&ldquo;Data Principal&rdquo;</strong> means the individual to
            whom the Personal Data relates.
          </>,
          <>
            <strong>&ldquo;Data Fiduciary&rdquo;</strong> means the person who,
            alone or with others, determines the purpose and means of processing
            Personal Data.
          </>,
          <>
            <strong>&ldquo;Processing&rdquo;</strong> means any operation
            performed on Personal Data, such as collection, storage, use,
            sharing, or erasure.
          </>,
          <>
            <strong>&ldquo;Account Holder&rdquo;</strong> means the business or
            individual that registers for an account, such as a jewellery store
            owner.
          </>,
          <>
            <strong>&ldquo;End Customer&rdquo;</strong> means a person who
            interacts with a Swarnix chatbot, for example by messaging it on
            WhatsApp, through an Account Holder&rsquo;s website chat widget, or
            through an automated chatbot on Facebook Messenger or Instagram.
          </>,
          <>
            <strong>&ldquo;Services&rdquo;</strong> means the products and
            services provided by Nelishka, including Swarnix.
          </>,
        ],
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "4. Information We Collect",
    body: [
      { type: "p", text: "We collect the following categories of data:" },
      {
        type: "ul",
        items: [
          <>
            <strong>Account and registration data</strong> — name, business name,
            email address, phone number, login credentials, and similar details
            provided by an Account Holder when registering or managing an account.
          </>,
          <>
            <strong>Uploaded inventory data</strong> — jewellery product
            information uploaded by an Account Holder, including descriptions,
            pricing, images, and stock levels. This may, in some cases, contain
            personal data if the Account Holder chooses to include it.
          </>,
          <>
            <strong>End Customer chat data</strong> — messages exchanged with a
            Swarnix AI agent across supported channels (WhatsApp, website chat,
            and automated Facebook Messenger or Instagram chat), contact
            identifiers such as a phone number, profile name, or social
            account handle, and conversation history.
          </>,
          <>
            <strong>Payment-related data</strong> — billing details needed to
            process subscription payments. Card and bank details are handled by
            third-party payment processors; we do not store full card numbers
            ourselves.
          </>,
          <>
            <strong>Technical, usage, and log data</strong> — IP address, device
            and browser information, access times, pages or features used, and
            similar diagnostic and analytics data collected automatically.
          </>,
        ],
      },
      {
        type: "p",
        text: "We do not intentionally collect special or sensitive categories of data beyond what is described above. Account Holders should not upload sensitive personal data into inventory or other fields unless necessary and lawful.",
      },
    ],
  },
  {
    id: "how-we-collect",
    title: "5. How We Collect It",
    body: [
      { type: "p", text: "We collect data in the following ways:" },
      {
        type: "ul",
        items: [
          <>
            <strong>Directly from you</strong> — when an Account Holder registers,
            configures an account, or contacts support.
          </>,
          <>
            <strong>Through uploads</strong> — when an Account Holder uploads
            inventory data to the Services.
          </>,
          <>
            <strong>Through chat message flows</strong> — when an End Customer
            messages a Swarnix agent on WhatsApp, an Account Holder&rsquo;s
            website chat widget, or an automated Facebook Messenger or
            Instagram chatbot, the messages and related identifiers pass
            through the platform so the agent can respond.
          </>,
          <>
            <strong>Automatically</strong> — through logging, cookies, and similar
            technologies when you use our websites or Services, as described in
            the Cookies and Tracking section.
          </>,
        ],
      },
    ],
  },
  {
    id: "how-and-why",
    title: "6. How and Why We Use It (Purposes and Legal Basis)",
    body: [
      { type: "p", text: "We process Personal Data for these purposes:" },
      {
        type: "ul",
        items: [
          "To provide and operate the Services, including running the Swarnix AI chatbot and displaying inventory;",
          "To respond to End Customer messages through the AI agent on behalf of the Account Holder;",
          "To create and manage accounts and authenticate Users;",
          "To provide customer support and respond to requests;",
          "To process payments and manage billing;",
          "To secure the Services, prevent fraud and abuse, and maintain availability;",
          "To maintain, analyse, and improve the Services;",
          "To comply with legal obligations and enforce our Terms of Service.",
        ],
      },
      {
        type: "p",
        text: (
          <>
            <strong>Legal basis under the DPDP Act.</strong> We process Personal
            Data on the basis of consent or for other lawful purposes permitted
            under the DPDP Act. Where consent is the basis, you may withdraw it at
            any time, as described in the Your Rights section; withdrawing consent
            does not affect processing carried out before withdrawal. For End
            Customer data processed through Swarnix, the Account Holder is
            responsible for having a lawful basis to message and engage with its
            End Customers.
          </>
        ),
      },
    ],
  },
  {
    id: "ai-processing",
    title: "7. AI Processing and Automated Outputs",
    body: [
      {
        type: "p",
        text: "The Services use artificial intelligence to generate chatbot responses and other outputs. To do this, the AI agent processes Account Holder inventory data and End Customer chat data to understand a message and produce a relevant response. Outputs may be inaccurate or incomplete, and are governed by the AI terms in our Terms of Service.",
      },
      {
        type: "p",
        text: (
          <>
            <strong>Use of data for model training.</strong> Data is not used for model training or fine-tuning.
          </>
        ),
      },
      {
        type: "p",
        text: "We do not make decisions that produce legal or similarly significant effects about a Data Principal solely through automated processing without a lawful basis.",
      },
    ],
  },
  {
    id: "sharing",
    title: "8. Sharing and Third-Party Sub-Processors",
    body: [
      {
        type: "p",
        text: "We do not sell Personal Data. We share data only as needed to operate the Services or as required by law, with the following categories of recipients:",
      },
      {
        type: "ul",
        items: [
          <>
            <strong>Messaging and chat platforms</strong> — WhatsApp, Facebook
            Messenger, and Instagram (each operated by Meta), and website chat
            widget providers, to send and receive messages through the
            Swarnix agent.{" "}
            <span className="whitespace-nowrap">- Meta Platforms, Inc.</span>
          </>,
          <>
            <strong>Hosting and infrastructure providers</strong> — to host and
            run the Services.{" "}
            <span className="whitespace-nowrap">- Hostinger</span>
          </>,
          <>
            <strong>Payment processors</strong> — to handle subscription payments.{" "}
            <span className="whitespace-nowrap">- Razorpay Payment Solutions Pvt. Ltd.</span>
          </>,
          <>
            <strong>Analytics and diagnostics providers</strong> — to understand
            usage and improve the Services.{" "}
            <span className="whitespace-nowrap">- Google Analytics</span>
          </>,
          <>
            <strong>Professional advisers and authorities</strong> — where
            required by law, regulation, legal process, or to protect our rights,
            users, or the public.
          </>,
        ],
      },
      {
        type: "p",
        text: "These recipients are permitted to process Personal Data only for the purposes we specify and are required to protect it appropriately. Your use of WhatsApp, Facebook Messenger, Instagram, or a website chat widget is also subject to that platform's own privacy terms, which we do not control.",
      },
    ],
  },
  {
    id: "cross-border",
    title: "9. Cross-Border Transfers",
    body: [
      {
        type: "p",
        text: "We operate from India and serve customers worldwide. Personal Data may be processed or stored in India or in other countries where we or our sub-processors operate. Where we transfer Personal Data outside India, we do so in line with the DPDP Act and applicable law, and we take reasonable steps so that the data continues to be protected. By using the Services, you understand that your data may be processed in locations outside your home country.",
      },
    ],
  },
  {
    id: "retention",
    title: "10. Data Retention and Deletion",
    body: [
      {
        type: "p",
        text: (
          <>
            We keep Personal Data only for as long as needed for the purposes
            described in this Policy, to provide the Services, to comply with
            legal obligations, to resolve disputes, and to enforce our agreements.
            Retention periods depend on the type of data and the purpose.{" "}
            <span className="whitespace-nowrap">As a general rule, information is retained for 3 months only.</span>
          </>
        ),
      },
      {
        type: "p",
        text: "When data is no longer needed, we delete or anonymise it. We may retain limited data where required by law or kept in routine backups for a limited period before those backups are overwritten. Account Holders can request deletion of data as described in the Your Rights section; where we process End Customer data on behalf of an Account Holder, deletion requests may be directed to or coordinated with that Account Holder.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "11. Your Rights as a Data Principal",
    body: [
      {
        type: "p",
        text: "Subject to the DPDP Act and applicable law, you have the following rights:",
      },
      {
        type: "ul",
        items: [
          <>
            <strong>Right to access</strong> — to obtain a summary of the Personal
            Data we process about you and the processing activities.
          </>,
          <>
            <strong>Right to correction and completion</strong> — to have
            inaccurate or misleading data corrected, and incomplete data
            completed.
          </>,
          <>
            <strong>Right to updating</strong> — to have your data kept up to
            date.
          </>,
          <>
            <strong>Right to erasure</strong> — to request deletion of your
            Personal Data where it is no longer needed and retention is not
            required by law.
          </>,
          <>
            <strong>Right to grievance redressal</strong> — to raise a complaint
            with our Grievance Officer, as described below.
          </>,
          <>
            <strong>Right to nominate</strong> — to nominate another individual to
            exercise your rights in the event of your death or incapacity.
          </>,
        ],
      },
      {
        type: "p",
        text: "To exercise any of these rights, contact our Grievance Officer using the details in the Grievance Officer and Contact section. We may need to verify your identity before acting on a request. If you are an End Customer, some requests may be handled by the Account Holder whose chatbot you interacted with, and we will assist as appropriate.",
      },
      {
        type: "p",
        text: (
          <>
            <strong>International users.</strong> If you are in a jurisdiction with
            laws such as the EU/UK GDPR or the California Consumer Privacy Act, you
            may have additional rights, such as the right to object to or restrict
            certain processing, data portability, or to opt out of certain
            sharing. We will honour applicable rights to the extent those laws
            apply to our processing of your data. This Policy does not claim full
            compliance with every such law; where a specific law applies, the
            rights it grants will apply.
          </>
        ),
      },
    ],
  },
  {
    id: "cookies",
    title: "12. Cookies and Tracking",
    body: [
      {
        type: "p",
        text: "Our websites and Services may use cookies and similar technologies to keep you signed in, remember preferences, maintain security, and understand usage. You can control cookies through your browser settings; disabling some cookies may affect how the Services work. Where required by law, we will request your consent before placing non-essential cookies.",
      },
    ],
  },
  {
    id: "security",
    title: "13. Data Security",
    body: [
      {
        type: "p",
        text: "We maintain reasonable technical and organisational measures designed to protect Personal Data against unauthorised access, loss, misuse, or alteration, in line with the DPDP Act and the Information Technology Act, 2000. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
      },
      {
        type: "p",
        text: (
          <>
            <strong>Breach notification.</strong> If a personal data breach occurs,
            we will take steps to address it and will notify affected Data
            Principals and the relevant authority, including the Data Protection
            Board of India where required, in the manner and within the timelines
            required by applicable law.
          </>
        ),
      },
    ],
  },
  {
    id: "children",
    title: "14. Children’s Data",
    body: [
      {
        type: "p",
        text: "The Services are a business tool intended for use by businesses and adults. They are not directed at children and are not intended for use by individuals below the age required to consent under applicable law. We do not knowingly collect Personal Data of children. If we learn that we have collected such data without the consent required by law, we will take steps to delete it.",
      },
    ],
  },
  {
    id: "changes",
    title: "15. Changes to This Policy",
    body: [
      {
        type: "p",
        text: "We may update this Policy from time to time. When we make material changes, we will update the “Last updated” date above and, where appropriate, provide notice through the Services or by other reasonable means. Your continued use of the Services after the changes take effect means you accept the updated Policy.",
      },
    ],
  },
  {
    id: "grievance",
    title: "16. Grievance Officer and Contact",
    body: [
      {
        type: "p",
        text: "In accordance with the DPDP Act and the Information Technology Act, 2000, you may contact our Grievance Officer with any question, request, or complaint about your Personal Data or this Policy.",
      },
      {
        type: "ul",
        items: [
          <>
            <strong>Grievance Officer:</strong>{" "}
            <span className="whitespace-nowrap">Vibha Modi</span>
          </>,
          <>
            <strong>Email:</strong>{" "}
            <span className="whitespace-nowrap">modivibha99@gmail.com</span>
          </>,
          <>
            <strong>Data protection contact:</strong>{" "}
            <span className="whitespace-nowrap">Vibha Modi</span>
          </>,
          <>
            <strong>Address:</strong>{" "}
            <span className="whitespace-nowrap">1503/04, Rejoice, Citi of Joy, J.S.D. Road, Mulund West</span>,
            Mumbai, Maharashtra, India 400080
          </>,
          <>
            <strong>Response timeline:</strong> We will acknowledge your request
            within{" "}
            <span className="whitespace-nowrap">24 - 48 hours</span>{" "}
            and aim to respond within{" "}
            <span className="whitespace-nowrap">7-10 working days</span>, or
            within the period required by applicable law.
          </>,
        ],
      },
      {
        type: "p",
        text: (
          <>
            If you are not satisfied with our response, you may escalate your
            complaint to the <strong>Data Protection Board of India</strong> as
            provided under the DPDP Act.
          </>
        ),
      },
      {
        type: "p",
        text: (
          <>
            For general queries, contact us at{" "}
            <span className="whitespace-nowrap">support@nelishkaai.in</span>.
          </>
        ),
      },
      {
        type: "p",
        text: (
          <>
            Company details: Nelishka AI Solutions,{" "}
            <span className="whitespace-nowrap">1503/04, Rejoice, Citi of Joy, J.S.D. Road, Mulund West</span>,
            Mumbai, Maharashtra, India 400080.{" "}
            <span className="whitespace-nowrap">[GST/CIN NUMBER]</span>
          </>
        ),
      },
    ],
  },
  {
    id: "governing-law",
    title: "17. Governing Law and Jurisdiction",
    body: [
      {
        type: "p",
        text: "This Policy is governed by the laws of India. Subject to applicable law, the courts at Mumbai, Maharashtra, India shall have exclusive jurisdiction over any dispute arising out of or relating to this Policy.",
      },
    ],
  },
];

function SectionBody({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === "p") {
          return (
            <p key={i} className="mt-4 text-base text-ink-200">
              {block.text}
            </p>
          );
        }
        return (
          <ul
            key={i}
            className="mt-4 space-y-2.5 pl-5 text-base text-ink-200 marker:text-cyan-400 [list-style-type:disc]"
          >
            {block.items.map((item, j) => (
              <li key={j} className="pl-1.5">
                {item}
              </li>
            ))}
          </ul>
        );
      })}
    </>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Nav />
      <main id="top" className="relative">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
            {/* Sticky table of contents — desktop only */}
            <aside className="hidden lg:block">
              <nav
                aria-label="Table of contents"
                className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2"
              >
                <p className="text-caption font-600 uppercase tracking-[0.14em] text-ink-400">
                  On this page
                </p>
                <ul className="mt-4 space-y-2 border-l border-white/10">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-ink-300 transition-colors hover:border-cyan-400 hover:text-cyan-300"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Body */}
            <article className="max-w-3xl">
              <header>
                <p className="eyebrow">Legal</p>
                <h1 className="mt-4 text-4xl font-700 text-ink-50">
                  Privacy Policy
                </h1>
                <p className="mt-4 text-sm text-ink-400">
                  Last updated: {LAST_UPDATED}
                </p>
                <p className="mt-6 text-base text-ink-200">
                  This Privacy Policy explains how Nelishka AI Solutions collects,
                  uses, shares, and protects personal data when you use our
                  products and services, including Swarnix. Read it alongside our{" "}
                  <a
                    href="/terms-of-service"
                    className="text-cyan-300 underline underline-offset-2 transition-colors hover:text-cyan-200"
                  >
                    Terms of Service
                  </a>
                  .
                </p>
              </header>

              <div className="mt-10 space-y-12">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24"
                  >
                    <h2 className="text-2xl font-600 text-ink-50">
                      {section.title}
                    </h2>
                    <SectionBody blocks={section.body} />
                  </section>
                ))}
              </div>

              <p className="mt-12 border-t border-white/10 pt-8 text-sm text-ink-400">
                Questions about this Policy or your data? Email us at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-cyan-300 underline underline-offset-2 transition-colors hover:text-cyan-200"
                >
                  {site.email}
                </a>
                .
              </p>
            </article>
          </div>
        </div>

        {/* Back to top */}
        <a
          href="#top"
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-navy-900/90 text-ink-100 shadow-card backdrop-blur transition-colors hover:border-cyan-400 hover:text-cyan-300"
          aria-label="Back to top"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </a>
      </main>
      <Footer />
    </>
  );
}
