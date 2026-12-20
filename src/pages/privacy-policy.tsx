import Head from 'next/head'
import { Footer } from '@/components/ui/Footer'
import StickyBar from '@/components/ui/Stickybar'

export default function PrivacyPolicyPage() {
    return (
        <>
            <Head>
                <title>Privacy Notice | NutriBlend Health</title>
                <meta
                    name="description"
                    content="Privacy Notice for NutriBlend Health"
                />
            </Head>
            <main className="min-h-screen bg-[#f2eee5] text-stone-950">
                <StickyBar isHome={false} variant="light" />
                <article className="mx-auto max-w-5xl px-6 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-20">
                    <header className="border-b border-stone-900/15 pb-8">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">NutriBlend Health</p>
                        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Privacy Notice</h1>
                    </header>

                    <div className="mt-10 space-y-10 text-[11pt] leading-[1.5]">
                        <p>This notice explains what personal information NutriBlend Health collects when you buy from us or contact us, why we need it, and your rights. Effective from: 22 November 2026</p>

                        <section>
                            <h2 className="text-2xl font-bold">Who we are</h2>
                            <p className="mt-4">Tara International Ltd (company number 15300212), trading as NutriBlend Health, 483 Green Lanes, London N13 4BS, United Kingdom. We decide how your information is used, so we are the “controller”. Contact: <a className="font-semibold underline underline-offset-4" href="mailto:contact@nutriblendhealth.co.uk">contact@nutriblendhealth.co.uk</a>.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Our approach</h2>
                            <ul className="mt-4 list-disc space-y-2 pl-6">
                                <li>We collect only what we need to do what you ask.</li>
                                <li>We do not ask you for health information.</li>
                                <li>We do not sell your personal information.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">What we collect and why</h2>
                            <div className="mt-4 overflow-x-auto">
                                <table className="w-full border-collapse border border-stone-900/30 text-sm sm:text-base">
                                    <thead>
                                        <tr className="bg-[#dce6f5]">
                                            <th className="border border-stone-900/30 p-3 text-left">Purpose</th>
                                            <th className="border border-stone-900/30 p-3 text-left">Information</th>
                                            <th className="border border-stone-900/30 p-3 text-left">Our legal basis</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="border border-stone-900/30 p-3 align-top font-semibold">Taking and delivering your order</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Name, delivery and billing address, email, phone number if you give one, order details</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Contract</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-stone-900/30 p-3 align-top font-semibold">Payment</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Handled by our payment provider. We do not see or store your full card details.</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Contract</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-stone-900/30 p-3 align-top font-semibold">Returns, refunds and customer support</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Your messages, order number, and photos if you send them</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Contract, and our legitimate interest in helping customers</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-stone-900/30 p-3 align-top font-semibold">Product safety reports</td>
                                            <td className="border border-stone-900/30 p-3 align-top">The product, batch number and what you tell us</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Legal obligation and our legitimate interest in product safety</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-stone-900/30 p-3 align-top font-semibold">Accounts and tax</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Order and payment records</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Legal obligation</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-stone-900/30 p-3 align-top font-semibold">Marketing emails, only if you choose to receive them</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Your email address</td>
                                            <td className="border border-stone-900/30 p-3 align-top">Your consent. You can withdraw it at any time.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">If you tell us about a reaction</h2>
                            <p className="mt-4">If you report a reaction to a product, you may give us health information. Please share only what we need to deal with your report. We use it only to look into your report and meet our product safety duties, and we keep it secure.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Who we share it with</h2>
                            <p className="mt-4">We share information only with businesses that help us serve you, and only for that purpose: our website and payment platform, our warehouse and fulfilment partner, delivery carriers, our email provider, and professional advisers such as accountants. They act on our instructions. We may also share information if the law requires it. If a provider handles information outside the UK, we make sure safeguards recognised by UK law are in place.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">How long we keep it</h2>
                            <p className="mt-4">We keep information only as long as we need it for the purpose above, including the time that tax, accounting and product safety law require. We keep marketing details until you unsubscribe.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Your rights</h2>
                            <p className="mt-4">You can ask us to give you a copy of your information, correct it, delete it, restrict how we use it, or move it to another provider. You can object to our use of it, and withdraw consent at any time. Email <a className="font-semibold underline underline-offset-4" href="mailto:contact@nutriblendhealth.co.uk">contact@nutriblendhealth.co.uk</a>. We reply within one month. Some rights apply only in certain situations, and we may need to keep information the law requires us to keep.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Complaints</h2>
                            <p className="mt-4">If you are unhappy with how we use your information, email <a className="font-semibold underline underline-offset-4" href="mailto:contact@nutriblendhealth.co.uk">contact@nutriblendhealth.co.uk</a>. We will acknowledge your complaint within 2 working days, look into it and tell you the outcome. You can also complain to the Information Commissioner’s Office: <a className="font-semibold underline underline-offset-4" href="https://ico.org.uk" target="_blank" rel="noreferrer">ico.org.uk</a> or 0303 123 1113.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Changes to this notice</h2>
                            <p className="mt-4">If we change how we use your information, we will update this notice and its date.</p>
                        </section>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    )
}
