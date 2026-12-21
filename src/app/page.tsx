import { Kanit } from 'next/font/google'
import { CreatorHome } from '@/components/creator/CreatorHome'
import { certifications, education, profile, topSkills } from '@/lib/data'
import '@/components/creator/creator.css'

const kanit = Kanit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

/** Tells search engines this site and your LinkedIn/GitHub profiles belong to the same person. */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Software Engineer',
  description: profile.tagline,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Capital University of Science & Technology' },
  worksFor: [
    { '@type': 'Organization', name: "Mile Maker's LLC" },
    { '@type': 'Organization', name: 'NDS Technologies' },
  ],
  knowsAbout: [...topSkills],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: education.degree,
      credentialCategory: 'degree',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Capital University of Science & Technology' },
    },
    ...certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.title,
      credentialCategory: 'certificate',
      recognizedBy: { '@type': 'Organization', name: cert.issuer },
      ...(cert.verifyUrl ? { url: cert.verifyUrl } : {}),
    })),
  ],
  sameAs: [profile.linkedIn, profile.github],
}

/** New homepage. The previous design lives on at /classic. */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <CreatorHome fontClassName={kanit.className} />
    </>
  )
}
