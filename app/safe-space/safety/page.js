import Link from 'next/link';

export const metadata = { title: 'Safety information — Sort of Healing' };

export default function SafetyInformation() {
  return <main className="safety-page">
    <Link href="/" className="wordmark wordmark-space"><span className="wordmark-dot"/>sort of <i>healing</i></Link>
    <div className="safety-art" aria-hidden="true"><span/><i/><b/></div>
    <p className="eyebrow light">SAFETY INFORMATION · REVIEW REQUIRED</p>
    <h1>If you need<br/>help <i>right now.</i></h1>
    <p className="safety-lede">Sort of Healing is not monitored and cannot respond to emergencies. If you or someone else is in immediate danger, contact your local emergency services or someone you trust.</p>
    <div className="safety-status"><strong>Clinician review pending</strong><p>Region-specific emergency contacts, safeguarding guidance and the final response wording have not been approved. This page is an integration placeholder and is not an emergency service.</p></div>
    <div className="safety-actions"><Link href="/">Return to the website <span>↗</span></Link><Link href="/#booking">Explore professional support <span>↗</span></Link></div>
  </main>;
}
