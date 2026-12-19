import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { publishedPosts } from '../data/posts';
import wsjPanelImage from '../assets/WSJPanel.webp';
import tsiaConferenceImage from '../assets/TSIAConference.webp';

export default function About() {
  const recentPosts = publishedPosts.slice(0, 4);
  const timeline = [
    {
      org: 'Palantir Technologies',
      roles: [
        {
          when: '2022–present · Palo Alto',
          what: 'Lead Applied AI commercially, focused on healthcare and life sciences.',
          points: [
            "Built Palantir's GxP and 21 CFR Part 11 platform from zero. Large pharma uses it for FDA-grade clinical work, from trial site selection to real-world evidence.",
            'Part of the team that built agent-based tools for genetics-led indication expansion: finding new uses for existing drugs.',
            "Lead the team that designs the reference architecture Palantir's commercial deployments build on.",
          ],
        },
        { when: '2020–2021 · London', what: "Built the NHS's COVID-19 medical supply chain, allocating ventilators and PPE across 300+ hospitals." },
        { when: '2019–2020 · New York', what: 'Fraud detection on trillion-row datasets, and applications for cyber defense.' },
      ],
    },
    { org: 'Digital Control', roles: [{ when: '2017–2019 · Seattle', what: 'Embedded Linux and signal processing for directional-drilling guidance.' }] },
    { org: 'HeliTrak', roles: [{ when: '2017–2018 · Gig Harbor', what: 'Autopilot and safety-trigger software for R22 and R44 helicopters.' }] },
    { org: 'Purdue University', roles: [{ when: '2013–2016', what: 'B.S., Computer Engineering.' }] },
  ];
  const featuredPreview = [
    {
      title: 'Online Privacy in the Age of AI',
      source: 'WSJ · with Jane Horvath, former Chief Privacy Officer at Apple',
      image: wsjPanelImage,
      imageClass: 'object-cover',
      href: 'https://finance.yahoo.com/video/online-privacy-age-ai-183700454.html',
    },
    {
      title: 'A Conversation with a Palantir FDE and Senior Architect',
      source: 'TSW 2026',
      image: tsiaConferenceImage,
      imageClass: 'object-[50%_25%] object-cover',
      href: 'https://www.youtube.com/watch?v=GXH93BN9YUU',
    },
    {
      title: 'The Architecture Behind Palantir | Demo | Sovereignty Bootcamp 3',
      source: 'Palantir · Sovereignty Bootcamp 3 · Oct 2026',
      image: 'https://i.ytimg.com/vi/c4-ibQiljiQ/maxresdefault.jpg',
      imageClass: 'object-cover',
      href: 'https://www.youtube.com/watch?v=c4-ibQiljiQ',
    },
  ];
  const sectionHeading = 'text-xs font-medium uppercase tracking-wider text-neutral-500 mb-6';
  return (
    <>
      <Seo
        title="Siddhant Ekale"
        description="Siddhant (Sid) Ekale leads Applied AI at Palantir, focused on healthcare and life sciences. Writing, talks and background."
        path="/about"
      />
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 lg:gap-16">
          {/* Left column: intro, timeline */}
          <div className="lg:col-span-3 space-y-14">
            <section className="space-y-5 text-neutral-800 text-lg leading-relaxed">
              <p>
                Engineer by discipline. I started out writing software for helicopter autopilots and underground drilling guidance, and since 2019 I've been at Palantir, where I now lead Applied AI commercially, focused on healthcare and life sciences.
              </p>
              <p>
                I'm most interested in how AI shortens the path from data to causal answers, and from there to treatments. Eternally aching to build. Opinions here are my own.
              </p>
            </section>

            <section>
              <h2 className={sectionHeading}>Timeline</h2>
              <div className="space-y-8">
                {timeline.map((entry) => (
                  <div key={entry.org}>
                    <h3 className="text-lg font-medium text-neutral-900 mb-3">{entry.org}</h3>
                    <div className="space-y-5 border-l border-neutral-200 pl-6">
                      {entry.roles.map((role) => (
                        <div key={role.when}>
                          <p className="text-sm font-medium text-neutral-500 mb-1">{role.when}</p>
                          <p className="text-neutral-800 leading-relaxed">{role.what}</p>
                          {role.points && (
                            <ul className="mt-3 space-y-2">
                              {role.points.map((point) => (
                                <li key={point} className="flex gap-3 text-neutral-700 leading-relaxed">
                                  <span className="text-neutral-300 select-none">–</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right column: featured, writing */}
          <div className="lg:col-span-2 space-y-14">
            <section>
              <h2 className={sectionHeading}>Featured</h2>
              <div className="space-y-6">
                {featuredPreview.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="overflow-hidden rounded-lg border border-neutral-200">
                      <img loading="lazy" decoding="async"
                        src={item.image}
                        alt={item.title}
                        className={`w-full h-36 ${item.imageClass} group-hover:opacity-90 transition-opacity`}
                      />
                    </div>
                    <h3 className="mt-3 text-base font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-500">{item.source}</p>
                  </a>
                ))}
              </div>
              <Link to="/featured"
                className="mt-4 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                All talks and demos →
              </Link>
            </section>

            <section>
              <h2 className={sectionHeading}>Writing</h2>
              <div className="divide-y divide-neutral-100">
                {recentPosts.map((post) => (
                  <Link key={post.id}
                    to={`/writings/${post.id}`}
                    className="group block w-full text-left py-4 first:pt-0"
                  >
                    <h3 className="text-base font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-neutral-700 mt-1 leading-relaxed">{post.summary}</p>
                    <p className="text-xs text-neutral-500 mt-1">{post.date}</p>
                  </Link>
                ))}
              </div>
              <Link to="/writings"
                className="mt-4 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                All writing →
              </Link>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
