import React, { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, MessageSquare } from 'lucide-react';
import { resolveApiUrl } from '../../../common/apiCache';
import { canEditProjects } from '../canEditProjects';

const endpoint = resolveApiUrl('/api/settings/content/speakup-report');

function publicLink(value, isForm = false) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return '';
    if (isForm && !(url.hostname === 'forms.gle' ||
      (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/')))) return '';
    return url.href;
  } catch {
    return '';
  }
}

function ReportEditor({ links, onSave }) {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  async function saveLinks(event) {
    event.preventDefault();
    const input = new FormData(event.currentTarget);
    const reportUrl = publicLink(input.get('reportUrl'));
    const feedbackUrl = publicLink(input.get('feedbackUrl'), true);
    if ((input.get('reportUrl') && !reportUrl) || (input.get('feedbackUrl') && !feedbackUrl)) {
      setMessage('Use a public HTTPS report link and a Google Forms link from forms.gle or docs.google.com/forms.');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      const data = { reportUrl, feedbackUrl };
      const response = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('eventhub_token')}`,
        },
        body: JSON.stringify({ data }),
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      onSave(data);
      setMessage('Report and feedback settings saved.');
    } catch {
      setMessage('Could not save the links. Check your admin session and try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <details className="speakup-editor">
      <summary>Manage report and feedback links</summary>
      <form onSubmit={saveLinks}>
        <label>Public link to the final report
          <input type="url" name="reportUrl" defaultValue={links.reportUrl} placeholder="https://" />
        </label>
        <label>Google Form for feedback
          <input type="url" name="feedbackUrl" defaultValue={links.feedbackUrl} placeholder="https://forms.gle/" />
        </label>
        <button className="btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save links'}</button>
        <span role="status">{message}</span>
      </form>
    </details>
  );
}

export function SpeakUpReport() {
  const [links, setLinks] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal, cache: 'no-store' })
      .then((response) => response.json())
      .then((result) => {
        if (!result.success) throw new Error();
        setLinks({
          reportUrl: publicLink(result.data?.reportUrl),
          feedbackUrl: publicLink(result.data?.feedbackUrl, true),
        });
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, []);

  return (
    <section className="speakup-report" aria-labelledby="speakup-report-title">
      <div>
        <span className="section-label">Public consultation</span>
        <h2 id="speakup-report-title">Final Report &amp; Feedback</h2>
        {failed ? <p>Report links are temporarily unavailable.</p> : !links ? <p>Loading report…</p> :
          !links.reportUrl && !links.feedbackUrl ? (
            <p>Once the report is published, you can read it here and share your feedback through a Google Form.</p>
          ) : (
          <p>
            {links.reportUrl ? 'Read the final policy recommendations from The SHED.' : 'The final report will be available here once published.'}
            {' '}{links.feedbackUrl ? 'Use the Google Form to share your views or suggest changes.' : 'The feedback form is not open yet.'}
          </p>
        )}
      </div>
      {links && (
        <div className="speakup-actions">
          {links.reportUrl && (
            <a className="btn-primary" href={links.reportUrl} target="_blank" rel="noopener noreferrer">
              <FileText size={18} /> View final report <ArrowUpRight size={16} />
            </a>
          )}
          {links.feedbackUrl && (
            <a className="back-btn" href={links.feedbackUrl} target="_blank" rel="noopener noreferrer">
              <MessageSquare size={18} /> Give feedback <ArrowUpRight size={16} />
            </a>
          )}
          {canEditProjects() && <ReportEditor links={links} onSave={setLinks} />}
        </div>
      )}
    </section>
  );
}
