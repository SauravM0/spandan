import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'Meet our experienced medical professionals at Spandan Super Speciality Clinic, led by Dr. Pratibha Pawal and Dr. Tukaram Aute.',
}

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
