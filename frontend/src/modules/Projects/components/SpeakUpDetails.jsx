import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, Clock, MapPin } from 'lucide-react';
import { cachedFetchJson } from '../../../common/apiCache';
import { isEventPast, optimizeImageUrl, SERIES_CATEGORIES } from '../../event-and-space/utils/eventUtils';
import { DynamicIcon } from './IconMap';
import { SpeakUpReport } from './SpeakUpReport';
import shed11 from '../assets/shed-11.jpg';
import shed12 from '../assets/shed-12.jpg';
import './SpeakUpDetails.css';

const shed = SERIES_CATEGORIES.find((series) => series.id === 'shed');
const eventDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Colombo',
});

// Public listings from the events backup, available while the event server starts.
const fallbackEvents = [
  {
    _id: '6ab0ea12f6bd124e043de0dc',
    title: 'The SHED 11.0 | Climate & EarthTech Community Meetup',
    date: '2026-10-16',
    time: '17:00 - 20:00',
    location: 'Bay 07, TRACE Expert City, Colombo 10',
    coverImage: '/uploads/file-1789979142691-861192490.png',
    image: shed11,
    href: '/blog/shed-11-climate-and-earthtech-communities-trace',
    action: 'Read event recap',
  },
  {
    _id: '6b1f8ac0c020b78dcda708d4',
    title: 'The SHED 12.0 | Research & Innovation Community Meetup',
    date: '2026-12-22',
    time: '17:00 - 20:00',
    location: 'Bay 07, TRACE Expert City, Colombo 10',
    coverImage: '/uploads/event-cover-6b1f8ac0c020b78dcda708d4-1797229248901-64429.jpg',
    image: shed12,
    href: shed12,
    action: 'View event poster',
  },
];

function ShedEvent({ event, past }) {
  const [imageFailed, setImageFailed] = useState(false);
  const local = fallbackEvents.find((item) => item._id === (event._id || event.id));
  const image = imageFailed || !event.coverImage || event.coverImage === local?.coverImage
    ? local?.image
    : optimizeImageUrl(event.coverImage, 600);
  const id = encodeURIComponent(event._id || event.id);
  const url = past ? `/events/past-details?id=${id}` : `/events/event-details?id=${id}`;
  const title = event.title.normalize('NFKC');

  return (
    <a className="shed-event" href={event === local ? local.href : url}>
      {image && (
        <img src={image} alt="" loading="lazy" onError={() => setImageFailed(true)} />
      )}
      <div className="shed-event-copy">
        <time dateTime={event.date}><CalendarDays size={16} />{eventDate.format(new Date(event.date))}</time>
        <h4>{title === 'SHED' && local ? local.title : title}</h4>
        {event.time && <p><Clock size={15} />{event.time}</p>}
        {event.location && <p><MapPin size={15} />{event.location}</p>}
        <span>{event === local ? local.action : 'View event'} <ArrowUpRight size={17} /></span>
      </div>
    </a>
  );
}

function ShedEvents() {
  const [events, setEvents] = useState(fallbackEvents);

  useEffect(() => {
    let active = true;
    let retryTimer;
    async function loadEvents(retry = true) {
      try {
        const result = await cachedFetchJson('/api/events', { ttlMs: 30000, bustCache: !retry });
        if (!active) return;
        if (!result?.success || !Array.isArray(result.data)) {
          throw new Error('Invalid events response');
        }
        const published = result.data.filter((event) =>
          (event?._id || event?.id) && typeof event.title === 'string' && event.title.trim() &&
          event.date && Number.isFinite(Date.parse(event.date)) &&
          !['draft', 'cancelled', 'canceled'].includes(event.status) &&
          shed.match({ title: event.title.normalize('NFKC'), category: String(event.category || '') })
        );
        setEvents(published.sort((a, b) => Date.parse(a.date) - Date.parse(b.date)));
      } catch {
        if (active && retry) retryTimer = setTimeout(() => loadEvents(false), 3000);
      }
    }
    loadEvents();
    return () => {
      active = false;
      clearTimeout(retryTimer);
    };
  }, []);

  const upcoming = events.filter((event) => !isEventPast(event));
  const previous = events.filter(isEventPast).reverse();
  return (
    <div className="shed-listings">
      <section aria-labelledby="shed-upcoming">
        <h3 id="shed-upcoming">Upcoming Events</h3>
        {upcoming.length === 0 && <p>The next SHED event has yet to be announced.</p>}
        {upcoming.map((event) => <ShedEvent key={event._id || event.id} event={event} />)}
      </section>
      <section aria-labelledby="shed-previous">
        <h3 id="shed-previous">Previous Events</h3>
        {previous.length === 0 && <p>No previous SHED events are listed yet.</p>}
        {previous.map((event) => <ShedEvent key={event._id || event.id} event={event} past />)}
      </section>
    </div>
  );
}

export function SpeakUpDetails({ project }) {
  return (
    <div className="speakup-details">
      <section aria-labelledby="speakup-process">
        <h2 id="speakup-process">What We Do</h2>
        <ol className="speakup-steps">
          {project.whatWeDo.map(({ title, description, icon, accent }, index) => (
            <li key={title}>
              <div>
                <span className="project-jump-icon" data-accent={accent}><DynamicIcon name={icon} size={23} /></span>
                <span aria-hidden="true">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="shed-events">
        <h2 id="shed-events">The SHED</h2>
        <ShedEvents />
      </section>
      <SpeakUpReport />
    </div>
  );
}
