import FrontLayout from '@/layouts/FrontLayout';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react'

const faq = () => {
     const [openFaq, setOpenFaq] = useState<number | null>(0);
        const faqs = [
        [
            'How do I book a service?',
            'Choose a service, provide your Dhaka address and preferred time, then submit your booking request for admin confirmation.',
        ],
        [
            'Can I choose my service provider?',
            'Assignments are managed by the instaSolve admin team to ensure availability and service quality.',
        ],
        [
            'How are prices calculated?',
            'Fixed-price services show a clear amount. Inspection-based services receive a final quotation after the professional assesses the issue.',
        ],
        [
            'How is payment handled?',
            'Cash or recorded online payment details can be shown after the service. Online payment processing will be introduced separately.',
        ],
    ];
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
                            <div className="text-center">
                                <p className="mb-2 text-sm font-bold tracking-[0.18em] text-blue-600 uppercase">
                                    FAQ
                                </p>
                                <h2 className="text-3xl font-bold tracking-tight">
                                    Frequently asked questions
                                </h2>
                            </div>
                            <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-6">
                                {faqs.map(([question, answer], index) => (
                                    <button
                                        key={question}
                                        className="w-full py-5 text-left"
                                        onClick={() =>
                                            setOpenFaq(
                                                openFaq === index ? null : index,
                                            )
                                        }
                                    >
                                        <div className="flex items-center justify-between gap-4 font-semibold">
                                            {question}
                                            <ChevronRight
                                                className={`size-5 shrink-0 transition ${openFaq === index ? 'rotate-90 text-blue-600' : 'text-slate-400'}`}
                                            />
                                        </div>
                                        {openFaq === index && (
                                            <p className="mt-3 pr-8 text-sm leading-7 text-slate-600">
                                                {answer}
                                            </p>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </section>
  )
}


// faq.layout = (page : React.ReactNode) => <FrontLayout children={page} />

export default faq