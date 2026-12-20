import Head from 'next/head'
import { Footer } from '@/components/ui/Footer'
import StickyBar from '@/components/ui/Stickybar'

export default function ReturnsAndRefundsPage() {
    return (
        <>
            <Head>
                <title>Returns and Refund Policy | NutriBlend Health</title>
                <meta
                    name="description"
                    content="Returns and Refund Policy for NutriBlend Health"
                />
            </Head>
            <main className="min-h-screen bg-[#f2eee5] text-stone-950">
                <StickyBar isHome={false} variant="light" />
                <article className="mx-auto max-w-5xl px-6 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-20">
                    <header className="border-b border-stone-900/15 pb-8">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">NutriBlend Health</p>
                        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Returns and Refund Policy</h1>
                    </header>

                    <div className="policy-content mt-10 space-y-10 text-[11pt] leading-[1.5]">
                        <p>This policy explains how cancellations, returns, replacements and refunds work for products you buy directly from NutriBlend Health on nutriblendhealth.co.uk for delivery in Great Britain. It does not apply to orders placed on Amazon or other marketplaces, which follow the terms of that marketplace. Nothing in this policy limits your legal rights.</p>
                        <p>Effective from: 22 November 2026</p>

                        <section>
                            <h2 className="text-2xl font-bold">At a glance</h2>
                            <ul className="mt-4 list-disc space-y-2 pl-6">
                                <li>You can cancel any online order within 14 days of receiving it, without giving a reason.</li>
                                <li>We give you longer: return an unopened product within 45 days of delivery.</li>
                                <li>Returns are free. We provide a prepaid return label.</li>
                                <li>We refund within 10 days of receiving your return, to the payment method you used.</li>
                                <li>If something arrives damaged, incorrect or faulty, we will refund or replace it, and often you will not need to send it back.</li>
                                <li>We reply to every message within 2 working days.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Who we are</h2>
                            <div className="mt-4 overflow-x-auto">
                                <table className="w-full border-collapse border border-stone-900/30">
                                    <tbody>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Seller</td><td className="border border-stone-900/30 p-3">Tara International Ltd (company number 15300212), trading as NutriBlend Health</td></tr>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Business and returns address</td><td className="border border-stone-900/30 p-3">483 Green Lanes, London N13 4BS, United Kingdom</td></tr>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Contact</td><td className="border border-stone-900/30 p-3">contact@nutriblendhealth.co.uk</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Cancelling within 14 days (your legal right)</h2>
                            <p className="mt-4">You can tell us you want to cancel within 14 days after the day you receive your order. You do not need to give a reason. After you tell us, you have a further 14 days to send the goods back.</p>
                            <p className="mt-4">To cancel, email us at contact@nutriblendhealth.co.uk or use the cancellation form at the end of this page. Please give us only what we need to find your order.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Our 45-day unopened return promise</h2>
                            <p className="mt-4">In addition to your legal rights, we accept a change-of-mind return requested within 45 days after delivery if the product is unopened, sealed, undamaged and fit to be resold. This promise is extra. It does not replace or reduce your 14-day legal cancellation right.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Sealed products</h2>
                            <p className="mt-4">Our supplements are supplied sealed. Where a product has a seal and cannot be returned once opened for health protection or hygiene reasons, the legal cancellation right may end once the seal is broken. This does not affect your rights if a product is faulty, unsafe, not as described or unfit for its purpose.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">How to make a return</h2>
                            <ol className="mt-4 list-decimal space-y-2 pl-6">
                                <li>Email contact@nutriblendhealth.co.uk with your name, order number, the item you are returning and the reason: cancellation, change of mind, damaged, incorrect or faulty.</li>
                                <li>We will email you a returns reference and a prepaid return label. Please do not send goods to any other address unless we confirm it in writing.</li>
                                <li>Pack the item securely, attach the label and keep your proof of postage. For a legal cancellation, please send the goods back without delay, and within 14 days of telling us.</li>
                                <li>Do not include passwords, card or bank details, National Insurance numbers, dates of birth or medical records.</li>
                            </ol>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Return postage</h2>
                            <p className="mt-4">We pay for returns made under this policy. Please use the prepaid label we send you. If you would like to use a different service, ask us first, because we cannot refund postage you arrange without agreeing it with us.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Refunds</h2>
                            <ul className="mt-4 list-disc space-y-2 pl-6">
                                <li>We refund the price of the product. If you cancel under your legal right, we also refund the standard delivery charge. If you chose a faster delivery option, we refund the standard delivery amount.</li>
                                <li>We refund to the payment method you used, unless you agree otherwise. We do not charge a fee for refunds.</li>
                                <li>We refund within 10 days of receiving your return. In every case, we refund no later than 14 days after we receive the goods or proof that you sent them back, whichever is earlier.</li>
                                <li>For a legal cancellation, we may wait until we have the goods or proof of postage before refunding.</li>
                                <li>Where the law allows, we may reduce a refund if the goods lost value because they were handled more than was needed to check what they are and that they work.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Damaged, incorrect, faulty or not as described</h2>
                            <p className="mt-4">Goods must be of satisfactory quality, fit for their purpose and as described. If something is not right, please tell us as soon as you can. Within 30 days of delivery is best, but your legal rights continue after that.</p>
                            <ul className="mt-4 list-disc space-y-2 pl-6">
                                <li>Send us your order number, the product name, the batch or lot number if you can find it, and a photo of any damage or of the packaging.</li>
                                <li>Within 30 days of delivery, you can choose a refund or a replacement.</li>
                                <li>In many cases you will not need to send the product back. If we ask you to, we will send a prepaid label.</li>
                                <li>Your legal rights: you can normally reject faulty goods within 30 days for a full refund. After that, you are entitled to a repair or replacement, and in some cases a price reduction or refund.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Swapping for a different product</h2>
                            <p className="mt-4">We cannot swap an online order directly. Return the item for a refund under this policy and place a new order for the product you want.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Safety concerns</h2>
                            <p className="mt-4">Do not use a product if its seal or packaging looks damaged or tampered with. If you think a product has caused a reaction or is unsafe, email contact@nutriblendhealth.co.uk with &ldquo;Safety concern&rdquo; in the subject line. We reply on the same working day. Please tell us the product and its batch or lot number. If you stopped using a product because it did not agree with you, we will refund you in full and you do not need to send it back.</p>
                            <p className="mt-4">For urgent symptoms, call NHS 111, or 999 in an emergency. For advice on a health concern, speak to your GP or pharmacist. Please do not send medical records or detailed health information by email.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Delivery problems</h2>
                            <p className="mt-4">We deliver within the time agreed at checkout or, if none was agreed, normally within 30 days. If your order is late, lost, damaged or wrong, contact us and we will put it right as the law requires. The goods remain our responsibility until they are delivered to you or to someone you have named to receive them.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Your personal information</h2>
                            <p className="mt-4">We use only the information we need to find your order, handle your return, make your refund, investigate delivery or quality issues, prevent fraud and meet our legal and accounting duties. For how we use your data and your rights, see our <a className="font-semibold underline underline-offset-4" href="/privacy-policy/">Privacy Notice</a>.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Complaints and your legal rights</h2>
                            <p className="mt-4">If you are not happy, contact us at contact@nutriblendhealth.co.uk. We reply within 2 working days and aim to resolve your concern within 5 working days. If it will take longer, we will tell you why and keep you updated. This policy sits alongside your rights under consumer law and does not limit them.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold">Cancellation form</h2>
                            <p className="mt-4">Use this form only if you want to cancel. You can send the same details by email instead.</p>
                            <div className="mt-4 overflow-x-auto">
                                <table className="w-full border-collapse border border-stone-900/30">
                                    <tbody>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">To</td><td className="border border-stone-900/30 p-3">Tara International Ltd, 483 Green Lanes, London N13 4BS, United Kingdom, contact@nutriblendhealth.co.uk</td></tr>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Notice</td><td className="border border-stone-900/30 p-3">I/We give notice that I/We cancel my/our contract for the sale of the following goods</td></tr>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Goods and order number</td><td className="border border-stone-900/30 p-3">&nbsp;</td></tr>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Ordered on / Received on</td><td className="border border-stone-900/30 p-3">&nbsp;</td></tr>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Your name and address</td><td className="border border-stone-900/30 p-3">&nbsp;</td></tr>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Signature (paper form only)</td><td className="border border-stone-900/30 p-3">&nbsp;</td></tr>
                                        <tr><td className="border border-stone-900/30 p-3 align-top font-bold">Date</td><td className="border border-stone-900/30 p-3">&nbsp;</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    )
}
