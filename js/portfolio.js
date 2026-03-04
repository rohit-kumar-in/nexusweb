/* ============================================================
   NEXUS — Portfolio Data
   8 Categories × 3 Tiers (Silver / Gold / Platinum) = 24 Items
   ============================================================ */

'use strict';

const PORTFOLIO = {

  clinic: {
    label: '🏥 Clinic',
    tiers: {
      silver: [
        {
          name: 'HealthFirst Clinic',
          desc: 'Clean white design, online booking, doctor profiles, patient testimonials, WhatsApp button.',
          tags: ['5 Pages', 'Booking Form', 'WhatsApp', 'Basic SEO'],
          previewClass: 'demo-clinic-s',
          overlayTitle: 'Clean & Minimal',
          overlaySub: '5-page clinic site',
          previewHTML: `
            <div class="demo-clinic-s">
              <div class="demo-nav">
                <span class="demo-logo" style="color:#1a5c3a;font-family:'Playfair Display',serif">HealthFirst</span>
                <span class="demo-btn" style="background:#1a5c3a;color:#fff;border-radius:100px;padding:7px 16px;font-size:10px;font-weight:700">Book Now</span>
              </div>
              <div class="demo-hero" style="background:linear-gradient(135deg,#f0faf4,#fff)">
                <span class="demo-tag" style="background:#e0f7ec;color:#1a5c3a;display:inline-block;padding:3px 10px;border-radius:100px;font-size:9px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:10px">⭐ 500+ Happy Patients</span>
                <div class="demo-h2" style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#111;margin-bottom:8px">Your Health,<br>Our Priority.</div>
                <div class="demo-p" style="font-size:11px;color:#888;margin-bottom:14px">Expert care with compassion. Book online in 60 seconds.</div>
                <span style="background:#1a5c3a;color:#fff;padding:9px 20px;font-size:11px;font-weight:700;border-radius:3px">Book Appointment</span>
              </div>
              <div style="display:flex;background:#f9f9f9;border-top:1px solid #eee">
                <div style="flex:1;padding:10px;border-right:1px solid #eee;text-align:center"><div style="font-size:16px">👨‍⚕️</div><div style="font-size:10px;font-weight:700;color:#111">10+ Doctors</div></div>
                <div style="flex:1;padding:10px;border-right:1px solid #eee;text-align:center"><div style="font-size:16px">📅</div><div style="font-size:10px;font-weight:700;color:#111">Online Booking</div></div>
                <div style="flex:1;padding:10px;text-align:center"><div style="font-size:16px">🚑</div><div style="font-size:10px;font-weight:700;color:#111">Emergency</div></div>
              </div>
            </div>`
        },
        {
          name: 'SmileCare Dental',
          desc: 'Light blue palette, before/after gallery, procedure showcase, patient review section.',
          tags: ['5 Pages', 'Gallery', 'Reviews', 'Maps'],
          bgStyle: 'background:#f0f8ff',
          emoji: '🦷', nameColor: '#1a6fa3',
          overlayTitle: 'Fresh & Bright', overlaySub: 'Dental clinic'
        },
        {
          name: 'Serenity Wellness',
          desc: 'Warm tones, yoga & therapy services, class schedule, instructor bios.',
          tags: ['5 Pages', 'Schedule', 'Classes', 'WhatsApp'],
          bgStyle: 'background:#fff5ee',
          emoji: '🧘', nameColor: '#c2440e',
          overlayTitle: 'Calm & Welcoming', overlaySub: 'Wellness center'
        }
      ],
      gold: [
        {
          name: 'MedExcel Hospital',
          desc: 'Dark premium design, animated stats, blog/news CMS, doctor directory, CRM integration.',
          tags: ['10 Pages', 'CMS Blog', 'CRM', 'Advanced SEO', 'Animations'],
          previewHTML: `
            <div class="demo-clinic-g">
              <div class="demo-nav" style="border-bottom:1px solid rgba(46,184,92,.15);background:rgba(0,0,0,.4)">
                <span style="color:#2EB85C;font-family:'Space Mono',monospace;font-size:13px;font-weight:700;letter-spacing:.1em">MEDEXCEL</span>
                <span style="background:#2EB85C;color:#000;padding:7px 16px;font-size:10px;font-weight:700">Book Consult</span>
              </div>
              <div class="demo-hero" style="background:radial-gradient(ellipse 60% 60% at 80% 50%,rgba(46,184,92,.08),transparent)">
                <span style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:.25em;color:#2EB85C;text-transform:uppercase;display:block;margin-bottom:10px">Trusted by 2,000+ Patients</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#fff;margin-bottom:8px">Advanced <em style="color:#2EB85C">Medical</em><br>Excellence.</div>
                <div style="font-size:11px;color:rgba(255,255,255,.5);margin-bottom:14px">Board-certified specialists. Cutting-edge diagnostics.</div>
                <span style="background:#2EB85C;color:#000;padding:9px 22px;font-size:11px;font-weight:700">Book Consultation</span>
              </div>
              <div class="demo-metrics" style="border-top:1px solid rgba(46,184,92,.12)">
                <div class="demo-metric"><div class="demo-metric-num" style="color:#2EB85C">2K+</div><div class="demo-metric-lbl">Patients</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#2EB85C">15+</div><div class="demo-metric-lbl">Specialists</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#2EB85C">4.9★</div><div class="demo-metric-lbl">Rating</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#2EB85C">10yr</div><div class="demo-metric-lbl">Experience</div></div>
              </div>
            </div>`,
          overlayTitle: 'Dark Premium', overlaySub: '10 pages, CMS, CRM'
        },
        {
          name: 'Vision Pro Eye Care',
          desc: 'Navy dark theme, procedure animations, patient journey, online consultation booking.',
          tags: ['10 Pages', 'Animations', 'Booking', 'Blog'],
          bgStyle: 'background:linear-gradient(135deg,#030810,#060c1a)',
          emoji: '👁️', nameColor: '#4a90d9',
          overlayTitle: 'Navy Precision', overlaySub: 'Eye care specialist'
        },
        {
          name: 'MindWell Institute',
          desc: 'Calming purple theme, anonymous booking, therapist profiles, mental health blog.',
          tags: ['10 Pages', 'Anonymous Book', 'Blog', 'CRM'],
          bgStyle: 'background:linear-gradient(135deg,#080412,#0d0618)',
          emoji: '🧠', nameColor: '#a855f7',
          overlayTitle: 'Purple & Calm', overlaySub: 'Mental health clinic'
        }
      ],
      platinum: [
        {
          name: 'Élite Medical Centre',
          desc: 'Full enterprise hospital — patient portal, doctor booking, e-pharmacy, appointment management.',
          tags: ['Unlimited Pages', 'Patient Portal', 'Admin Dashboard', 'E-Pharmacy'],
          previewHTML: `
            <div class="demo-clinic-p">
              <div class="demo-nav" style="background:#fff;border-bottom:1px solid rgba(0,0,0,.06)">
                <span style="color:#111;font-family:'Playfair Display',serif;font-size:15px;font-weight:700;font-style:italic">Élite Medical</span>
                <span style="border:1px solid #111;color:#111;padding:7px 16px;font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase">Patient Portal</span>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr">
                <div class="demo-hero">
                  <span style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:.22em;color:#999;text-transform:uppercase;display:block;margin-bottom:10px">World-Class Healthcare</span>
                  <div style="font-family:'Playfair Display',serif;font-size:18px;font-weight:900;color:#111;margin-bottom:8px">Where Precision<br>Meets Compassion.</div>
                  <div style="font-size:11px;color:#888;margin-bottom:14px">40+ doctors, 24/7 emergency, full patient portal access.</div>
                  <span style="background:#111;color:#fff;padding:10px 20px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Access Portal</span>
                </div>
                <div style="background:linear-gradient(135deg,#111,#222);display:flex;align-items:center;justify-content:center">
                  <div style="text-align:center"><div style="font-size:40px">🏥</div><div style="color:rgba(255,255,255,.5);font-size:10px;letter-spacing:.1em;text-transform:uppercase;margin-top:8px">Top 1% · 2024</div></div>
                </div>
              </div>
            </div>`,
          overlayTitle: 'Enterprise Editorial', overlaySub: 'Patient portal + CMS'
        },
        {
          name: 'PharmaCare Plus',
          desc: 'Online pharmacy — product catalog, prescription upload, delivery tracking, subscription refills.',
          tags: ['E-Commerce', 'Prescription Upload', 'Delivery Tracker', 'Subscriptions'],
          bgStyle: 'background:linear-gradient(135deg,#050508,#080810)',
          emoji: '💊', nameColor: '#E2E4EE',
          overlayTitle: 'Dark Pharmacy', overlaySub: 'Full e-pharmacy'
        },
        {
          name: 'SmilePerfect Dental Chain',
          desc: 'Multi-location dental chain, virtual smile simulation, treatment cost calculator, membership plans.',
          tags: ['Multi-Location', 'Smile Simulator', 'Membership', 'Calculator'],
          bgStyle: 'background:#fafaf8',
          emoji: '🦷', nameColor: '#111',
          overlayTitle: 'Luxury White', overlaySub: 'Premium dental chain'
        }
      ]
    }
  },

  lawyer: {
    label: '⚖️ Lawyer',
    tiers: {
      silver: [
        {
          name: 'Sharma & Associates',
          desc: 'Dark prestige gold design. Practice areas, attorney profiles, consultation form, testimonials.',
          tags: ['5 Pages', 'Consult Form', 'Practice Areas', 'WhatsApp'],
          previewHTML: `
            <div class="demo-law-s">
              <div class="demo-nav" style="border-bottom:1px solid rgba(201,168,76,.2);background:rgba(0,0,0,.3)">
                <span style="color:#C9A84C;font-family:'Playfair Display',serif;font-size:14px;font-weight:700">SHARMA & ASSOCIATES</span>
                <span style="background:#C9A84C;color:#000;padding:7px 14px;font-size:10px;font-weight:700">Free Consult</span>
              </div>
              <div class="demo-hero" style="background:radial-gradient(ellipse 50% 60% at 80% 40%,rgba(201,168,76,.1),transparent)">
                <span style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:.22em;color:#C9A84C;text-transform:uppercase;display:block;margin-bottom:10px">20+ Years Trusted Legal Service</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#F0EDE6;margin-bottom:8px">Your Rights.<br>Our <em style="color:#C9A84C">Mission.</em></div>
                <div style="font-size:11px;color:rgba(240,237,230,.5);margin-bottom:14px">Expert legal counsel for individuals and businesses.</div>
                <span style="background:#C9A84C;color:#000;padding:9px 20px;font-size:11px;font-weight:700">Schedule Consultation</span>
                <div style="display:flex;gap:6px;margin-top:12px;flex-wrap:wrap">
                  <span style="background:rgba(201,168,76,.08);border:1px solid rgba(201,168,76,.18);padding:4px 10px;font-size:10px;color:#C9A84C">Family Law</span>
                  <span style="background:rgba(201,168,76,.08);border:1px solid rgba(201,168,76,.18);padding:4px 10px;font-size:10px;color:#C9A84C">Criminal</span>
                  <span style="background:rgba(201,168,76,.08);border:1px solid rgba(201,168,76,.18);padding:4px 10px;font-size:10px;color:#C9A84C">Property</span>
                </div>
              </div>
            </div>`,
          overlayTitle: 'Dark Gold Prestige', overlaySub: 'Law firm, 5 pages'
        },
        {
          name: 'Patel Legal Services',
          desc: 'Clean blue professional theme for solo attorneys. Bio, practice areas, results, free consult CTA.',
          tags: ['5 Pages', 'Results', 'Calendar', 'Google Reviews'],
          bgStyle: 'background:linear-gradient(135deg,#f0f4ff,#fff)',
          emoji: '⚖️', nameColor: '#1e40af',
          overlayTitle: 'Professional Blue', overlaySub: 'Solo attorney'
        },
        {
          name: 'Nair & Partners',
          desc: 'Classic dark gold for corporate lawyers. Company representation, M&A focus, team showcase.',
          tags: ['5 Pages', 'Team', 'Corporate', 'WhatsApp'],
          bgStyle: 'background:#1a1200',
          emoji: '🏛️', nameColor: '#C9A84C',
          overlayTitle: 'Classic Dark Gold', overlaySub: 'Corporate law'
        }
      ],
      gold: [
        {
          name: 'Lexicon Law Group',
          desc: 'Split layout, case results tracker, team with credentials, legal blog, automated consultation booking.',
          tags: ['10 Pages', 'Case Results', 'Blog', 'CRM', 'Booking'],
          bgStyle: 'background:#060402',
          previewHTML: `
            <div style="background:#060402;height:240px;overflow:hidden;font-family:'DM Sans',sans-serif">
              <div style="background:#fff;padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e8e4d8">
                <span style="font-family:'Playfair Display',serif;font-size:14px;font-weight:700;color:#2c1810">LEXICON LAW GROUP</span>
                <span style="background:#2c1810;color:#fff;padding:7px 14px;font-size:10px;font-weight:700">Consult Now</span>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr">
                <div style="background:#2c1810;padding:24px 20px">
                  <span style="font-size:9px;letter-spacing:.22em;color:rgba(201,168,76,.8);text-transform:uppercase;font-family:'Space Mono',monospace;display:block;margin-bottom:10px">India's Top Rated · 2024</span>
                  <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#fff;margin-bottom:8px;line-height:1.1">Relentless.<br>Precise.<br>Winning.</div>
                  <span style="background:#C9A84C;color:#000;padding:9px 20px;font-size:11px;font-weight:700">Book Consultation</span>
                </div>
                <div style="background:#f7f5f0;padding:24px 20px">
                  <div style="display:flex;flex-direction:column;gap:8px">
                    <div style="padding:10px 14px;background:#fff;border-left:3px solid #C9A84C;font-size:12px;font-weight:600;color:#2c1810">Corporate Law & M&A</div>
                    <div style="padding:10px 14px;background:#fff;border-left:3px solid #C9A84C;font-size:12px;font-weight:600;color:#2c1810">Real Estate & Property</div>
                    <div style="padding:10px 14px;background:#fff;border-left:3px solid #C9A84C;font-size:12px;font-weight:600;color:#2c1810">Criminal Defense</div>
                  </div>
                </div>
              </div>
            </div>`,
          overlayTitle: 'Split Dark/Light', overlaySub: '10 pages, blog, CRM'
        },
        {
          name: 'Justice Partners',
          desc: 'High-contrast dark gold, win rate showcase, case type selector, emergency hotline integration.',
          tags: ['10 Pages', 'Win Rate', 'Emergency Line', 'Animations'],
          bgStyle: 'background:#060402',
          emoji: '🔱', nameColor: '#C9A84C',
          overlayTitle: 'Dark Prestige Gold', overlaySub: 'Criminal defense'
        },
        {
          name: 'CA Mehta & Co.',
          desc: 'Warm editorial for CA firm. Tax calculator widget, GST guide blog, service comparison.',
          tags: ['10 Pages', 'Tax Calculator', 'GST Blog', 'WhatsApp'],
          bgStyle: 'background:#f5f5f0',
          emoji: '📋', nameColor: '#2c1810',
          overlayTitle: 'Warm Editorial', overlaySub: 'CA firm'
        }
      ],
      platinum: [
        {
          name: 'Veritas & Cole',
          desc: 'Enterprise law firm — client portal, document sharing, case status tracker, retainer management.',
          tags: ['Client Portal', 'Case Tracker', 'Documents', 'Multi-Attorney CRM'],
          previewHTML: `
            <div style="background:#0a0a0f;height:240px;overflow:hidden;font-family:'DM Sans',sans-serif">
              <div style="padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(226,228,238,.1);background:rgba(0,0,0,.5)">
                <span style="font-family:'Playfair Display',serif;color:#E2E4EE;font-size:15px;font-weight:700;font-style:italic">Veritas & Cole</span>
                <span style="border:1px solid rgba(226,228,238,.3);color:#E2E4EE;padding:7px 14px;font-size:10px;font-weight:600;letter-spacing:.06em">Client Portal</span>
              </div>
              <div class="demo-hero" style="background:radial-gradient(ellipse 50% 60% at 80% 50%,rgba(226,228,238,.04),transparent)">
                <span style="font-size:9px;letter-spacing:.28em;color:rgba(226,228,238,.4);text-transform:uppercase;font-family:'Space Mono',monospace;display:block;margin-bottom:10px">Excellence in Legal Practice Since 1998</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#E2E4EE;margin-bottom:8px">Defining <em style="color:rgba(226,228,238,.5)">Legal</em><br>Excellence.</div>
                <div style="font-size:11px;color:rgba(226,228,238,.4);margin-bottom:14px">Top-tier litigation and corporate advisory.</div>
                <span style="background:#E2E4EE;color:#000;padding:9px 22px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Access Client Portal</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);background:rgba(226,228,238,.08)">
                <div style="background:#0a0a0f;padding:12px;text-align:center;border-right:1px solid rgba(226,228,238,.06)"><div style="font-family:'Playfair Display',serif;font-size:18px;font-weight:900;color:#E2E4EE">₹500Cr+</div><div style="font-size:9px;color:rgba(226,228,238,.35);letter-spacing:.06em;margin-top:2px">Value Protected</div></div>
                <div style="background:#0a0a0f;padding:12px;text-align:center;border-right:1px solid rgba(226,228,238,.06)"><div style="font-family:'Playfair Display',serif;font-size:18px;font-weight:900;color:#E2E4EE">1000+</div><div style="font-size:9px;color:rgba(226,228,238,.35);letter-spacing:.06em;margin-top:2px">Cases Won</div></div>
                <div style="background:#0a0a0f;padding:12px;text-align:center"><div style="font-family:'Playfair Display',serif;font-size:18px;font-weight:900;color:#E2E4EE">26yr</div><div style="font-size:9px;color:rgba(226,228,238,.35);letter-spacing:.06em;margin-top:2px">In Practice</div></div>
              </div>
            </div>`,
          overlayTitle: 'Platinum Minimalist', overlaySub: 'Client portal + CRM'
        },
        {
          name: 'Pinnacle Legal Group',
          desc: 'Multi-city firm — city-specific pages, attorney directory, practice area hubs, webinar platform.',
          tags: ['Multi-Location', 'Directory', 'Webinars', 'City Pages'],
          bgStyle: 'background:#080606',
          emoji: '🏛️', nameColor: '#E2E4EE',
          overlayTitle: 'Dark Enterprise', overlaySub: 'Multi-city law firm'
        },
        {
          name: 'Apex CA Group',
          desc: 'Full CA firm platform — client document portal, tax filing tracker, GST dashboard, payroll calculator.',
          tags: ['Client Portal', 'Tax Tracker', 'GST Dashboard', 'Payroll Calc'],
          bgStyle: 'background:#f9f7f2',
          emoji: '📊', nameColor: '#1a1a1a',
          overlayTitle: 'Premium Finance', overlaySub: 'Full CA suite'
        }
      ]
    }
  },

  startup: {
    label: '🚀 Startup',
    tiers: {
      silver: [
        {
          name: 'LaunchPad App',
          desc: 'Modern SaaS landing page, features section, pricing table, press logos, early access form.',
          tags: ['5 Pages', 'Waitlist', 'Press Logos', 'Pricing Table'],
          bgStyle: 'background:linear-gradient(135deg,#faf8ff,#fff)',
          emoji: '🚀', nameColor: '#5B21B6',
          overlayTitle: 'Modern SaaS', overlaySub: 'Startup landing'
        },
        {
          name: 'GreenTech India',
          desc: 'Clean green palette for sustainable startup. Mission, impact metrics, investor section, team.',
          tags: ['5 Pages', 'Impact Metrics', 'Investors', 'Team'],
          bgStyle: 'background:linear-gradient(135deg,#f0fff4,#fff)',
          emoji: '🌱', nameColor: '#059669',
          overlayTitle: 'Clean Green', overlaySub: 'Climate tech'
        },
        {
          name: 'AppForge Mobile',
          desc: 'Mobile app landing page with feature showcase, app store badges, reviews, download funnel.',
          tags: ['5 Pages', 'App Download', 'Reviews', 'App Store'],
          bgStyle: 'background:linear-gradient(135deg,#fff8f0,#fff)',
          emoji: '📱', nameColor: '#ea580c',
          overlayTitle: 'App Store Ready', overlaySub: 'Mobile app landing'
        }
      ],
      gold: [
        {
          name: 'Nexora AI Platform',
          desc: 'Dark premium AI product site, feature animations, use case pages, pricing comparison, blog.',
          tags: ['10 Pages', 'Animations', 'Pricing Table', 'Blog', 'Case Studies'],
          previewHTML: `
            <div style="background:#0a0608;height:240px;overflow:hidden;font-family:'DM Sans',sans-serif">
              <div style="padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(139,92,246,.15)">
                <span style="color:#8B5CF6;font-weight:800;font-size:15px">Nexora AI</span>
                <span style="background:#8B5CF6;color:#fff;padding:7px 16px;font-size:10px;font-weight:700;border-radius:3px">Try for Free</span>
              </div>
              <div class="demo-hero" style="background:radial-gradient(ellipse 60% 60% at 80% 50%,rgba(139,92,246,.1),transparent)">
                <span style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:.25em;color:#8B5CF6;text-transform:uppercase;display:block;margin-bottom:10px">AI-POWERED PLATFORM</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#fff;margin-bottom:8px">The Future of Work<br>is <em style="color:#8B5CF6">Intelligent.</em></div>
                <div style="font-size:11px;color:rgba(255,255,255,.45);margin-bottom:14px">Automate workflows, analyze data, grow with AI.</div>
                <span style="background:#8B5CF6;color:#fff;padding:9px 22px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Start Free — No Card</span>
              </div>
              <div class="demo-metrics" style="border-top:1px solid rgba(139,92,246,.1)">
                <div class="demo-metric"><div class="demo-metric-num" style="color:#8B5CF6">10K+</div><div class="demo-metric-lbl">Users</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#8B5CF6">99.9%</div><div class="demo-metric-lbl">Uptime</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#8B5CF6">4.9★</div><div class="demo-metric-lbl">Rating</div></div>
              </div>
            </div>`,
          overlayTitle: 'Dark AI Premium', overlaySub: '10 pages, animations'
        },
        {
          name: 'SecureShield',
          desc: 'Dark blue cyber theme, threat dashboard preview, compliance badges, enterprise pricing.',
          tags: ['10 Pages', 'Dashboard Preview', 'Enterprise', 'Compliance'],
          bgStyle: 'background:linear-gradient(135deg,#050b12,#080f18)',
          emoji: '🔐', nameColor: '#38bdf8',
          overlayTitle: 'Deep Tech Dark', overlaySub: 'Cybersecurity startup'
        },
        {
          name: 'FinFlow',
          desc: 'Fintech SaaS with live product demo, ROI calculator, regulatory compliance, investor deck.',
          tags: ['10 Pages', 'ROI Calculator', 'Demo', 'Compliance'],
          bgStyle: 'background:linear-gradient(135deg,#0a0f08,#0d1308)',
          emoji: '🏦', nameColor: '#22c55e',
          overlayTitle: 'FinTech Premium', overlaySub: 'Financial SaaS'
        }
      ],
      platinum: [
        {
          name: 'Strata Platform',
          desc: 'Full enterprise SaaS — product tours, API docs, enterprise pricing, customer success stories.',
          tags: ['Unlimited Pages', 'Product Tour', 'API Docs', 'Enterprise CRM'],
          bgStyle: 'background:#f8faff',
          emoji: '💻', nameColor: '#0F172A',
          overlayTitle: 'Enterprise SaaS', overlaySub: 'Full platform site'
        },
        {
          name: 'MobiDrive',
          desc: 'EV mobility startup — city coverage map, driver onboarding portal, live booking, investor section.',
          tags: ['Live Map', 'Driver Portal', 'Booking', 'Investor Kit'],
          bgStyle: 'background:linear-gradient(135deg,#070510,#0a0814)',
          emoji: '🚗', nameColor: '#E2E4EE',
          overlayTitle: 'Mobility Platform', overlaySub: 'City launch + booking'
        },
        {
          name: 'EduSpark LMS',
          desc: 'Full LMS — course marketplace, instructor dashboard, student portal, certificates, live classes.',
          tags: ['LMS', 'Course Store', 'Certificates', 'Live Classes'],
          bgStyle: 'background:#f8faff',
          emoji: '🎓', nameColor: '#1e40af',
          overlayTitle: 'EdTech Enterprise', overlaySub: 'Full LMS platform'
        }
      ]
    }
  },

  coach: {
    label: '🎓 Coach',
    tiers: {
      silver: [
        {
          name: 'Coach Riya',
          desc: 'Warm orange brand, transformation results, program packages, booking calendar, testimonials.',
          tags: ['5 Pages', 'Booking Calendar', 'Programs', 'Results'],
          bgStyle: 'background:linear-gradient(135deg,#fff8f4,#fff)',
          emoji: '🔥', nameColor: '#c2440e',
          overlayTitle: 'Warm Orange', overlaySub: 'Life coach, 5 pages'
        },
        {
          name: 'FitCoach Vikram',
          desc: 'Athletic blue design, transformation photos, online programs, free workout PDF lead magnet.',
          tags: ['5 Pages', 'PDF Lead Magnet', 'Programs', 'Before/After'],
          bgStyle: 'background:linear-gradient(135deg,#f5f8ff,#fff)',
          emoji: '💪', nameColor: '#2563eb',
          overlayTitle: 'Athletic Blue', overlaySub: 'Fitness coach'
        },
        {
          name: 'Mindful With Ananya',
          desc: 'Soft purple brand, meditation guides, 1:1 session booking, course preview, podcast links.',
          tags: ['5 Pages', 'Podcast', 'Booking', 'Courses'],
          bgStyle: 'background:linear-gradient(135deg,#fdf4ff,#fff)',
          emoji: '🧘‍♀️', nameColor: '#9333ea',
          overlayTitle: 'Soft Lavender', overlaySub: 'Mindfulness coach'
        }
      ],
      gold: [
        {
          name: 'Scale With Rohit',
          desc: 'Premium dark gold authority site — results, podcast player, blog, application funnel, video testimonials.',
          tags: ['10 Pages', 'Podcast', 'Application', 'Videos', 'Blog'],
          previewHTML: `
            <div class="demo-coach-g">
              <div style="padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(201,168,76,.15)">
                <span style="color:#C9A84C;font-family:'Playfair Display',serif;font-size:14px;font-weight:700;font-style:italic">Scale With Rohit</span>
                <span style="background:#C9A84C;color:#000;padding:7px 14px;font-size:10px;font-weight:700">Apply Now</span>
              </div>
              <div class="demo-hero" style="background:radial-gradient(ellipse 60% 60% at 80% 50%,rgba(201,168,76,.07),transparent)">
                <span style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:.22em;color:#C9A84C;text-transform:uppercase;display:block;margin-bottom:10px">Business Coach — 500+ Entrepreneurs Scaled</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#F0EDE6;margin-bottom:8px">I Help Founders<br><em style="color:#C9A84C">10× Their</em> Revenue.</div>
                <div style="font-size:11px;color:rgba(240,237,230,.45);margin-bottom:14px">Proven frameworks, accountability, and strategy.</div>
                <span style="background:#C9A84C;color:#000;padding:9px 28px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Apply for Coaching</span>
              </div>
              <div class="demo-metrics" style="border-top:1px solid rgba(201,168,76,.1)">
                <div class="demo-metric"><div class="demo-metric-num" style="color:#C9A84C">500+</div><div class="demo-metric-lbl">Clients</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#C9A84C">₹200Cr</div><div class="demo-metric-lbl">Generated</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#C9A84C">4.9★</div><div class="demo-metric-lbl">Rating</div></div>
              </div>
            </div>`,
          overlayTitle: 'Dark Gold Authority', overlaySub: '10 pages, podcast, blog'
        },
        {
          name: 'Dr. Nisha Speaks',
          desc: 'Motivational speaker — keynote topics, speaking reel, event booking, book launch, media features.',
          tags: ['10 Pages', 'Video Reel', 'Book', 'Speaking', 'Events'],
          bgStyle: 'background:#060406',
          emoji: '🎤', nameColor: '#C9A84C',
          overlayTitle: 'Speaker Authority', overlaySub: 'Speaker + coaching'
        },
        {
          name: 'Wealth With Deepak',
          desc: 'Finance coach with portfolio calculator, free masterclass signup, course marketplace.',
          tags: ['10 Pages', 'Calculator', 'Masterclass', 'Courses'],
          bgStyle: 'background:linear-gradient(135deg,#030808,#050d0d)',
          emoji: '📈', nameColor: '#10b981',
          overlayTitle: 'Finance Green', overlaySub: 'Investment coach'
        }
      ],
      platinum: [
        {
          name: 'The Priya Method',
          desc: 'Full coaching empire — LMS academy, book store, membership community, podcast, speaking bookings.',
          tags: ['LMS Academy', 'Store', 'Community', 'Podcast', 'Affiliates'],
          bgStyle: 'background:#fafaf9',
          emoji: '👑', nameColor: '#1a1a1a',
          overlayTitle: 'Luxury Editorial', overlaySub: 'Academy + store + community'
        },
        {
          name: 'Global Coach Aarav',
          desc: 'International coaching — multi-language, Zoom integration, cohort-based courses, accountability portal.',
          tags: ['Multi-language', 'Zoom API', 'Cohorts', 'Portal'],
          bgStyle: 'background:linear-gradient(135deg,#050408,#080610)',
          emoji: '🌍', nameColor: '#E2E4EE',
          overlayTitle: 'Global Platform', overlaySub: 'Multi-language LMS'
        },
        {
          name: 'FitEmpire',
          desc: 'Full fitness brand — workout app integration, subscription plans, recipe store, affiliate program.',
          tags: ['App Integration', 'Subscriptions', 'Store', 'Affiliates'],
          bgStyle: 'background:#f7f8fa',
          emoji: '🏋️', nameColor: '#0F172A',
          overlayTitle: 'Fitness Brand Empire', overlaySub: 'App + courses + merch'
        }
      ]
    }
  },

  restaurant: {
    label: '🍽️ Restaurant',
    tiers: {
      silver: [
        {
          name: 'Spice Garden',
          desc: 'Warm red palette, online menu, table reservation, dish gallery, WhatsApp order button.',
          tags: ['5 Pages', 'Menu', 'Reservation', 'WhatsApp'],
          previewHTML: `
            <div class="demo-rest-s">
              <div class="demo-nav" style="background:#fff;border-bottom:1px solid #eee">
                <span style="font-family:'Playfair Display',serif;font-size:14px;font-weight:700;color:#c0392b">Spice Garden</span>
                <span style="background:#c0392b;color:#fff;padding:7px 14px;font-size:10px;font-weight:700;border-radius:3px">Order Online</span>
              </div>
              <div class="demo-hero" style="background:linear-gradient(135deg,#fff9f9,#fff);text-align:center">
                <span style="background:#fde8e8;color:#c0392b;padding:3px 10px;border-radius:100px;font-size:9px;font-weight:700;text-transform:uppercase;display:inline-block;margin-bottom:10px">🌶️ Authentic Indian Cuisine</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#111;margin-bottom:8px">Food Made<br>with Passion.</div>
                <div style="font-size:11px;color:#888;margin-bottom:14px">Fresh ingredients. Family recipes. Dine in or order online.</div>
                <div style="display:flex;gap:6px;justify-content:center;margin-bottom:14px">
                  <span style="background:#c0392b;color:#fff;padding:8px 16px;font-size:11px;font-weight:700;border-radius:3px">Order Now</span>
                  <span style="border:1px solid #c0392b;color:#c0392b;padding:8px 16px;font-size:11px;font-weight:700;border-radius:3px">Reserve Table</span>
                </div>
                <div style="display:flex;gap:8px;justify-content:center">
                  <div style="background:#fff;border:1px solid #eee;border-radius:6px;padding:8px 12px;text-align:center;min-width:70px"><div style="font-size:18px">🍛</div><div style="font-size:10px;font-weight:600;color:#111">Butter Chicken</div><div style="font-size:10px;color:#c0392b;font-weight:700">₹320</div></div>
                  <div style="background:#fff;border:1px solid #eee;border-radius:6px;padding:8px 12px;text-align:center;min-width:70px"><div style="font-size:18px">🫓</div><div style="font-size:10px;font-weight:600;color:#111">Garlic Naan</div><div style="font-size:10px;color:#c0392b;font-weight:700">₹60</div></div>
                </div>
              </div>
            </div>`,
          overlayTitle: 'Warm & Inviting', overlaySub: 'Restaurant + menu'
        },
        {
          name: 'The Brew House',
          desc: 'Cozy warm café aesthetic, coffee menu with photos, loyalty section, event hosting, Instagram feed.',
          tags: ['5 Pages', 'Menu', 'Events', 'Loyalty'],
          bgStyle: 'background:linear-gradient(135deg,#f5f0e8,#fff)',
          emoji: '☕', nameColor: '#5c3317',
          overlayTitle: 'Cozy Coffee', overlaySub: 'Café website'
        },
        {
          name: 'PizzaForte',
          desc: 'Quick service pizza brand — menu builder, combo deals, Zomato/Swiggy links, delivery zone map.',
          tags: ['5 Pages', 'Delivery Map', 'Combos', 'Swiggy Link'],
          bgStyle: 'background:linear-gradient(135deg,#fff8ee,#fff)',
          emoji: '🍕', nameColor: '#c2440e',
          overlayTitle: 'Fast & Fun', overlaySub: 'QSR website'
        }
      ],
      gold: [
        {
          name: 'Ember & Oak Fine Dining',
          desc: 'Dark luxury restaurant, animated menu, chef story, event bookings, wine pairing, private dining.',
          tags: ['10 Pages', 'Animated Menu', 'Private Dining', 'Events'],
          previewHTML: `
            <div style="background:#060404;height:240px;overflow:hidden;font-family:'DM Sans',sans-serif">
              <div style="padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(201,120,30,.2)">
                <span style="font-family:'Playfair Display',serif;color:#E07820;font-size:15px;font-weight:700;font-style:italic">Ember & Oak</span>
                <span style="background:#E07820;color:#fff;padding:7px 14px;font-size:10px;font-weight:700">Reserve Now</span>
              </div>
              <div class="demo-hero" style="background:radial-gradient(ellipse 50% 60% at 80% 50%,rgba(224,120,32,.08),transparent)">
                <span style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:.22em;color:#E07820;text-transform:uppercase;display:block;margin-bottom:10px">Fine Dining · Bengaluru · Est. 2018</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#F8EFE0;margin-bottom:8px">Where Fire<br>Meets <em style="color:#E07820">Flavour.</em></div>
                <div style="font-size:11px;color:rgba(248,239,224,.45);margin-bottom:14px">Award-winning Chef Raghav. 7-course tasting menu.</div>
                <span style="background:#E07820;color:#fff;padding:9px 22px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Make a Reservation</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);background:rgba(224,120,32,.08)">
                <div style="background:#060404;padding:12px;text-align:center;border-right:1px solid rgba(224,120,32,.08)"><div style="font-size:18px">🥩</div><div style="font-size:10px;color:#E07820;font-weight:700">₹2,800</div></div>
                <div style="background:#060404;padding:12px;text-align:center;border-right:1px solid rgba(224,120,32,.08)"><div style="font-size:18px">🦞</div><div style="font-size:10px;color:#E07820;font-weight:700">₹1,600</div></div>
                <div style="background:#060404;padding:12px;text-align:center"><div style="font-size:18px">🍫</div><div style="font-size:10px;color:#E07820;font-weight:700">₹900</div></div>
              </div>
            </div>`,
          overlayTitle: 'Dark Fine Dining', overlaySub: 'Animated + events'
        },
        {
          name: 'GreenBowl Chain',
          desc: 'Dark green health food — calorie tracker, meal plan builder, franchise inquiry, subscription service.',
          tags: ['10 Pages', 'Meal Planner', 'Subscription', 'Franchise'],
          bgStyle: 'background:linear-gradient(135deg,#040806,#060c09)',
          emoji: '🍱', nameColor: '#84cc16',
          overlayTitle: 'Health Dark', overlaySub: 'Healthy food chain'
        },
        {
          name: 'Sakura Japanese',
          desc: 'Japanese dark site — sushi menu with photos, omakase booking, sake pairing guide, chef profiles.',
          tags: ['10 Pages', 'Omakase', 'Chef Profiles', 'Blog'],
          bgStyle: 'background:linear-gradient(135deg,#0c0804,#100c06)',
          emoji: '🍣', nameColor: '#E07820',
          overlayTitle: 'Asian Elegance', overlaySub: 'Japanese cuisine'
        }
      ],
      platinum: [
        {
          name: 'Terroir Restaurant',
          desc: 'Full dining platform — live seasonal menu, wine pairings, private event portal, gift vouchers, loyalty.',
          tags: ['Live Menu', 'Events Portal', 'Gift Vouchers', 'Loyalty Program'],
          bgStyle: 'background:#f5f0e8',
          emoji: '🏆', nameColor: '#2c1a0e',
          overlayTitle: 'Fine Dining Empire', overlaySub: 'Full experience platform'
        },
        {
          name: 'Burger Republic Chain',
          desc: 'Multi-outlet chain — location finder, online ordering, loyalty app, franchise portal, nutritional database.',
          tags: ['Multi-Location', 'Online Order', 'Franchise Portal', 'Loyalty App'],
          bgStyle: 'background:#040404',
          emoji: '🍔', nameColor: '#E2E4EE',
          overlayTitle: 'Chain Enterprise', overlaySub: '50-outlet ordering system'
        },
        {
          name: 'Sugarcraft Studio',
          desc: 'Luxury bakery — 3D cake configurator, custom order form, gift delivery, wholesale, subscription boxes.',
          tags: ['Cake Configurator', 'Gift Delivery', 'Subscription', 'Wholesale'],
          bgStyle: 'background:#f9f5ee',
          emoji: '🎂', nameColor: '#8b2252',
          overlayTitle: 'Luxury Bakery', overlaySub: 'Custom orders + store'
        }
      ]
    }
  },

  ecommerce: {
    label: '🛍️ E-Commerce',
    tiers: {
      silver: [
        {
          name: 'FashionHive Store',
          desc: 'Clean fashion catalog, product filters, Razorpay checkout, size guide, customer reviews.',
          tags: ['5 Pages', 'Product Catalog', 'Razorpay', 'Size Guide'],
          bgStyle: 'background:linear-gradient(135deg,#fdf8ff,#fff)',
          emoji: '👗', nameColor: '#5B21B6',
          overlayTitle: 'Clean Fashion', overlaySub: 'Starter e-commerce'
        },
        {
          name: 'HomeDecor Hub',
          desc: 'Minimalist home decor store, product categories, bundle deals, room inspiration section.',
          tags: ['5 Pages', 'Bundles', 'Categories', 'WhatsApp'],
          bgStyle: 'background:#f5f5f5',
          emoji: '🪑', nameColor: '#111',
          overlayTitle: 'Minimal Home', overlaySub: 'Decor store'
        },
        {
          name: 'SpiceBox India',
          desc: 'Food & spice e-commerce, product ratings, recipe section, bulk order form, delivery info.',
          tags: ['5 Pages', 'Ratings', 'Recipes', 'Bulk Orders'],
          bgStyle: 'background:linear-gradient(135deg,#fff8f0,#fff)',
          emoji: '🌶️', nameColor: '#c2440e',
          overlayTitle: 'Warm & Earthy', overlaySub: 'Food e-commerce'
        }
      ],
      gold: [
        {
          name: 'LuxeFashion',
          desc: 'Premium fashion brand — lookbook, wishlist, style quiz, multi-currency, Instagram shop sync.',
          tags: ['10 Pages', 'Lookbook', 'Wishlist', 'Style Quiz', 'Instagram Sync'],
          previewHTML: `
            <div style="background:#0a0408;height:240px;overflow:hidden;font-family:'DM Sans',sans-serif">
              <div style="padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(201,168,76,.15)">
                <span style="font-family:'Playfair Display',serif;color:#C9A84C;font-size:15px;font-weight:700;font-style:italic">LuxeFashion</span>
                <span style="background:#C9A84C;color:#000;padding:7px 14px;font-size:10px;font-weight:700;letter-spacing:.06em">Shop Now</span>
              </div>
              <div class="demo-hero" style="background:radial-gradient(ellipse 60% 60% at 80% 50%,rgba(201,168,76,.07),transparent)">
                <span style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:.22em;color:#C9A84C;text-transform:uppercase;display:block;margin-bottom:10px">New Collection · Winter 2024</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#F0EDE6;margin-bottom:8px">Wear Your<br><em style="color:#C9A84C">Confidence.</em></div>
                <div style="font-size:11px;color:rgba(240,237,230,.45);margin-bottom:14px">Premium fashion. Fast delivery. Easy returns.</div>
                <span style="background:#C9A84C;color:#000;padding:9px 22px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Shop Collection</span>
              </div>
              <div class="demo-metrics" style="border-top:1px solid rgba(201,168,76,.1)">
                <div class="demo-metric"><div class="demo-metric-num" style="color:#C9A84C">500+</div><div class="demo-metric-lbl">Products</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#C9A84C">Free</div><div class="demo-metric-lbl">Delivery</div></div>
                <div class="demo-metric"><div class="demo-metric-num" style="color:#C9A84C">30 Day</div><div class="demo-metric-lbl">Returns</div></div>
              </div>
            </div>`,
          overlayTitle: 'Dark Fashion Gold', overlaySub: '10 pages, lookbook'
        },
        {
          name: 'TechZone Electronics',
          desc: 'Electronics store — spec comparison, EMI calculator, service center finder, brand pages.',
          tags: ['10 Pages', 'Spec Compare', 'EMI Calc', 'Service Map'],
          bgStyle: 'background:linear-gradient(135deg,#050912,#07101e)',
          emoji: '💻', nameColor: '#60a5fa',
          overlayTitle: 'Tech Dark Blue', overlaySub: 'Electronics store'
        },
        {
          name: 'OrganicRoots',
          desc: 'Organic food brand — subscription boxes, farm-to-table story, recipe blog, loyalty points.',
          tags: ['10 Pages', 'Subscriptions', 'Blog', 'Loyalty Points'],
          bgStyle: 'background:linear-gradient(135deg,#f0f7ea,#fff)',
          emoji: '🥬', nameColor: '#166534',
          overlayTitle: 'Organic Green', overlaySub: 'Subscription food'
        }
      ],
      platinum: [
        {
          name: 'StyleVault Marketplace',
          desc: 'Full fashion marketplace — multi-vendor, influencer affiliate system, AR try-on, loyalty.',
          tags: ['Multi-Vendor', 'AR Try-On', 'Affiliate', 'Loyalty', 'Analytics'],
          previewHTML: `
            <div style="background:#fafaf9;height:240px;overflow:hidden;font-family:'DM Sans',sans-serif">
              <div style="background:#fff;padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(0,0,0,.06)">
                <span style="font-weight:800;font-size:15px;color:#0F172A">StyleVault</span>
                <div style="display:flex;gap:8px;align-items:center"><span style="color:#94a3b8;font-size:11px">🛒 Cart (3)</span><span style="background:#0F172A;color:#fff;padding:7px 14px;font-size:10px;font-weight:700">Shop</span></div>
              </div>
              <div class="demo-hero" style="background:#fff;border-bottom:1px solid rgba(0,0,0,.06)">
                <span style="font-size:9px;letter-spacing:.22em;color:#94a3b8;text-transform:uppercase;font-family:'Space Mono',monospace;display:block;margin-bottom:10px">India's Largest Fashion Platform</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#0F172A;margin-bottom:8px">1,000+ Brands.<br>One Destination.</div>
                <div style="font-size:11px;color:#64748b;margin-bottom:14px">AR try-on, influencer picks, exclusive drops.</div>
                <span style="background:#0F172A;color:#fff;padding:9px 22px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Explore Now</span>
              </div>
              <div style="display:flex;background:#f8f9fc;border-top:1px solid rgba(0,0,0,.06)">
                <div style="flex:1;padding:10px;text-align:center;border-right:1px solid rgba(0,0,0,.06)"><div style="font-size:12px;font-weight:700;color:#0F172A">1000+</div><div style="font-size:9px;color:#94a3b8">Brands</div></div>
                <div style="flex:1;padding:10px;text-align:center;border-right:1px solid rgba(0,0,0,.06)"><div style="font-size:12px;font-weight:700;color:#0F172A">Free</div><div style="font-size:9px;color:#94a3b8">Returns</div></div>
                <div style="flex:1;padding:10px;text-align:center"><div style="font-size:12px;font-weight:700;color:#0F172A">AR</div><div style="font-size:9px;color:#94a3b8">Try-On</div></div>
              </div>
            </div>`,
          overlayTitle: 'Full Marketplace', overlaySub: 'Multi-vendor + AR'
        },
        {
          name: 'PetParadise',
          desc: 'Full pet store — vet booking, subscription food, breed guides, community forum, grooming booking.',
          tags: ['E-Commerce', 'Vet Booking', 'Subscription', 'Community'],
          bgStyle: 'background:linear-gradient(135deg,#f0f8ff,#fff)',
          emoji: '🐾', nameColor: '#0369a1',
          overlayTitle: 'Full Pet Platform', overlaySub: 'Store + community'
        },
        {
          name: 'WholesaleHub B2B',
          desc: 'B2B wholesale platform — bulk ordering, GST invoicing, dealer accounts, price tier management.',
          tags: ['B2B Wholesale', 'GST Invoicing', 'Dealer Portal', 'Price Tiers'],
          bgStyle: 'background:#040408',
          emoji: '🏭', nameColor: '#E2E4EE',
          overlayTitle: 'B2B Enterprise', overlaySub: 'Wholesale + dealer portal'
        }
      ]
    }
  },

  contractor: {
    label: '🏗️ Contractor',
    tiers: {
      silver: [
        {
          name: 'BuildRight Construction',
          desc: 'Project portfolio gallery, quote request form, team credentials, testimonials, service area map.',
          tags: ['5 Pages', 'Gallery', 'Quote Form', 'Map'],
          bgStyle: 'background:linear-gradient(135deg,#0a0704,#111)',
          emoji: '🏗️', nameColor: '#C9A84C',
          overlayTitle: 'Silver Builder', overlaySub: 'Portfolio + quote form'
        },
        {
          name: 'SwiftPlumb Services',
          desc: 'Plumbing service website — emergency hotline, service list, before/after photos, Google reviews.',
          tags: ['5 Pages', 'Emergency Line', 'Reviews', 'WhatsApp'],
          bgStyle: 'background:linear-gradient(135deg,#f0f4ff,#fff)',
          emoji: '🔧', nameColor: '#1d4ed8',
          overlayTitle: 'Professional Blue', overlaySub: 'Plumbing services'
        },
        {
          name: 'SolarEdge Install',
          desc: 'Solar installation company — savings calculator, product showcase, certifications, inquiry form.',
          tags: ['5 Pages', 'Savings Calc', 'Certifications', 'Inquiry'],
          bgStyle: 'background:linear-gradient(135deg,#fffbf0,#fff)',
          emoji: '☀️', nameColor: '#ca8a04',
          overlayTitle: 'Solar Yellow', overlaySub: 'Solar installation'
        }
      ],
      gold: [
        {
          name: 'Luxe Interiors',
          desc: 'Luxury portfolio — before/after sliders, style quiz, 3D render showcase, budget calculator.',
          tags: ['10 Pages', 'Before/After', 'Style Quiz', 'Budget Calc', 'Blog'],
          bgStyle: 'background:linear-gradient(135deg,#faf8f4,#f5f0e8)',
          emoji: '🪑', nameColor: '#2c1810',
          overlayTitle: 'Gold Interior', overlaySub: 'Design + 3D renders'
        },
        {
          name: 'ProBuild Group',
          desc: 'Construction company — project timeline showcase, material calculator, subcontractor network.',
          tags: ['10 Pages', 'Timeline', 'Calculator', 'Subcontractors'],
          bgStyle: 'background:linear-gradient(135deg,#0a0806,#111),',
          emoji: '🏢', nameColor: '#C9A84C',
          overlayTitle: 'Dark Gold Build', overlaySub: 'Full construction site'
        },
        {
          name: 'SparkElectrics',
          desc: 'Electrical services — commercial & residential, certifications, emergency service, client portal.',
          tags: ['10 Pages', 'Emergency', 'Certifications', 'Client Portal'],
          bgStyle: 'background:linear-gradient(135deg,#040608,#0a0c12)',
          emoji: '⚡', nameColor: '#eab308',
          overlayTitle: 'Electric Dark', overlaySub: 'Commercial electrical'
        }
      ],
      platinum: [
        {
          name: 'Arcform Architecture',
          desc: 'Architecture firm — project CMS, 3D walkthrough integration, permit tracking, client dashboard.',
          tags: ['3D Walkthrough', 'Client Portal', 'Progress Tracker', 'CMS'],
          bgStyle: 'background:linear-gradient(135deg,#05080c,#090e14)',
          emoji: '🏛️', nameColor: '#E2E4EE',
          overlayTitle: 'Platinum Architecture', overlaySub: 'Full project management'
        },
        {
          name: 'RealEstate Pro',
          desc: 'Real estate developer — property listings, virtual tours, EMI calculator, lead management.',
          tags: ['Property Listings', 'Virtual Tours', 'EMI Calc', 'Lead CRM'],
          bgStyle: 'background:#fafaf8',
          emoji: '🏠', nameColor: '#1a1a1a',
          overlayTitle: 'Premium Real Estate', overlaySub: 'Listings + virtual tours'
        },
        {
          name: 'GreenBuild Sustainable',
          desc: 'Sustainable construction — LEED certification showcase, carbon calculator, green material database.',
          tags: ['LEED Showcase', 'Carbon Calc', 'Material DB', 'Client Portal'],
          bgStyle: 'background:linear-gradient(135deg,#050c08,#080f0a)',
          emoji: '🌿', nameColor: '#22c55e',
          overlayTitle: 'Eco Enterprise', overlaySub: 'Sustainable construction'
        }
      ]
    }
  },

  freelancer: {
    label: '💼 Freelancer',
    tiers: {
      silver: [
        {
          name: 'Alex.Design Portfolio',
          desc: 'Minimal white portfolio, project gallery, skills section, resume download, Calendly booking.',
          tags: ['5 Pages', 'Resume', 'Calendly', 'Gallery'],
          bgStyle: 'background:#fff',
          emoji: '✏️', nameColor: '#111',
          overlayTitle: 'Clean White', overlaySub: 'Designer portfolio'
        },
        {
          name: 'WriteRight Priya',
          desc: 'Content writer portfolio — niche showcase, writing samples, client logos, package pricing.',
          tags: ['5 Pages', 'Samples', 'Packages', 'Client Logos'],
          bgStyle: 'background:linear-gradient(135deg,#fdf8ff,#fff)',
          emoji: '📝', nameColor: '#7c3aed',
          overlayTitle: 'Purple Writer', overlaySub: 'Copywriter portfolio'
        },
        {
          name: 'SnapShot Studio',
          desc: 'Photography portfolio, gallery categories, session packages, Instagram feed, booking form.',
          tags: ['5 Pages', 'Gallery', 'Packages', 'Booking'],
          bgStyle: 'background:#111',
          emoji: '📸', nameColor: '#fff',
          overlayTitle: 'Dark Photography', overlaySub: 'Photo portfolio'
        }
      ],
      gold: [
        {
          name: 'Dev_Aryan Portfolio',
          desc: 'Dark terminal developer portfolio — GitHub integration, case studies, tech stack, project inquiry.',
          tags: ['10 Pages', 'GitHub API', 'Case Studies', 'Blog', 'Tech Stack'],
          previewHTML: `
            <div style="background:#070508;height:240px;overflow:hidden;font-family:'Space Mono',monospace">
              <div style="padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(201,168,76,.15)">
                <span style="color:#C9A84C;font-size:13px;font-weight:700;letter-spacing:.15em">DEV_ARYAN</span>
                <span style="background:#C9A84C;color:#000;padding:7px 14px;font-size:9px;font-weight:700;letter-spacing:.1em">HIRE ME</span>
              </div>
              <div style="padding:20px">
                <span style="font-size:9px;letter-spacing:.25em;color:rgba(201,168,76,.6);text-transform:uppercase;display:block;margin-bottom:10px">Full Stack Developer · 6yr Exp</span>
                <div style="font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#F0EDE6;margin-bottom:8px">I Build Fast,<br><em style="color:#C9A84C">Scalable</em> Products.</div>
                <div style="font-size:11px;color:rgba(240,237,230,.4);margin-bottom:14px;font-family:'DM Sans',sans-serif">React · Node.js · AWS · PostgreSQL</div>
                <span style="background:#C9A84C;color:#000;padding:9px 22px;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-family:'DM Sans',sans-serif">View My Work</span>
              </div>
              <div style="display:flex;border-top:1px solid rgba(201,168,76,.1);position:absolute;bottom:0;left:0;right:0">
                <div style="flex:1;padding:10px;border-right:1px solid rgba(201,168,76,.08);text-align:center"><div style="font-family:'Playfair Display',serif;font-size:16px;font-weight:900;color:#C9A84C">30+</div><div style="font-size:9px;color:rgba(255,255,255,.3);font-family:'DM Sans',sans-serif">Projects</div></div>
                <div style="flex:1;padding:10px;border-right:1px solid rgba(201,168,76,.08);text-align:center"><div style="font-family:'Playfair Display',serif;font-size:16px;font-weight:900;color:#C9A84C">4.9★</div><div style="font-size:9px;color:rgba(255,255,255,.3);font-family:'DM Sans',sans-serif">Rating</div></div>
                <div style="flex:1;padding:10px;text-align:center"><div style="font-family:'Playfair Display',serif;font-size:16px;font-weight:900;color:#C9A84C">6yr</div><div style="font-size:9px;color:rgba(255,255,255,.3);font-family:'DM Sans',sans-serif">Exp</div></div>
              </div>
            </div>`,
          overlayTitle: 'Dark Developer', overlaySub: 'Code + case studies'
        },
        {
          name: 'BrandSpark Agency',
          desc: 'Design agency portfolio — case study deep-dives, service packages, team, client onboarding.',
          tags: ['10 Pages', 'Case Studies', 'Packages', 'Onboarding'],
          bgStyle: 'background:linear-gradient(135deg,#040306,#080612)',
          emoji: '💡', nameColor: '#f59e0b',
          overlayTitle: 'Agency Gold', overlaySub: 'Design agency'
        },
        {
          name: 'VoiceOver Pro',
          desc: 'Voice artist portfolio — audio samples player, demo reel, language list, studio specs, booking.',
          tags: ['10 Pages', 'Audio Player', 'Demo Reel', 'Booking'],
          bgStyle: 'background:linear-gradient(135deg,#f5f8ff,#fff)',
          emoji: '🎙️', nameColor: '#1d4ed8',
          overlayTitle: 'Professional Blue', overlaySub: 'Voice artist'
        }
      ],
      platinum: [
        {
          name: 'Priya Lens Studio',
          desc: 'Photography empire — client gallery portal, print store, session booking, preset store.',
          tags: ['Client Gallery', 'Print Store', 'Session Booking', 'Preset Shop'],
          bgStyle: 'background:linear-gradient(135deg,#f8f4f0,#f2ece6)',
          emoji: '📸', nameColor: '#2c1810',
          overlayTitle: 'Photography Empire', overlaySub: 'Gallery + store'
        },
        {
          name: 'The Content Studio',
          desc: 'Full-service content agency — retainer packages, client portal, content calendar, team directory.',
          tags: ['Client Portal', 'Content Calendar', 'Retainer', 'Team'],
          bgStyle: 'background:#fafaf9',
          emoji: '🎬', nameColor: '#1a1a1a',
          overlayTitle: 'Content Agency', overlaySub: 'Full agency platform'
        },
        {
          name: 'CodeForge Labs',
          desc: 'Software studio — product showcase, tech blog, hiring page, client case studies, SaaS tools.',
          tags: ['Product Showcase', 'Tech Blog', 'Hiring', 'Case Studies'],
          bgStyle: 'background:linear-gradient(135deg,#050510,#070714)',
          emoji: '⚙️', nameColor: '#6366f1',
          overlayTitle: 'Tech Studio', overlaySub: 'Full software studio'
        }
      ]
    }
  }

};

/* ── PORTFOLIO RENDERER ───────────────────────────────────── */
const PortfolioRenderer = {

  init() {
    this.renderAll();
  },

  renderAll() {
    Object.keys(PORTFOLIO).forEach(catKey => {
      const cat = PORTFOLIO[catKey];
      const section = document.getElementById('cat-' + catKey);
      if (!section) return;
      section.innerHTML = this.buildCategory(catKey, cat);
    });
  },

  buildCategory(catKey, cat) {
    const tierLabels = { silver: 'Silver', gold: 'Gold', platinum: 'Platinum' };
    const tierPrices = { silver: '₹14,999', gold: '₹29,999', platinum: '₹59,999' };
    const tierClass  = { silver: 'silver', gold: 'gold', platinum: 'plat' };

    let html = '';
    ['silver', 'gold', 'platinum'].forEach(tier => {
      const items = cat.tiers[tier];
      html += `
        <div class="tier-group">
          <div class="tier-header">
            <span class="tier-badge ${tierClass[tier]}">
              ${tier === 'silver' ? '🥈' : tier === 'gold' ? '🥇' : '💎'} ${tierLabels[tier]} — ${tierPrices[tier]}
            </span>
            <div class="tier-divider"></div>
          </div>
          <div class="portfolio-grid">
            ${items.map(item => this.buildCard(item, tier, tierLabels[tier])).join('')}
          </div>
        </div>`;
    });
    return html;
  },

  buildCard(item, tier, tierLabel) {
    const preview = item.previewHTML
      ? `<div class="port-preview">${item.previewHTML}<div class="port-overlay"><div class="overlay-text">${item.overlayTitle}<span>${item.overlaySub}</span></div></div></div>`
      : `<div class="port-preview"><div class="preview-placeholder" style="${item.bgStyle || 'background:var(--card)'}">
           <span class="preview-emoji">${item.emoji || '🌐'}</span>
           <span class="preview-name" style="color:${item.nameColor || '#fff'}">${item.name}</span>
         </div>
         <div class="port-overlay"><div class="overlay-text">${item.overlayTitle || tierLabel}<span>${item.overlaySub || ''}</span></div></div>
        </div>`;

    const tags = item.tags.map(t => `<span class="port-tag">${t}</span>`).join('');

    return `
      <div class="port-card reveal">
        ${preview}
        <div class="port-info">
          <div class="port-cat">${tierLabel} Plan</div>
          <div class="port-name">${item.name}</div>
          <p class="port-desc">${item.desc}</p>
          <div class="port-tags">${tags}</div>
        </div>
      </div>`;
  }
};

// Auto-init when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  PortfolioRenderer.init();
});
