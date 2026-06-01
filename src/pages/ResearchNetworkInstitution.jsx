import { useState } from 'react';

export default function ResearchNetworkInstitution() {
  const [activeTab, setActiveTab] = useState('researcher');

  return (
    <main className="pt-24 overflow-hidden">
      <section className="relative min-h-[716px] flex items-center px-8 max-w-screen-2xl mx-auto mb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="z-10 space-y-8">
            <span className="inline-block text-secondary font-semibold tracking-widest text-sm uppercase">Global Ecosystem</span>
            <h1 className="text-6xl md:text-7xl font-headline font-bold text-primary leading-[1.1] tracking-tight">
              A global ecosystem for sustainability research and collaboration.
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
              GSIF Research Network is a dedicated digital platform connecting individual researchers and research institutions through publishing, discovery, collaboration, events, and meaningful professional interaction.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-8 py-4 bg-primary text-on-primary font-bold rounded-xl transition-all duration-300 hover:bg-primary-container shadow-xl">Explore the Platform</button>
              <button className="px-8 py-4 text-primary font-bold border-b-2 border-transparent hover:border-secondary transition-all duration-300">Learn More</button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-secondary-fixed opacity-20 rounded-full blur-3xl"></div>
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="bg-surface-container-highest p-6 rounded-2xl editorial-shadow">
                  <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>account_circle</span>
                  <p className="mt-4 font-headline text-lg font-bold">Researcher Profiles</p>
                </div>
                <img className="w-full h-48 object-cover rounded-2xl editorial-shadow" alt="architectural close-up of sustainable building facade with clean lines and greenery under soft daylight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcR5XCCtBLaPExv3AStAQdgdMyt_btmvUHqeOzURkMYx8Yf_ry2ONjonAK4kHI12GHjP-LCHwjymz0YksWbrpAnDrpsF56z_xYQ2CsKFGPFPSaYE7nqa9BAFKlbIKbkcQeCEAyXW9abRSMVmi9-Tix2ClZQZWSLW2foakjBEi-104XIF2fbcamspONuqKuTmbzpHoy0FyuWOGJQv-a-wQnhr2GfWvQH4IahqJlUdG0lVt8xDqcce8L7VNhh5x8fxh35hl2uvtnV5pG" />
              </div>
              <div className="space-y-4">
                <img className="w-full h-64 object-cover rounded-2xl editorial-shadow" alt="modern minimalist research office with glass partitions and soft warm interior lighting reflecting professional atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzv9x1-H631Fa_0KmMyUuIAnEizJmNHlneb0uugHnfpeR-KNACMOeuWVsZb2xnZeitXno5bf3HDYuwIvD6vbbgmc8aSQ8ktNHvaVvfL-Eb8k_Bh-OZEXNqa94wJ_pj92kWz1_6eUEY2y3rok2YEpsM1PiE51yRn6B5SdXeVdjr8_Hio4Zif3tY1fYWHASIUMG67IWyIQyW1ePl6FY_nLn-WjIGWExyOPBuxmUdQUSJl2dty9-IuriQ1vGthTNJlVNuALuRFzZzmPcV" />
                <div className="bg-primary p-6 rounded-2xl editorial-shadow text-white">
                  <span className="material-symbols-outlined text-secondary-fixed">description</span>
                  <p className="mt-4 font-headline text-lg font-bold">Research Papers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-32">
        <div className="max-w-screen-2xl mx-auto px-8 grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-video bg-surface-container-highest rounded-3xl overflow-hidden editorial-shadow group border border-outline-variant/10">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="high-angle shot of a digital tablet showing research data on a minimalist wooden desk with natural sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLgonlPvxR4Fm8pvK8iR3AQt-h06eUykwj5ojocnWP0LZLWYJ79CckdB_QTUG9VQzsDLaphDYnq00yRFWtBC8eVM1EK_pXwLClilddAtjqllEMC2Li_T8M2uAByXZzURmaqG-4rdJtX3Gcj8Hz9FMZ0GFIt8UOBAXOPAm-hpkNl0YScGS0O2HO6cKg9RrcJFQRIEEryxrfSoyk7L8Ilq16DaeqEbNTJQp7ZuG5MICMrHm-2kO7FXEgyf62eYciqGfdF_kFqGhio_k9" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 glass-panel p-6 rounded-2xl editorial-shadow hidden md:block">
              <div className="h-2 w-12 bg-secondary mb-4"></div>
              <p className="font-headline font-bold text-primary">Collaborative Growth</p>
              <p className="text-xs mt-2 text-on-surface-variant">Uniting minds across borders.</p>
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">What the Research Network is</h2>
            <p className="text-lg leading-relaxed text-on-surface-variant">
              The GSIF Research Network is a dedicated digital platform for sustainability-focused researchers and institutions. It supports knowledge sharing, research visibility, collaboration, discovery, and meaningful academic-professional connections through one structured ecosystem.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 border-l-4 border-secondary bg-surface-container-high">
                <p className="text-primary font-bold">1200+</p>
                <p className="text-sm opacity-70 uppercase tracking-tighter">Registered Researchers</p>
              </div>
              <div className="p-6 border-l-4 border-secondary bg-surface-container-high">
                <p className="text-primary font-bold">85+</p>
                <p className="text-sm opacity-70 uppercase tracking-tighter">Global Institutions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 max-w-screen-2xl mx-auto px-8">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary text-center">A platform built for meaningful research exchange</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-10 bg-surface-container hover:bg-primary group transition-all duration-500 rounded-2xl editorial-shadow">
            <span className="material-symbols-outlined text-4xl text-secondary group-hover:text-secondary-fixed transition-colors">publish</span>
            <h3 className="text-xl font-headline font-bold mt-6 mb-4 text-primary group-hover:text-white">Research publishing</h3>
            <p className="text-on-surface-variant group-hover:text-white/80 leading-relaxed text-sm">Upload and catalog findings in a structured digital archive accessible to peers.</p>
          </div>
          <div className="p-10 bg-surface-container hover:bg-primary group transition-all duration-500 rounded-2xl editorial-shadow">
            <span className="material-symbols-outlined text-4xl text-secondary group-hover:text-secondary-fixed transition-colors">search_insights</span>
            <h3 className="text-xl font-headline font-bold mt-6 mb-4 text-primary group-hover:text-white">Research discovery</h3>
            <p className="text-on-surface-variant group-hover:text-white/80 leading-relaxed text-sm">Advanced search parameters specifically tuned for sustainability domains.</p>
          </div>
          <div className="p-10 bg-surface-container hover:bg-primary group transition-all duration-500 rounded-2xl editorial-shadow">
            <span className="material-symbols-outlined text-4xl text-secondary group-hover:text-secondary-fixed transition-colors">groups</span>
            <h3 className="text-xl font-headline font-bold mt-6 mb-4 text-primary group-hover:text-white">Institutional collaboration</h3>
            <p className="text-on-surface-variant group-hover:text-white/80 leading-relaxed text-sm">Cross-departmental and cross-institutional workspaces for joint projects.</p>
          </div>
          <div className="p-10 bg-surface-container hover:bg-primary group transition-all duration-500 rounded-2xl editorial-shadow">
            <span className="material-symbols-outlined text-4xl text-secondary group-hover:text-secondary-fixed transition-colors">visibility</span>
            <h3 className="text-xl font-headline font-bold mt-6 mb-4 text-primary group-hover:text-white">Professional visibility</h3>
            <p className="text-on-surface-variant group-hover:text-white/80 leading-relaxed text-sm">Elevate your academic footprint with dynamic digital research portfolios.</p>
          </div>
        </div>
      </section>

      <section className="bg-primary text-white py-32">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-20">Who the platform serves</h2>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="w-16 h-1 bg-secondary"></div>
              <h3 className="text-2xl font-headline font-bold">Individual Researchers</h3>
              <p className="text-on-primary-container leading-relaxed">Dedicated to independent and university-affiliated scientists seeking visibility and global connectivity for their specific areas of expertise.</p>
            </div>
            <div className="space-y-6">
              <div className="w-16 h-1 bg-secondary"></div>
              <h3 className="text-2xl font-headline font-bold">Research Institutions</h3>
              <p className="text-on-primary-container leading-relaxed">For universities, NGOs, and corporate research wings needing to manage their collective output and institutional influence.</p>
            </div>
            <div className="space-y-6">
              <div className="w-16 h-1 bg-secondary"></div>
              <h3 className="text-2xl font-headline font-bold">GSIF Administration</h3>
              <p className="text-on-primary-container leading-relaxed">The central governance layer ensuring quality control, adherence to standards, and strategic facilitation of network growth.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface-container-low overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 space-y-10">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Publish work with structure and discoverability</h2>
            <p className="text-lg leading-relaxed text-on-surface-variant">
              The platform supports structured research publishing through PDF-based uploads with essential metadata, previews inside the network, and a centralized library experience.
            </p>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <span className="material-symbols-outlined text-secondary">check_circle</span>
                <span className="font-bold">Automated metadata extraction</span>
              </li>
              <li className="flex gap-4">
                <span className="material-symbols-outlined text-secondary">check_circle</span>
                <span className="font-bold">In-browser document preview</span>
              </li>
              <li className="flex gap-4">
                <span className="material-symbols-outlined text-secondary">check_circle</span>
                <span className="font-bold">Citation tracking and export</span>
              </li>
            </ul>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="bg-white rounded-2xl editorial-shadow p-4 w-full border border-outline-variant/20">
              <img className="rounded-xl w-full" alt="a professional digital interface showing a library of research papers organized in a clean grid with metadata tags" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr9X3Nt0bTRN-wi6Hg5KCtJqwSw-ZSx-N5nTvomVcDzeGWqNhG6z4HGJuo2kifb758eWsqyEgXiOBjyr4q0NqCnW65WxAiRe7HQjCWHyyQIATi_BPbRbFFR7CsODXkme1oQtJIC8WAKqskQHQtm4k0U6g5Ep-Gn5q8rFc7O6AVF0qQozCVBbGjFd9dklaR8b0lb240_NPcaEFYwr8UurEr1XFUgQXYhdiRE8mjnqrVE2PS_BKqvyDSl37cbkM31qPliQuUW1HPdWxF" />
            </div>
            <div className="absolute -top-10 -right-10 glass-panel p-8 rounded-2xl editorial-shadow hidden lg:block max-w-[200px]">
              <span className="material-symbols-outlined text-primary text-4xl">cloud_upload</span>
              <p className="text-xs mt-4 font-bold opacity-60 uppercase">System Status</p>
              <p className="text-primary font-bold">Upload Ready</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 max-w-screen-2xl mx-auto px-8">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-6">Profiles designed for stronger connections</h2>
          <p className="text-on-surface-variant text-lg">The platform supports detailed profile-building for both individuals and institutions, helping others understand expertise and collaboration opportunities.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-surface-container-high rounded-3xl p-10 flex flex-col md:flex-row gap-8 items-start">
            <img className="w-32 h-32 rounded-full object-cover" alt="professional portrait of a researcher in a bright, modern setting, wearing neutral tones with a warm smile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlY8V-zGLTgoIRDCG3TtVplLobtQ-THDE71b20i7zOSXe0UUAPQOQxR-Tr8Iykpz4VAYQAmk0ugt6f-KRhU0CaGRY6BuokNMYx4YlcI0I032-Y-CD6O5Lp0lAxFBGlO0GmGKLNrVVGYwCTlJTJ9F9sipAX2bFtLZueE2X8Z7dslltpm9d-Jd6HOESd5TdwPMkui1MSoNlKdmRg2o8hlTq4TnVr_pWev_hoFd6yltQGZ0Gr9O2iR7xxtFIXGa5KWL5TxQ-Rd9QabNBs" />
            <div className="space-y-4">
              <h4 className="text-2xl font-headline font-bold text-primary">Dr. Elena Rostova</h4>
              <p className="text-secondary font-semibold">Specialist in Arid Land Recovery</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white rounded-full text-xs font-bold uppercase tracking-tighter text-primary">Soil Science</span>
                <span className="px-3 py-1 bg-white rounded-full text-xs font-bold uppercase tracking-tighter text-primary">Conservation</span>
              </div>
              <p className="text-sm opacity-70">Focusing on decentralized irrigation networks and native plant restoration in Sub-Saharan ecosystems.</p>
            </div>
          </div>
          <div className="bg-primary text-white rounded-3xl p-10 flex flex-col md:flex-row gap-8 items-start">
            <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-5xl text-secondary-fixed">account_balance</span>
            </div>
            <div className="space-y-4">
              <h4 className="text-2xl font-headline font-bold">Institute of Global Ecology</h4>
              <p className="text-secondary-fixed font-semibold">Copenhagen, Denmark</p>
              <p className="text-sm text-on-primary-container leading-relaxed">An interdisciplinary hub fostering radical collaboration between policy-makers and climate scientists. Managing 14 live research initiatives.</p>
              <button className="text-white border-b border-white/30 text-sm font-bold pb-1 hover:border-white transition-all">View Institution Archive</button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container py-32">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-20 text-center">Connect, communicate, and move research forward</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-12 rounded-2xl editorial-shadow space-y-6 hover:-translate-y-2 transition-transform duration-500">
              <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-secondary">handshake</span>
              </div>
              <h3 className="text-xl font-headline font-bold text-primary">Meaningful connections</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Our matching algorithm suggests collaborators based on shared research taxonomies and geographic proximity.</p>
            </div>
            <div className="bg-white p-12 rounded-2xl editorial-shadow space-y-6 hover:-translate-y-2 transition-transform duration-500">
              <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-secondary">forum</span>
              </div>
              <h3 className="text-xl font-headline font-bold text-primary">Direct communication</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Secure, encrypted internal messaging allows for rapid inquiry and brainstorming without exiting the ecosystem.</p>
            </div>
            <div className="bg-white p-12 rounded-2xl editorial-shadow space-y-6 hover:-translate-y-2 transition-transform duration-500">
              <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-secondary">sync_alt</span>
              </div>
              <h3 className="text-xl font-headline font-bold text-primary">Easier collaboration flow</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Joint document editing and shared project folders streamline the path from initial contact to published paper.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-32 border-t border-outline-variant/10">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary text-center mb-8">Guided onboarding for individuals and institutions</h2>
          <div className="relative max-w-5xl mx-auto mb-16">
            <div className="flex justify-center mb-20 relative z-10">
              <div className="inline-flex bg-surface-container-high p-1.5 rounded-full border border-outline-variant shadow-inner">
                <button
                  className={`px-10 py-3 rounded-full font-headline font-bold text-sm transition-all duration-300 ${activeTab === 'researcher' ? 'bg-[#184D38] text-white shadow-[0_10px_20px_-5px_rgba(24,77,56,0.3)]' : 'text-primary'}`}
                  onClick={() => setActiveTab('researcher')}
                >
                  Researcher Flow
                </button>
                <button
                  className={`px-10 py-3 rounded-full font-headline font-bold text-sm transition-all duration-300 ${activeTab === 'institute' ? 'bg-[#184D38] text-white shadow-[0_10px_20px_-5px_rgba(24,77,56,0.3)]' : 'text-primary'}`}
                  onClick={() => setActiveTab('institute')}
                >
                  Institute Flow
                </button>
              </div>
            </div>

            <div className={`content-researcher animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab === 'researcher' ? 'block' : 'hidden'}`}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-surface-container-low group">
                  <span className="w-12 h-12 rounded-full border-2 border-secondary flex items-center justify-center font-bold text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-all">1</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Account Creation</h4>
                  <p className="text-on-surface-variant text-sm">Professional verification via institutional email address.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-surface-container-low group">
                  <span className="w-12 h-12 rounded-full border-2 border-secondary flex items-center justify-center font-bold text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-all">2</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Expertise Mapping</h4>
                  <p className="text-on-surface-variant text-sm">Tagging core disciplines, methodologies, and thematic interests.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-surface-container-low group">
                  <span className="w-12 h-12 rounded-full border-2 border-secondary flex items-center justify-center font-bold text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-all">3</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Research Portfolio</h4>
                  <p className="text-on-surface-variant text-sm">Uploading existing publications, datasets, and project summaries.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-surface-container-low group">
                  <span className="w-12 h-12 rounded-full border-2 border-secondary flex items-center justify-center font-bold text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-all">4</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Network Discovery</h4>
                  <p className="text-on-surface-variant text-sm">Automated peer and institutional suggestions based on profile data.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-surface-container-low group">
                  <span className="w-12 h-12 rounded-full border-2 border-secondary flex items-center justify-center font-bold text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-all">5</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Collaboration Kick-off</h4>
                  <p className="text-on-surface-variant text-sm">Joining focused research groups or starting a private workspace.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-surface-container-low group">
                  <span className="w-12 h-12 rounded-full border-2 border-secondary flex items-center justify-center font-bold text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-all">6</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Continuous Impact</h4>
                  <p className="text-on-surface-variant text-sm">Ongoing knowledge sharing and active event participation.</p>
                </div>
              </div>
            </div>

            <div className={`content-institute animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab === 'institute' ? 'block' : 'hidden'}`}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-primary/5 group">
                  <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-white mb-6 group-hover:bg-secondary transition-all shadow-lg">1</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Institutional Registration</h4>
                  <p className="text-on-surface-variant text-sm">Formal vetting process and legal verification of the institution.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-primary/5 group">
                  <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-white mb-6 group-hover:bg-secondary transition-all shadow-lg">2</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Member Integration</h4>
                  <p className="text-on-surface-variant text-sm">Inviting staff members and managing departmental permissions.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-primary/5 group">
                  <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-white mb-6 group-hover:bg-secondary transition-all shadow-lg">3</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Collective Archive</h4>
                  <p className="text-on-surface-variant text-sm">Centralizing institutional knowledge output into a unified library.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-primary/5 group">
                  <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-white mb-6 group-hover:bg-secondary transition-all shadow-lg">4</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Partnership Outreach</h4>
                  <p className="text-on-surface-variant text-sm">Identifying cross-institutional joint ventures and global grants.</p>
                </div>
                <div className="onboarding-card p-8 rounded-2xl border border-outline-variant bg-primary/5 group">
                  <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-white mb-6 group-hover:bg-secondary transition-all shadow-lg">5</span>
                  <h4 className="font-headline font-bold text-lg mb-2 text-primary">Governance Analytics</h4>
                  <p className="text-on-surface-variant text-sm">Monitoring research reach and detailed impact metrics.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-primary text-white">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-24 text-center">How the platform works</h2>
          <div className="relative grid md:grid-cols-4 gap-8">
            <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden md:block"></div>
            <div className="relative z-10 text-center space-y-6">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto editorial-shadow">
                <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>person</span>
              </div>
              <h4 className="text-xl font-headline font-bold">Create Profile</h4>
            </div>
            <div className="relative z-10 text-center space-y-6">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto editorial-shadow">
                <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>manage_search</span>
              </div>
              <h4 className="text-xl font-headline font-bold">Discover Research</h4>
            </div>
            <div className="relative z-10 text-center space-y-6">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto editorial-shadow">
                <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>hub</span>
              </div>
              <h4 className="text-xl font-headline font-bold">Connect and Collaborate</h4>
            </div>
            <div className="relative z-10 text-center space-y-6">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto editorial-shadow">
                <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>trending_up</span>
              </div>
              <h4 className="text-xl font-headline font-bold">Share Insights</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary max-w-xl leading-tight">Built for sustainability-focused research</h2>
            <div className="w-full h-px bg-outline-variant/30 my-6"></div>
            <p className="text-on-surface-variant text-lg">These are just a few of the core areas, with many other sustainability-focused fields supported within the network.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative h-80 rounded-3xl overflow-hidden editorial-shadow">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="close-up of sustainable farming practices with lush green sprouts in well-ordered rows under soft morning light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs1tLOrCwKKvc-59imDG7pofardxv8Y0IhlosPgecGX369RvADohNrwcamVb-zHI4dALDXULvZAFWltkpRnj2fgLoMNFmCVQzGmNwpdMQLJ9djiTGdkW_NHlp_ypfQ7j6Ow9o4KDFDOk3nK2NtXKYS7vB_O1IO9EF0QhyEkv3dNXZ3MIjOL-ed0ahXBFl2wOnKPqTNQj-rU6LExKC7P69c43GFWNLmbWamg5Ju7nx87qA5UTel_ObMdnwR1gonsMQJFsXGpGVyrHOz" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent p-10 flex flex-col justify-end">
                <h3 className="text-2xl font-headline font-bold text-white">Sustainable Agriculture and Food Systems</h3>
              </div>
            </div>
            <div className="group relative h-80 rounded-3xl overflow-hidden editorial-shadow">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="crystal clear river flowing through a lush mountain landscape at dawn with ethereal light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZqV-xQJjjPBzSf6PDhzixaTO5Nr_fs0WvBFqluJMwJFbclurKwRbf2IOeN6MH2l9izVrMMpyAD4XNhLpFTr3BgC0qg28PGzcsROFzzaDuzme6Auv_ZGnxrkSihNDSvg67wEg06xbW3lWc8mden_4uOiHpPtN4332yArI1r9TMlWXpY7uI17sdlf9qLiKikflSvPSt1soZm0MuHUm6eAlZ9tlRTJHvbadKRwiMavlmjis2hIQjEhKQvfnqTXMnzvcH4Du2fpoq7Aei" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent p-10 flex flex-col justify-end">
                <h3 className="text-2xl font-headline font-bold text-white">Water Resources and Conservation</h3>
              </div>
            </div>
            <div className="group relative h-80 rounded-3xl overflow-hidden editorial-shadow">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="majestic high-altitude mountain range with dramatic clouds and crisp cold morning light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAkXS7SEIdIYHoR3_U3fPhLY51O-L6DigMYtQxL3NeWrK4bFG7qwm-h6ulibi7b0vL51s8VZqLtPmFpl7l_NZx1WRmrfRi3SQ1249tgDranhsbH2lLHUrfQNFXq9QpFOTHjAB_w4Bgp01wwZzfZvomM5r8YvSAO9hU7imCXLldrMy2QTB_CSINi9xpjyW5mfo0af9Qq3I-zhBBD1-44JYun7vjhCpokEyi88vabIWcoUJRQVmCPi_mtis5pN5k2UTyAGd6HfZoOTbI" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent p-10 flex flex-col justify-end">
                <h3 className="text-2xl font-headline font-bold text-white">Climate Change and Environment</h3>
              </div>
            </div>
            <div className="group relative h-80 rounded-3xl overflow-hidden editorial-shadow">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="modern minimalist recycling facility with organized metallic patterns and bright professional industrial lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDitUVEq5pWpHE7jIyvTIBaB2P4UFm2C4o_T_wcAltnw825PtiXChg53FtGBMOYB-xD4J9XkbDbjXzuueqIxhUBXjR4y6GfBFccidQgXWhY4Q0ONxhyhK-r0KPpD0lsczvoaYnzAXAgjAPMIvwNQ4lIY9IKQ1hpyRmK3yKHdUQZS5Tf9jVby37Kg7axdRzNPnq82oIcT3henIhb8_qYIO6NgfQQGmZ1O0oNZgVs3CfbVycrAcY0NNB4HWMrbZohJnxKx_2Xrx-DsGMR" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent p-10 flex flex-col justify-end">
                <h3 className="text-2xl font-headline font-bold text-white">Circular Economy and Waste Management</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 max-w-screen-2xl mx-auto px-8">
        <h2 className="text-4xl font-headline font-bold text-primary mb-20">Why this ecosystem matters</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="p-8 border-t-2 border-secondary bg-surface-container-high rounded-b-xl">
            <h4 className="font-bold text-primary mb-4">Accelerated Innovation</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed uppercase tracking-tight">Rapid knowledge transfer between theoretical research and practical application.</p>
          </div>
          <div className="p-8 border-t-2 border-secondary bg-surface-container-high rounded-b-xl">
            <h4 className="font-bold text-primary mb-4">Global Visibility</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed uppercase tracking-tight">Overcoming geographic and institutional silos for broader impact.</p>
          </div>
          <div className="p-8 border-t-2 border-secondary bg-surface-container-high rounded-b-xl">
            <h4 className="font-bold text-primary mb-4">Quality Verification</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed uppercase tracking-tight">Structured validation processes ensuring high academic standards across the platform.</p>
          </div>
          <div className="p-8 border-t-2 border-secondary bg-surface-container-high rounded-b-xl">
            <h4 className="font-bold text-primary mb-4">Resilient Networks</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed uppercase tracking-tight">Building long-term institutional memory and collaborative infrastructure.</p>
          </div>
        </div>
      </section>

      <section className="py-32 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-8 space-y-10">
          <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight">Where research becomes connection, visibility, and impact.</h2>
          <p className="text-xl text-on-primary-container max-w-2xl mx-auto">Join a structured digital environment built specifically to elevate the global sustainability movement through scientific rigor and collaboration.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-10 py-5 bg-secondary text-white font-bold rounded-xl transition-all duration-300 hover:bg-secondary-container hover:scale-105 active:scale-95 shadow-2xl">Explore the Platform</button>
            <button className="px-10 py-5 border border-white/30 text-white font-bold rounded-xl transition-all duration-300 hover:bg-white/10">Contact GSIF</button>
          </div>
        </div>
      </section>
    </main>
  );
}
