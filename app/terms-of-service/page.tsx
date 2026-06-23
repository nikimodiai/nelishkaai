import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of Nelishka AI Solutions products and services, including Swarnix.",
  alternates: { canonical: "/terms-of-service" },
};

// Swap this when the Terms are published or revised.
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

const PrivacyLink = (
  <a
    href="/privacy-policy"
    className="text-cyan-300 underline underline-offset-2 transition-colors hover:text-cyan-200"
  >
    /privacy-policy
  </a>
);

const sections: Section[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: [
      {
        type: "p",
        text: "By creating an account, accessing, or using any of the Services, you confirm that you have read, understood, and agree to be bound by these Terms and by our Privacy Policy, which is incorporated into these Terms by reference. If you accept these Terms on behalf of a business or other legal entity, you confirm that you have the authority to bind that entity, and “you” refers to that entity.",
      },
      {
        type: "p",
        text: "If you do not agree to these Terms, you may not access or use the Services.",
      },
    ],
  },
  {
    id: "definitions",
    title: "2. Definitions",
    body: [
      {
        type: "p",
        text: "In these Terms, unless the context requires otherwise:",
      },
      {
        type: "ul",
        items: [
          <>
            <strong>&ldquo;Services&rdquo;</strong> means the websites, software,
            applications, products, and related services provided by Nelishka,
            including Swarnix and any other Nelishka product.
          </>,
          <>
            <strong>&ldquo;Swarnix&rdquo;</strong> means our AI sales chatbot for
            jewellery store owners, deployed on WhatsApp, website chat, and
            automated Facebook Messenger or Instagram chat, together with its
            inventory module, as described in Section 4.
          </>,
          <>
            <strong>&ldquo;Account Holder&rdquo;</strong> means the business or
            individual that registers for an account and is responsible for that
            account. For Swarnix, the Account Holder is the jewellery store owner
            or operator.
          </>,
          <>
            <strong>&ldquo;User&rdquo;</strong> means any person who accesses or
            uses the Services, including an Account Holder and its authorised
            personnel.
          </>,
          <>
            <strong>&ldquo;End Customer&rdquo;</strong> means a person who
            interacts with a Swarnix chatbot operated for or by an Account Holder,
            such as a shopper messaging the chatbot on WhatsApp, an Account
            Holder&rsquo;s website chat widget, or an automated chatbot on
            Facebook Messenger or Instagram.
          </>,
          <>
            <strong>&ldquo;Inventory Data&rdquo;</strong> means the jewellery
            product information that an Account Holder or its Users upload to
            the Services, including descriptions, pricing, images, and stock
            information.
          </>,
          <>
            <strong>&ldquo;End Customer Data&rdquo;</strong> means personal data
            about an End Customer that the Account Holder or its Users upload,
            provide, or generate through the Services, including an End
            Customer&rsquo;s name, WhatsApp number, social media handle, and
            conversation or chat history.
          </>,
          <>
            <strong>&ldquo;Content&rdquo;</strong> means any text, images, data,
            or other material made available through the Services, whether by us,
            by you, or by a third party.
          </>,
        ],
      },
    ],
  },
  {
    id: "eligibility",
    title: "3. Eligibility and Account Registration",
    body: [
      {
        type: "p",
        text: "To use the Services, you must be at least 18 years of age and capable of forming a binding contract under applicable law. The Services are intended for business use by the Account Holder.",
      },
      {
        type: "p",
        text: (
          <>
            When you register, you agree to provide accurate, current, and
            complete information and to keep it updated. You are responsible for
            safeguarding your account credentials and for all activity that occurs
            under your account. You must notify us promptly at{" "}
            <span className="whitespace-nowrap">support@nelishkaai.in</span> if you
            become aware of any unauthorised use of your account.
          </>
        ),
      },
      {
        type: "p",
        text: "We may refuse registration, or suspend or close an account, where we reasonably believe these Terms have been breached or where required by law.",
      },
    ],
  },
  {
    id: "services",
    title: "4. Description of Services",
    body: [
      {
        type: "p",
        text: "Nelishka provides AI software products to customers worldwide. The Services are operated from India.",
      },
      {
        type: "p",
        text: (
          <>
            <strong>Swarnix</strong> is an AI sales assistant that operates
            across WhatsApp, website chat, and automated Facebook Messenger or
            Instagram chat. It is made up of two main parts:
          </>
        ),
      },
      {
        type: "ul",
        items: [
          <>
            <strong>The AI chat agent</strong>, which responds to messages from
            End Customers on WhatsApp, an Account Holder&rsquo;s website chat
            widget, or an automated Facebook Messenger or Instagram chatbot, on
            behalf of the Account Holder, answers questions about products, and
            assists with sales-related conversations.
          </>,
          <>
            <strong>The inventory module</strong>, where the Account Holder
            uploads and manages product information, including descriptions,
            pricing, images, and stock levels. The AI agent draws on this
            information when responding to End Customers.
          </>,
        ],
      },
      {
        type: "p",
        text: "We may add, change, or remove features of the Services over time. We may also introduce additional Nelishka products, which will be governed by these Terms unless we provide separate terms for them.",
      },
    ],
  },
  {
    id: "acceptable-use",
    title: "5. Acceptable Use and Prohibited Conduct",
    body: [
      {
        type: "p",
        text: "You agree to use the Services only for lawful purposes and in line with these Terms. You must not:",
      },
      {
        type: "ul",
        items: [
          "Use the Services in violation of any applicable law, including the Information Technology Act, 2000, or the Digital Personal Data Protection Act, 2023;",
          "Upload or transmit any Content that is unlawful, infringing, defamatory, obscene, fraudulent, or that you do not have the right to share;",
          "Misrepresent the nature, origin, price, or quality of products in a way that is deceptive or unlawful;",
          "Use the Services to send spam, or to message End Customers without a lawful basis or in breach of WhatsApp's, Meta's, or any other connected platform's policies;",
          "Attempt to gain unauthorised access to the Services, other accounts, or our systems;",
          "Interfere with or disrupt the integrity or performance of the Services;",
          "Reverse engineer, decompile, or attempt to extract the source code of the Services, except to the extent this restriction is prohibited by law;",
          "Use the Services to build a competing product, or resell or sublicense the Services without our written permission.",
        ],
      },
      {
        type: "p",
        text: "You are responsible for ensuring that your Users and your use of the Services comply with this Section.",
      },
    ],
  },
  {
    id: "ai-terms",
    title: "6. AI-Specific Terms",
    body: [
      {
        type: "p",
        text: "The Services use artificial intelligence to generate responses and other outputs. You acknowledge and agree that:",
      },
      {
        type: "ul",
        items: [
          <>
            <strong>AI outputs may be inaccurate, incomplete, or out of date.</strong>{" "}
            We do not guarantee that any output produced by the Services,
            including responses sent by the Swarnix chatbot, is correct,
            complete, or suitable for any particular purpose.
          </>,
          <>
            <strong>Outputs are not professional advice.</strong> Nothing
            produced by the Services is legal, financial, valuation, or other
            professional advice.
          </>,
          <>
            <strong>You remain responsible for what your chatbot communicates.</strong>{" "}
            The Account Holder is responsible for the messages the Swarnix agent
            sends to its End Customers, including any statements about price,
            availability, product quality, or terms of sale. You should
            configure, review, and supervise the chatbot accordingly.
          </>,
          <>
            <strong>You are responsible for the accuracy of your inventory and pricing.</strong>{" "}
            The chatbot relies on the Inventory Data you provide. You are
            responsible for keeping product descriptions, pricing, images, and
            stock information accurate and up to date, and for verifying any
            output before relying on it commercially.
          </>,
        ],
      },
      {
        type: "p",
        text: "You agree not to rely on any AI output as the sole basis for a decision where an error could cause loss or harm without independent verification.",
      },
    ],
  },
  {
    id: "customer-data",
    title: "7. Inventory Data and End Customer Data",
    body: [
      {
        type: "p",
        text: "As between you and Nelishka, the Account Holder owns the Inventory Data it uploads to the Services. We do not claim ownership of your Inventory Data.",
      },
      {
        type: "p",
        text: "You grant Nelishka a non-exclusive, worldwide, royalty-free licence to host, store, process, transmit, display, and otherwise use the Inventory Data and End Customer Data solely as needed to operate, maintain, secure, and improve the Services for you, and as permitted by our Privacy Policy. This licence ends when the relevant data is deleted from the Services, except for copies retained as required by law or kept in routine backups for a limited period.",
      },
      {
        type: "p",
        text: "You are responsible for the Inventory Data you provide. You confirm that you have the rights and permissions needed to upload it and to allow us to process it for the purposes above, and that it does not infringe the rights of any third party.",
      },
      {
        type: "p",
        text: "End Customer Data is personal data belonging to a third party, not to the Account Holder. The Account Holder uploads, provides, or generates End Customer Data through the Services — for example, an End Customer's WhatsApp number or chat history — in the course of operating its Swarnix chatbot. You confirm that you have a lawful basis to provide and process this data and that doing so complies with applicable law, including the Digital Personal Data Protection Act, 2023. End Customer Data is handled as described in our Privacy Policy.",
      },
    ],
  },
  {
    id: "third-party",
    title: "8. Third-Party Services",
    body: [
      {
        type: "p",
        text: "The Services depend on third-party platforms and providers, including WhatsApp, Facebook Messenger, and Instagram (each operated by Meta), website chat widget providers, and hosting and infrastructure providers for delivery of the Services.",
      },
      {
        type: "p",
        text: "Your use of WhatsApp and other third-party services is subject to the terms and policies of those third parties. We do not control these third parties and are not responsible for their acts, omissions, availability, or changes to their services or policies. Outages, suspensions, restrictions, pricing changes, or discontinuation by a third party may affect or interrupt the Services, and we are not liable for any resulting loss. If a third party changes or withdraws a service we depend on, we may modify or discontinue affected features.",
      },
    ],
  },
  {
    id: "intellectual-property",
    title: "9. Intellectual Property",
    body: [
      {
        type: "p",
        text: "The Services, including all software, platforms, designs, text, graphics, and the Swarnix name and branding, and all related intellectual property rights, are owned by Nelishka or its licensors. Except for the limited rights expressly granted to you in these Terms, nothing here transfers any intellectual property right to you.",
      },
      {
        type: "p",
        text: "We grant you a limited, non-exclusive, non-transferable, revocable right to access and use the Services for your internal business purposes during the term of your subscription, subject to these Terms.",
      },
      {
        type: "p",
        text: "You may not use our names, logos, or trademarks without our prior written consent.",
      },
    ],
  },
  {
    id: "fees",
    title: "10. Fees, Subscription, and Payment",
    body: [
      {
        type: "p",
        text: (
          <>
            Access to some or all of the Services may require payment of fees. The
            applicable fees, billing cycle, and payment terms are as set out in
            your order, subscription plan, or a separate written agreement with
            us. <span className="whitespace-nowrap"></span>
          </>
        ),
      },
      { type: "p", text: "Unless stated otherwise:" },
      {
        type: "ul",
        items: [
          "Fees are stated exclusive of applicable taxes and GST, which you are responsible for paying where applicable;",
          "Fees are payable in advance for each billing period;",
          "We may change our fees on prior notice, with changes taking effect from your next billing period;",
          "Failure to pay fees when due may result in suspension or termination of the Services.",
        ],
      },
      {
        type: "p",
        text: (
          <>
            Refund terms, if any, will be as stated in your subscription plan or
            order. <span className="whitespace-nowrap"></span>
          </>
        ),
      },
    ],
  },
  {
    id: "warranties",
    title: "11. Warranties and Disclaimers",
    body: [
      {
        type: "p",
        text: (
          <>
            The Services are provided <strong>&ldquo;as is&rdquo;</strong> and{" "}
            <strong>&ldquo;as available&rdquo;</strong>, without warranties of any
            kind, whether express, implied, or statutory, to the maximum extent
            permitted by law. We do not warrant that the Services will be
            uninterrupted, error-free, secure, or free from harmful components, or
            that any output will be accurate or meet your requirements.
          </>
        ),
      },
      {
        type: "p",
        text: "To the extent any warranty cannot be excluded under applicable law, it is limited to the minimum extent permitted by that law.",
      },
    ],
  },
  {
    id: "liability",
    title: "12. Limitation of Liability",
    body: [
      { type: "p", text: "To the maximum extent permitted by applicable law:" },
      {
        type: "ul",
        items: [
          "Nelishka will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of profits, revenue, goodwill, data, or business opportunity, arising out of or relating to the Services or these Terms, even if advised of the possibility of such damages.",
          <>
            Nelishka&rsquo;s total aggregate liability arising out of or relating
            to the Services or these Terms will not exceed the total amount of
            fees actually paid by you to Nelishka for the Services in the{" "}
            <span className="whitespace-nowrap">Three (3)</span> months
            immediately preceding the event giving rise to the claim. Where no
            fees have been paid, our aggregate liability will not exceed{" "}
            <span className="whitespace-nowrap">₹10,000</span>.
          </>,
        ],
      },
      {
        type: "p",
        text: "Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable Indian law.",
      },
    ],
  },
  {
    id: "indemnification",
    title: "13. Indemnification",
    body: [
      {
        type: "p",
        text: "You agree to indemnify and hold harmless Nelishka and its directors, officers, employees, and agents from and against any claims, liabilities, damages, losses, and reasonable expenses, including legal fees, arising out of or related to: (a) your Inventory Data, End Customer Data, or Content; (b) your use of the Services in breach of these Terms or applicable law; (c) the messages or representations made by your Swarnix chatbot to End Customers; or (d) your infringement of the rights of any third party.",
      },
    ],
  },
  {
    id: "termination",
    title: "14. Term, Suspension, and Termination",
    body: [
      {
        type: "p",
        text: "These Terms apply for as long as you use the Services or hold an account.",
      },
      {
        type: "p",
        text: "We may suspend or terminate your access to the Services, in whole or in part, with or without notice, if you breach these Terms, if required by law, if continued provision poses a security or legal risk, or if a third party we depend on withdraws a service. Where reasonable, we will give you notice and an opportunity to resolve the issue.",
      },
      {
        type: "p",
        text: "You may stop using the Services and close your account at any time, subject to any committed subscription term.",
      },
      {
        type: "p",
        text: "On termination, your right to use the Services ends. Sections that by their nature should survive termination — including those on intellectual property, disclaimers, limitation of liability, indemnification, and governing law — will survive. We will handle Inventory Data and End Customer Data after termination as described in our Privacy Policy.",
      },
    ],
  },
  {
    id: "modifications",
    title: "15. Modifications to the Services and to These Terms",
    body: [
      {
        type: "p",
        text: "We may modify the Services from time to time, including adding or removing features.",
      },
      {
        type: "p",
        text: "We may also update these Terms. When we make material changes, we will update the “Last updated” date above and, where appropriate, provide notice through the Services or by other reasonable means. Your continued use of the Services after the changes take effect means you accept the updated Terms. If you do not agree, you must stop using the Services.",
      },
    ],
  },
  {
    id: "privacy",
    title: "16. Privacy",
    body: [
      {
        type: "p",
        text: (
          <>
            Our collection and use of personal data is governed by our{" "}
            <strong>Privacy Policy</strong>, available at {PrivacyLink}, which is
            incorporated into these Terms by reference. The Privacy Policy
            explains how we handle personal data in line with the Digital Personal
            Data Protection Act, 2023, and other applicable law. Please review it
            carefully. By using the Services, you agree to the practices described
            in the Privacy Policy.
          </>
        ),
      },
    ],
  },
  {
    id: "force-majeure",
    title: "17. Force Majeure",
    body: [
      {
        type: "p",
        text: "We are not liable for any failure or delay in performing our obligations where the failure or delay results from causes beyond our reasonable control, including acts of God, natural disasters, epidemics, war, civil unrest, government action, power or internet failures, or the acts, outages, or policy changes of third-party providers such as WhatsApp, Meta (including Facebook Messenger and Instagram), website chat widget providers, or hosting providers.",
      },
    ],
  },
  {
    id: "governing-law",
    title: "18. Governing Law and Dispute Resolution",
    body: [
      {
        type: "p",
        text: "These Terms are governed by and construed in accordance with the laws of India, without regard to conflict-of-law rules.",
      },
      {
        type: "p",
        text: "Subject to applicable law, the courts at Mumbai, Maharashtra, India shall have exclusive jurisdiction over any dispute arising out of or relating to these Terms or the Services. The parties will first attempt to resolve any dispute amicably through good-faith discussions before commencing proceedings.",
      },
    ],
  },
  {
    id: "grievance",
    title: "19. Grievance Officer and Contact",
    body: [
      {
        type: "p",
        text: "In accordance with the Information Technology Act, 2000, and the rules made under it, the details of our Grievance Officer are below. You may contact the Grievance Officer for any complaint or concern about the Services or any Content.",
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
            <strong>Address:</strong>{" "}
            <span className="whitespace-nowrap">1503/04, Rejoice, Citi of Joy, J.S.D. Road, Mulund West</span>,
            Mumbai, Maharashtra, India 400080.
          </>,
          <>
            <strong>Response timeline:</strong> We will acknowledge a complaint
            within{" "}
            <span className="whitespace-nowrap">24-48 hours</span>{" "}
            and aim to resolve it within{" "}
            <span className="whitespace-nowrap">7-10 working days</span> of
            receipt, or within the period required by applicable law.
          </>,
        ],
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
    id: "miscellaneous",
    title: "20. Miscellaneous",
    body: [
      {
        type: "ul",
        items: [
          <>
            <strong>Severability.</strong> If any provision of these Terms is held
            to be invalid or unenforceable, the remaining provisions will continue
            in full force, and the invalid provision will be modified to the
            minimum extent needed to make it enforceable.
          </>,
          <>
            <strong>Entire agreement.</strong> These Terms, together with the
            Privacy Policy and any order or subscription terms, are the entire
            agreement between you and Nelishka regarding the Services and supersede
            any prior understanding on that subject.
          </>,
          <>
            <strong>Assignment.</strong> You may not assign or transfer these Terms
            without our prior written consent. We may assign these Terms in
            connection with a merger, acquisition, or sale of assets, or to an
            affiliate.
          </>,
          <>
            <strong>Waiver.</strong> Our failure to enforce any provision is not a
            waiver of our right to do so later.
          </>,
          <>
            <strong>Notices.</strong> We may give notices through the Services or
            by email to the address linked to your account. You may contact us at{" "}
            <span className="whitespace-nowrap">support@nelishkaai.in</span>.
          </>,
          <>
            <strong>Relationship.</strong> Nothing in these Terms creates a
            partnership, agency, or employment relationship between you and
            Nelishka.
          </>,
        ],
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

export default function TermsOfServicePage() {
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
                  Terms of Service
                </h1>
                <p className="mt-4 text-sm text-ink-400">
                  Last updated: {LAST_UPDATED}
                </p>
                <p className="mt-6 text-base text-ink-200">
                  These Terms of Service (&ldquo;Terms&rdquo;) govern your access
                  to and use of the websites, products, and services provided by
                  Nelishka AI Solutions (&ldquo;Nelishka&rdquo;, &ldquo;we&rdquo;,
                  &ldquo;us&rdquo;, or &ldquo;our&rdquo;), a company based in
                  Mumbai, Maharashtra, India. By accessing or using our Services,
                  you agree to these Terms. If you do not agree, do not use the
                  Services.
                </p>
                <p className="mt-4 text-base text-ink-200">
                  These Terms apply to all products and services offered by
                  Nelishka, including the Swarnix product and any other product or
                  service we may offer now or in the future under the Nelishka AI
                  Solutions name.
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

              <p className="mt-12 border-t border-white/10 pt-8 text-base text-ink-300">
                By using the Services, you acknowledge that you have read and
                agree to these Terms of Service.
              </p>

              <p className="mt-8 text-sm text-ink-400">
                Questions about these Terms? Email us at{" "}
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
