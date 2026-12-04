import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';
import './HelpPage.css';

const CONTACT_EMAIL = 'admin@meduseld.io';
const ISSUES_URL = 'https://github.com/meduseld-io/fellowsync/issues';

const FAQ = [
  {
    q: 'Is FellowSync free?',
    a: (
      <p>
        Yes. FellowSync itself is free and open source. The only thing you pay for is your own
        Spotify Premium subscription, which Spotify requires for any app that controls playback.
      </p>
    ),
  },
  {
    q: 'Do I need Spotify Premium?',
    a: (
      <p>
        Yes, everyone who listens needs Premium. Spotify only lets apps start, pause and seek
        playback on Premium accounts. Free accounts can log in but music won't play for them.
      </p>
    ),
  },
  {
    q: 'Why do I have to make my own Spotify app?',
    a: (
      <p>
        Spotify caps how many people can use a single developer app unless the app goes through
        Spotify's extended approval. To let any group of friends use FellowSync, each group brings
        its own free Spotify app. We call that a <strong>Sync</strong>. Only one person in your
        group has to set it up, and it takes about five minutes.
      </p>
    ),
  },
  {
    q: 'How many people can be in a Sync?',
    a: (
      <p>
        FellowSync has no limit, but Spotify does. A Spotify app in Development Mode only allows
        the people on its User Management list, currently up to 5 users. If your group is bigger,
        split into more than one Sync, or apply for extended quota in the Spotify dashboard.
      </p>
    ),
  },
  {
    q: 'Is my Client Secret safe?',
    a: (
      <p>
        Your Client Secret is encrypted before it's stored and is only used to log your group in
        to Spotify. FellowSync never sees your Spotify password: you sign in on Spotify's own page.
        FellowSync only asks for permission to see and control what's playing and to read your
        playlists.
      </p>
    ),
  },
  {
    q: 'Does it work on my phone?',
    a: (
      <p>
        Yes. Open fellowsync.io in your phone's browser and keep the Spotify app open on the same
        phone. You can also install FellowSync to your home screen: on iPhone use Share, then Add to
        Home Screen; on Android or desktop Chrome use the install option in the browser menu.
      </p>
    ),
  },
  {
    q: 'Can I run my own copy of FellowSync?',
    a: (
      <p>
        Yes, it's open source. The{' '}
        <a href="https://github.com/meduseld-io/fellowsync" target="_blank" rel="noreferrer">GitHub repository</a>{' '}
        has self-hosting guides for Linux, macOS and Windows.
      </p>
    ),
  },
];

const TROUBLESHOOTING = [
  {
    q: 'Spotify says "INVALID_CLIENT: Invalid redirect URI"',
    a: (
      <p>
        The redirect URI in your Spotify app doesn't match exactly. In the Spotify dashboard open
        your app, go to Settings, and make sure the Redirect URIs list contains{' '}
        <code>{`${window.location.origin}/callback`}</code> with no extra slash or spaces. Save,
        then try again.
      </p>
    ),
  },
  {
    q: 'I logged in but get an error, or nothing plays for me',
    a: (
      <>
        <p>
          The Sync owner needs to add you to their Spotify app. In the Spotify dashboard they open
          the app, go to <strong>User Management</strong>, and add your name and the email address
          of your Spotify account. Then log out of FellowSync and log in again.
        </p>
        <p>Also check that your Spotify account is Premium.</p>
      </>
    ),
  },
  {
    q: 'I see a "no device" or "no active device" warning',
    a: (
      <p>
        Spotify needs to be open and awake on one of your devices. Open the Spotify app, play any
        song for a second, then come back to FellowSync and press <strong>Sync!</strong>.
      </p>
    ),
  },
  {
    q: "My music is behind or ahead of everyone else's",
    a: (
      <p>
        Press the <strong>Sync!</strong> button in the room. It jumps your Spotify to the same song
        and position as the room.
      </p>
    ),
  },
  {
    q: 'Music plays on the wrong speaker or TV',
    a: (
      <p>
        FellowSync prefers your phone or computer, but Spotify decides which device is active.
        Start a song on the device you want in Spotify, then press <strong>Sync!</strong>.
      </p>
    ),
  },
  {
    q: '"Sync not found" when joining',
    a: (
      <p>
        Double-check the Sync ID with the person who created it. Click the ID on their lobby page to
        copy it exactly. Empty Syncs are cleaned up automatically, so an old ID may no longer work.
      </p>
    ),
  },
  {
    q: "I can't find the room",
    a: (
      <p>
        Room codes are 6 characters. Rooms are deleted a few minutes after everyone leaves, so ask
        the host for a fresh code or a new share link.
      </p>
    ),
  },
];

function QA({ items }) {
  return (
    <div className="help-qa">
      {items.map(({ q, a }) => (
        <details key={q}>
          <summary>{q}</summary>
          <div className="help-qa-body">{a}</div>
        </details>
      ))}
    </div>
  );
}

export default function HelpPage() {
  const { user } = useAuth();
  const { hash } = useLocation();

  useEffect(() => { document.title = 'FellowSync - Help & FAQ'; }, []);

  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
  }, [hash]);

  return (
    <div className="help-page">
      <header className="help-header">
        <Link to="/" className="help-home">
          <img src="/logo.png" alt="" />
          <span>Fellow<span style={{ color: 'var(--fella-color)' }}>Sync</span></span>
        </Link>
        <Link to={user ? '/lobby' : '/'} className="btn-spotify help-cta">
          {user ? 'Back to lobby' : 'Get started'}
        </Link>
      </header>

      <main className="help-main">
        <section className="help-hero">
          <h1>Listen to Spotify together, in sync</h1>
          <p>
            FellowSync puts you and your friends in a shared listening room. Everyone adds songs to
            one queue, and FellowSync keeps every person's own Spotify playing the same track at the
            same moment, wherever they are.
          </p>
        </section>

        <nav className="help-toc" aria-label="On this page">
          <a href="#need">What you need</a>
          <a href="#start">Getting started</a>
          <a href="#spotify-app">Setting up a Sync</a>
          <a href="#rooms">Using a room</a>
          <a href="#faq">FAQ</a>
          <a href="#troubleshooting">Troubleshooting</a>
          <a href="#contact">Contact</a>
        </nav>

        <section id="need" className="help-section">
          <h2>What you need</h2>
          <ul>
            <li><strong>Spotify Premium</strong> for everyone who wants to listen.</li>
            <li>The <strong>Spotify app</strong> open on your phone, computer or speaker.</li>
            <li>
              A <strong>Sync</strong> for your group. One person creates it (free, about five
              minutes), and everyone else joins with its Sync ID.
            </li>
          </ul>
        </section>

        <section id="start" className="help-section">
          <h2>Getting started</h2>
          <div className="help-paths">
            <div className="help-path">
              <h3>I'm joining friends</h3>
              <ol>
                <li>Ask your friend for their <strong>Sync ID</strong>, and give them the email address of your Spotify account so they can add you to their Spotify app.</li>
                <li>On the <Link to="/">home page</Link>, choose <strong>Join a Sync</strong>, paste the ID, and log in with Spotify.</li>
                <li>Enter the 6-character <strong>room code</strong> your friend shares, or open their room link.</li>
              </ol>
            </div>
            <div className="help-path">
              <h3>I'm starting a group</h3>
              <ol>
                <li>Create a free Spotify app (steps <a href="#spotify-app">below</a>).</li>
                <li>On the <Link to="/">home page</Link>, choose <strong>Create a Sync</strong>, name it, and paste your Client ID and Client Secret.</li>
                <li>Copy your Sync ID from the lobby and send it to your friends.</li>
                <li>Create a room and share the room code. You're the host.</li>
              </ol>
            </div>
          </div>
        </section>

        <section id="spotify-app" className="help-section">
          <h2>Setting up a Sync (for the group creator)</h2>
          <ol className="help-steps">
            <li>
              Go to the{' '}
              <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noreferrer">Spotify Developer Dashboard</a>{' '}
              and log in with your Spotify account. Accept the terms if asked.
            </li>
            <li>Click <strong>Create app</strong>. Any name and description will do, for example "Our FellowSync".</li>
            <li>
              Under <strong>Redirect URIs</strong>, add exactly:
              <code className="help-code">{`${window.location.origin}/callback`}</code>
            </li>
            <li>Under the API question, tick <strong>Web API</strong>, accept the terms, and save.</li>
            <li>
              Open the app's <strong>Settings</strong>. Copy the <strong>Client ID</strong>, then click
              <strong> View client secret</strong> and copy the <strong>Client Secret</strong>.
            </li>
            <li>
              Open <strong>User Management</strong> and add each friend's name and Spotify email
              address. People who aren't on this list can't use your Sync.
            </li>
            <li>Back on FellowSync, choose <strong>Create a Sync</strong> and paste the Client ID and Secret.</li>
          </ol>
          <p className="help-note">
            Keep your Client Secret private. Share only the Sync ID with friends.
          </p>
        </section>

        <section id="rooms" className="help-section">
          <h2>Using a room</h2>
          <ul>
            <li><strong>Add songs:</strong> search for a track, artist or album and press <strong>+ Add</strong>, or <strong>▶ Next</strong> to play it next.</li>
            <li><strong>Stay in sync:</strong> press <strong>Sync!</strong> any time your playback drifts.</li>
            <li><strong>Skip:</strong> the host can skip instantly. Everyone else can vote to skip.</li>
            <li><strong>Room modes:</strong> the host can pick Normal, Hear Me Out (everyone takes turns) or DJ Mode (only the host adds songs), and turn on Blind Mode to hide what's coming up.</li>
            <li><strong>Auto-playlist:</strong> the host can paste a Spotify playlist link so music keeps going when the queue is empty.</li>
            <li><strong>Share:</strong> click the room code at the top to copy it, or copy the room link to send to friends.</li>
          </ul>
          <p className="help-note">Inside the app, the <strong>Need Help?</strong> button explains every room setting in detail.</p>
        </section>

        <section id="faq" className="help-section">
          <h2>FAQ</h2>
          <QA items={FAQ} />
        </section>

        <section id="troubleshooting" className="help-section">
          <h2>Troubleshooting</h2>
          <QA items={TROUBLESHOOTING} />
        </section>

        <section id="contact" className="help-section">
          <h2>Still stuck?</h2>
          <p>
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or{' '}
            <a href={ISSUES_URL} target="_blank" rel="noreferrer">open an issue on GitHub</a>.
            FellowSync is an early release, so bug reports really help.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
