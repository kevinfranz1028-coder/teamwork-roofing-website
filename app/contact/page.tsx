'use client'

import { MAPS_URL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/schema'
import ContactForm from '@/components/forms/ContactForm'
import PromiseStrip from '@/components/PromiseStrip'

export default function ContactPage() {
  return (
    <>
      <section className="section-padding border-b border-line">
        <div className="container-custom">
          <h1 className="heading-1 mb-6">Contact Us</h1>
          <p className="mb-12 max-w-2xl text-xl text-steel">
            Call, text, or send us a message — we&apos;re here to help
          </p>

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-10">
              <div>
                <h2 className="heading-4 mb-4">Fastest Response</h2>
                <div className="border-t border-line">
                  <a href={PHONE_TEL} className="flex items-baseline justify-between border-b border-line py-4">
                    <span className="text-paper">Call Us</span>
                    <span className="text-steel">{PHONE_DISPLAY}</span>
                  </a>
                  <a href="sms:+19132779925" className="flex items-baseline justify-between border-b border-line py-4">
                    <span className="text-paper">Text Us</span>
                    <span className="text-steel">{PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>

              <div>
                <h2 className="heading-4 mb-4">Office Location</h2>
                <div className="text-steel">
                  <p>8595 College Blvd</p>
                  <p>Suite 150-J</p>
                  <p>Overland Park, KS 66210</p>
                  <p className="mt-3">
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-paper underline decoration-[#1A6B28] underline-offset-4">
                      Map and directions
                    </a>
                  </p>
                </div>
              </div>

              <div>
                <h2 className="heading-4 mb-4">Service Area</h2>
                <p className="text-steel">Kansas City Metro</p>
                <p className="mt-2 text-sm text-steel-dim">
                  KCK, KCMO, Johnson County, Wyandotte County, Jackson County, and nearby areas in Kansas and Missouri
                </p>
              </div>

              <div>
                <h2 className="heading-4 mb-4">What to Expect</h2>
                <ul className="space-y-3 text-sm text-steel">
                  <li>Response within 24 hours</li>
                  <li>Same-week inspection available</li>
                  <li>No pressure, clear communication</li>
                </ul>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
      <PromiseStrip />
    </>
  )
}
