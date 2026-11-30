import { Accordion } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { BRAND } from '../lib/brand'
import PageHeader from '../components/PageHeader'

const ITEMS: { q: string; a: string }[] = [
  {
    q: 'What is this app?',
    a: `${BRAND} lets you pay in ₦ for real people to do clear jobs (sign up on a link, follow, join a group, install an app…). Other users earn by doing those jobs and uploading proof.`,
  },
  {
    q: 'What is “Real people” vs “Supplier / non-real”?',
    a: 'Real people = users on this app (Earn). Supplier = our partner delivery network with live prices. Use the same Buy screen; pick the class first so you know who delivers.',
  },
  {
    q: 'Is there a signup + deposit package?',
    a: 'No. We only sell clear actions (signups, follows, joins, installs, etc.). Deposit-style products were removed so orders stay simple and fair.',
  },
  {
    q: 'How do I buy?',
    a: 'Open Buy → choose Real or Supplier → category → platform → action → package → pay. Real-people orders go live on Earn after payment and a quick review.',
  },
  {
    q: 'How do I earn?',
    a: 'Open Earn → take a live job → complete it → wait the timer → upload a clear screenshot → get ₦ when approved. Then withdraw or buy airtime under Bills.',
  },
  {
    q: 'Why was my proof rejected?',
    a: 'Usually unclear screenshot, wrong account, self-referral, or task not really done. Read the job text and show the final result clearly.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Real people: depends on package size and how many earners are active (often days, not minutes). Supplier: follows the outside network speed.',
  },
  {
    q: 'What platforms can I order for?',
    a: 'Website links plus Instagram, TikTok, YouTube, Telegram, WhatsApp, Facebook, X, Threads, LinkedIn, apps, Audiomack, Spotify, Discord, and more as listed on Buy.',
  },
  {
    q: 'What about Growth and Bills?',
    a: 'Growth is supplier checkout (wallet). Bills is airtime, data, and power from your balance. Neither replaces Earn jobs.',
  },
  {
    q: 'Is this an investment or loan app?',
    a: 'No. You buy delivery or earn from tasks. No guaranteed returns, no interest product, no debt sales.',
  },
]

export default function Faq() {
  return (
    <div className="page-enter">
      <PageHeader title="FAQ" lead="Short answers — full walkthrough on the Guide page." />
      <Accordion alwaysOpen className="mb-4">
        {ITEMS.map((item, i) => (
          <Accordion.Item eventKey={String(i)} key={item.q}>
            <Accordion.Header>{item.q}</Accordion.Header>
            <Accordion.Body className="small">{item.a}</Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
      <p className="small">
        <Link to="/guide">How it works</Link> · <Link to="/promote">Buy</Link> · <Link to="/earn">Earn</Link> ·{' '}
        <Link to="/support">Support</Link>
      </p>
    </div>
  )
}
