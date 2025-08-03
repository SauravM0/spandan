import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Spandan Super Speciality Clinic.',
}

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-white leading-relaxed font-roboto">
              Last updated: August 1, 2025
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="prose lg:prose-xl max-w-none text-foreground">
            <p>
              This is a placeholder for your terms of service. You should replace this with your own terms.
            </p>
            <h2>1. Agreement to Terms</h2>
            <p>
              By using our website, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
            </p>
            <h2>2. Intellectual Property Rights</h2>
            <p>
              The content on our website, including text, graphics, images, and other material, is the property of Spandan Super Speciality Clinic and is protected by copyright and other intellectual property laws.
            </p>
            <h2>3. User Representations</h2>
            <p>
              By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Use; (4) you are not a minor in the jurisdiction in which you reside; (5) you will not access the Site through automated or non-human means, whether through a bot, script or otherwise; (6) you will not use the Site for any illegal or unauthorized purpose; and (7) your use of the Site will not violate any applicable law or regulation.
            </p>
            <h2>4. Prohibited Activities</h2>
            <p>
              You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
            </p>
            <h2>5. Term and Termination</h2>
            <p>
              These Terms of Use shall remain in full force and effect while you use the Site. WITHOUT LIMITING ANY OTHER PROVISION OF THESE TERMS OF USE, WE RESERVE THE RIGHT TO, IN OUR SOLE DISCRETION AND WITHOUT NOTICE OR LIABILITY, DENY ACCESS TO AND USE OF THE SITE (INCLUDING BLOCKING CERTAIN IP ADDRESSES), TO ANY PERSON FOR ANY REASON OR FOR NO REASON, INCLUDING WITHOUT LIMITATION FOR BREACH OF ANY REPRESENTATION, WARRANTY, OR COVENANT CONTAINED IN THESE TERMS OF USE OR OF ANY APPLICABLE LAW OR REGULATION.
            </p>
            <h2>6. Governing Law</h2>
            <p>
              These Terms of Use and your use of the Site are governed by and construed in accordance with the laws of India.
            </p>
            <h2>7. Contact Us</h2>
            <p>
              If you have questions or comments about these Terms of Service, please contact us at:
            </p>
            <p>
              Spandan Super Speciality Clinic<br />
              123 Main Street<br />
              Pune, Maharashtra 411001<br />
              India<br />
              info@spandanclinic.com
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
