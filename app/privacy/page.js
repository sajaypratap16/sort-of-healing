import Link from 'next/link';

export const metadata = { title: 'Privacy information — Sort of Healing' };

export default function PrivacyPage() {
  return <main className="privacy-page">
    <Link className="wordmark" href="/"><span className="wordmark-dot"/>sort of <i>healing</i></Link>
    <p className="eyebrow">PRIVACY INFORMATION · DRAFT</p>
    <h1>A clear note<br/>about <i>your words.</i></h1>
    <p>This draft describes what this frontend does today. The site owner and clinician must review it and add hosting, operational and legal details before publication.</p>
    <h2>Safe Space</h2>
    <p>Check-in responses and journal text are kept in page memory while the experience is open. This frontend does not send those entries to Prerna, a backend or analytics, and does not write them to browser storage. Closing the experience clears the in-memory entries. You can choose to download a journal note to your own device.</p>
    <p>Browser extensions, shared-device access, operating-system features, network providers and the service hosting this website are outside this page’s control. Do not enter identifying or highly sensitive details.</p>
    <h2>Booking enquiry</h2>
    <p>Enquiry selections remain in page memory until you choose to continue. The planned hand-off opens WhatsApp with your preferred name, session format, concern and selected plan. Contact details have not been configured, so this hand-off is currently unavailable. Safe Space answers and journal entries are never included.</p>
    <h2>What still needs to be added</h2>
    <ul><li>Website host and any service providers that process connection data.</li><li>Whether any analytics, cookies or third-party resources will be used.</li><li>Who receives enquiries, how long they are retained and how deletion requests work.</li><li>Age eligibility, parent/guardian boundaries and applicable privacy obligations.</li><li>Verified contact details for privacy questions.</li></ul>
    <p className="approval-tag">Draft only · Privacy and safeguarding review required before launch</p>
    <Link href="/">← Return to Sort of Healing</Link>
  </main>;
}
