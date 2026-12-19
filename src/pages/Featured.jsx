import Seo from '../components/Seo';
import wsjPanelImage from '../assets/WSJPanel.webp';
import tsiaConferenceImage from '../assets/TSIAConference.webp';
import cricketTeamImage from '../assets/AI Assisted Cricket Team Selection.webp';
import aipHyperautoImage from '../assets/AIPHyperauto.webp';

export default function Featured() {
  return (
    <>
      <Seo
        title="Featured"
        description="Talks, interviews and demos: WSJ on AI and privacy, forward-deployed engineering at Palantir, and building with AIP."
        path="/featured"
      />
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-heading font-medium text-neutral-900 mb-4">Featured</h2>
        </div>

        <div className="grid gap-8">
          {/* WSJ Chat with Jane Horvath */}
          <div className="border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-300 transition-all duration-200 hover:shadow-md">
            <a
              href="https://finance.yahoo.com/video/online-privacy-age-ai-183700454.html"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <img loading="lazy" decoding="async"
                src={wsjPanelImage}
                alt="WSJ Panel - Online Privacy in the Age of AI"
                className="w-full h-48 object-cover hover:opacity-90 transition-opacity duration-200"
              />
            </a>
            <div className="p-8">
              <div className="mb-6">
                <h3 className="text-xl font-medium text-neutral-900 mb-3">
                  Online Privacy in the Age of AI
                </h3>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  A WSJ panel with Jane Horvath, Apple's former Chief Privacy Officer, moderated by WSJ reporter
                  Chip Cutter. We talked about how companies can build with AI without giving up on privacy, and why
                  careful evaluation is what makes enterprise AI trustworthy.
                </p>
                <div className="flex items-center space-x-4 text-sm text-neutral-500 mb-6">
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">WSJ Interview</span>
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Privacy</span>
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">AI</span>
                </div>
              </div>
              <a
                href="https://finance.yahoo.com/video/online-privacy-age-ai-183700454.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors duration-200"
              >
                Watch Interview
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* A Conversation with a Palantir FDE and Senior Architect | TSW 2026 */}
          <div className="border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-300 transition-all duration-200 hover:shadow-md">
            <a
              href="https://www.youtube.com/watch?v=GXH93BN9YUU"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <img loading="lazy" decoding="async"
                src={tsiaConferenceImage}
                alt="A Conversation with a Palantir FDE and Senior Architect | TSW 2026"
                className="w-full h-48 object-[50%_25%] object-cover hover:opacity-90 transition-opacity duration-200"
              />
            </a>
            <div className="p-8">
              <div className="mb-6">
                <h3 className="text-xl font-medium text-neutral-900 mb-3">
                  A Conversation with a Palantir FDE and Senior Architect | TSW 2026
                </h3>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  An interview about forward-deployed engineering and architecture at Palantir: what the work
                  actually looks like, how the roles differ, and what I've learned building software side by side
                  with customers.
                </p>
                <div className="flex items-center space-x-4 text-sm text-neutral-500 mb-6">
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Interview</span>
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Palantir</span>
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Forward Deployed Engineering</span>
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">TSW 2026</span>
                </div>
              </div>
              <a
                href="https://www.youtube.com/watch?v=GXH93BN9YUU"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors duration-200"
              >
                Watch Interview
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* The Architecture Behind Palantir | Demo | Sovereignty Bootcamp 3 */}
          <div className="border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-300 transition-all duration-200 hover:shadow-md">
            <a
              href="https://www.youtube.com/watch?v=c4-ibQiljiQ"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <img loading="lazy" decoding="async"
                src="https://i.ytimg.com/vi/c4-ibQiljiQ/maxresdefault.jpg"
                alt="The Architecture Behind Palantir | Demo | Sovereignty Bootcamp 3"
                className="w-full h-48 object-cover hover:opacity-90 transition-opacity duration-200"
              />
            </a>
            <div className="p-8">
              <div className="mb-6">
                <h3 className="text-xl font-medium text-neutral-900 mb-3">
                  The Architecture Behind Palantir | Demo | Sovereignty Bootcamp 3
                </h3>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  A demo under the hood of the Ontology, and how AI-powered operations are built across
                  industries, through manufacturing and supply chain examples.
                </p>
                <div className="flex items-center space-x-4 text-sm text-neutral-500 mb-6">
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Demo</span>
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Palantir</span>
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Ontology</span>
                  <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Sovereignty Bootcamp 3</span>
                </div>
              </div>
              <a
                href="https://www.youtube.com/watch?v=c4-ibQiljiQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors duration-200"
              >
                Watch Demo
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* AI Assisted Cricket Team Selection */}
          <div className="border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-300 transition-all duration-200 hover:shadow-md">
            <div className="flex flex-col sm:flex-row">
              <a
                href="https://www.youtube.com/watch?v=v_P09G4GRY8"
                target="_blank"
                rel="noopener noreferrer"
                className="block sm:w-[35%]"
              >
                <img loading="lazy" decoding="async"
                  src={cricketTeamImage}
                  alt="AI Assisted Cricket Team Selection"
                  className="w-full h-full object-cover hover:opacity-90 transition-opacity duration-200 min-h-[200px]"
                />
              </a>
              <div className="sm:w-[65%] p-8">
                <div className="mb-6">
                  <h3 className="text-xl font-medium text-neutral-900 mb-3">
                    AI Assisted Cricket Team Selection
                  </h3>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    A side project for fun: using AI to pick a cricket team from player performance and match
                    history.
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-neutral-500 mb-6">
                    <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Sports Analytics</span>
                    <span className="px-2 py-1 bg-neutral-100 rounded text-xs">AI/ML</span>
                    <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Data Science</span>
                  </div>
                </div>
                <a
                  href="https://www.youtube.com/watch?v=v_P09G4GRY8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors duration-200"
                >
                  Watch Video
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Building with AIP: ERP HyperAuto */}
          <div className="border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-300 transition-all duration-200 hover:shadow-md">
            <div className="flex flex-col sm:flex-row">
              <a
                href="https://www.youtube.com/watch?v=UDd2kb178Eg"
                target="_blank"
                rel="noopener noreferrer"
                className="block sm:w-[35%]"
              >
                <img loading="lazy" decoding="async"
                  src={aipHyperautoImage}
                  alt="Building with AIP: ERP HyperAuto"
                  className="w-full h-full object-cover hover:opacity-90 transition-opacity duration-200 min-h-[200px]"
                />
              </a>
              <div className="sm:w-[65%] p-8">
                <div className="mb-6">
                  <h3 className="text-xl font-medium text-neutral-900 mb-3">
                    Building with AIP: ERP HyperAuto
                  </h3>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    A walkthrough of building on Palantir's AI Platform (AIP) on top of ERP systems: connecting
                    the data, automating the workflow, and putting decisions in front of the people who make them.
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-neutral-500 mb-6">
                    <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Enterprise Software</span>
                    <span className="px-2 py-1 bg-neutral-100 rounded text-xs">Automation</span>
                    <span className="px-2 py-1 bg-neutral-100 rounded text-xs">ERP</span>
                  </div>
                </div>
                <a
                  href="https://www.youtube.com/watch?v=UDd2kb178Eg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors duration-200"
                >
                  Watch Demo
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
