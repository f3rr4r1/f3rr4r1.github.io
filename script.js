/**
 * 1337Ops — Tech Warehouse Store
 * 8 Individual Service Aisles modeled on industrial hardware-warehouse end-cap signage
 * (Aisle 1: AI Automation -> Aisle 8: Project Management) + Interactive Shopping Cart & Live Chat
 */
(() => {
    'use strict';

    const STORAGE_KEY = '1337ops_service_cart_v1';
    const CONTACT_EMAIL = 'payton@1337ops.tech';

    // =========================================================
    // 8 INDIVIDUAL STOCKED SERVICE AISLES (Matching Entrance List!)
    // AI Automation - Starlink - IT Consulting - Network - VoIP - WEB DEV - Security - Project Management
    // =========================================================
    const SERVICES = [
        {
            id: 'ai-agents',
            aisleNum: 1,
            aisle: 'AISLE 1',
            itemNum: 'ITEM #133701',
            deptTitle: 'AI Automation',
            shortTitle: 'AI Automation',
            titleInCap: true,
            signImage: 'ai-robot-sign.jpg',
            badge: 'TOP SELLER',
            edition: 'AUTONOMOUS EDITION',
            title: 'AI Agents & Automation',
            summary: 'Production-ready autonomous AI agents and custom workflows that eliminate manual busywork across CRMs, docs, and operations.',
            slats: ['Saved Hours', 'Faster Response Times', 'Recovered Revenue'],
            stack: ['n8n', 'LangGraph', 'RAG Pipelines'],
            tiers: ['Prototype', 'Turnkey Build', 'Managed AI'],
            defaultTier: 'Turnkey Build',
            timeline: '2–6 Weeks Production Rollout',
            deliverables: [
                'Custom autonomous AI agents (n8n, LangChain, LangGraph)',
                'Private RAG pipelines & enterprise knowledge bases',
                'CRM, ERP, inbox & internal API workflow orchestration',
                'Prompt engineering, guardrails & deterministic evals',
                'Staging validation on real business data before launch',
                'Ongoing model optimization & SLA monitoring'
            ],
            signIcon: `
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="13" y="13" width="22" height="22" rx="4"/>
                    <rect x="19" y="19" width="10" height="10" rx="2"/>
                    <path d="M18 6v7M24 6v7M30 6v7M18 35v7M24 35v7M30 35v7M6 18h7M6 24h7M6 30h7M35 18h7M35 24h7M35 30h7"/>
                </svg>`,
            svg: `
                <svg viewBox="0 0 150 108" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="48" y="26" width="54" height="54" rx="14" fill="#0F172A"/>
                    <rect x="57" y="35" width="36" height="36" rx="8" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
                    <circle cx="75" cy="53" r="8" fill="#DC2626"/>
                    <circle cx="75" cy="53" r="3" fill="#FFFFFF"/>
                    <path d="M22 36H48M22 53H48M22 70H48M102 36H128M102 53H128M102 70H128" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="20" cy="36" r="4" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
                    <circle cx="20" cy="53" r="4" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <circle cx="20" cy="70" r="4" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
                    <circle cx="130" cy="36" r="4" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
                    <circle cx="130" cy="53" r="4" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <circle cx="130" cy="70" r="4" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
                </svg>`
        },
        {
            id: 'starlink',
            aisleNum: 2,
            aisle: 'AISLE 2',
            itemNum: 'ITEM #133702',
            deptTitle: 'Starlink Installation',
            shortTitle: 'Starlink Installation',
            titleInCap: true,
            signImage: 'starlink-sign.png',
            signImageInvert: true,
            orangeLabel: 'Starlink Setup & Configuration',
            darkOrangeSign: true,
            price: '$350',
            priceNum: 350,
            badge: 'TURNKEY KIT',
            edition: 'PRO INSTALL PACK',
            title: 'Starlink Setup & Configuration',
            summary: 'End-to-end high-speed satellite internet deployment for rural sites, estates, and remote offices — mounted, tuned, and failover-ready.',
            slats: ['Site Survey', 'Pro Mounting', 'ISP Failover'],
            stack: ['Site Survey', 'Pro Mount', 'ISP Failover'],
            tiers: ['Site Survey', 'Full Install', 'ISP Failover'],
            defaultTier: 'Full Install',
            timeline: '1–5 Days Turnaround',
            deliverables: [
                'Professional site survey & sky-view obstruction analysis',
                'Weather-sealed dish mounting (roof, pole, ground, custom)',
                'Clean cable routing, surge protection & router setup',
                'Mesh Wi-Fi or BYO enterprise router integration',
                'Multi-WAN failover & load balancing with existing ISPs',
                'Business static IP, VPN tunneling & ongoing monitoring'
            ],
            signIcon: `
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <!-- Parabolic Dish Bowl & Tilted Rim -->
                    <ellipse cx="31" cy="31" rx="22" ry="9" transform="rotate(28 31 31)"/>
                    <path d="M11.5 21.5C12 36 22 45 36.5 46.5C43 47 48.5 44.5 50.5 40.5"/>
                    <!-- Dish Mesh Ribs -->
                    <path d="M18 24.5C19.5 34.5 26 41.5 35.5 44"/>
                    <path d="M27 29C27.5 36 31.5 41.5 38 44"/>
                    <path d="M36 33.5C36 39 39 42.5 43.5 43.5"/>
                    <!-- Feed Horn Receiver & Support Struts -->
                    <rect x="35" y="13" width="6" height="9" rx="2.5" transform="rotate(28 38 17.5)" fill="currentColor"/>
                    <path d="M14 22.5L36 18M49 39.5L40 20.5M26 39.5L37.5 21"/>
                    <!-- Signal Waves from Feed Horn -->
                    <path d="M43 11c2.8.8 4.8 2.8 5.6 5.6"/>
                    <path d="M46 6.5c4.6 1.2 8 4.6 9.2 9.2"/>
                    <!-- Pole Mount & Tilt Bracket -->
                    <path d="M22 44.5L26 48.5L22 52.5M24 48.5V59M18 59H30"/>
                </svg>`,
            svg: `<div class="box-logo-frame"><img src="starlink-logo.png" alt="Starlink" class="box-logo-img"></div>`
        },
        {
            id: 'it-consulting',
            aisleNum: 3,
            aisle: 'AISLE 3',
            itemNum: 'ITEM #133703',
            deptTitle: 'IT Consulting',
            shortTitle: 'IT Consulting',
            titleInCap: true,
            signImage: 'it-consulting-sign.png',
            signImageCover: true,
            orangeLabel: 'IT Consulting & Strategy',
            darkOrangeSign: true,
            badge: 'ADVISORY',
            edition: 'EXECUTIVE STRATEGY',
            title: 'IT Consulting',
            summary: 'Strategic technology advisory aligned to business outcomes. We audit your stack, eliminate risk, and architect an executable roadmap.',
            slats: ['Tech Roadmaps', 'Vendor Audits', 'Fractional CTO'],
            stack: ['Roadmaps', 'Vendor Eval', 'Governance'],
            tiers: ['Audit', 'Roadmap', 'Fractional CTO'],
            defaultTier: 'Roadmap',
            timeline: '1–3 Weeks Discovery / Ongoing Advisory',
            deliverables: [
                'Full technology stack & architecture assessment',
                'Prioritized 6–18 month digital transformation roadmap',
                'Objective vendor evaluation, RFP & TCO analysis',
                'IT governance, compliance & risk posture review',
                'Executive-ready ROI & budget presentation',
                'Direct access to AWS SAA, CEH & CSM principal'
            ],
            signIcon: `
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="7" y="9" width="34" height="24" rx="3"/>
                    <path d="M16 41h16M24 33v8"/>
                    <path d="M14 25l6-6 5 4 9-8"/>
                    <path d="M29 15h5v5"/>
                </svg>`,
            svg: `
                <svg viewBox="0 0 150 108" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="22" y="16" width="106" height="72" rx="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <rect x="30" y="24" width="90" height="10" rx="3" fill="#F1F5F9"/>
                    <circle cx="36" cy="29" r="2" fill="#DC2626"/>
                    <circle cx="43" cy="29" r="2" fill="#64748B"/>
                    <circle cx="50" cy="29" r="2" fill="#15803D"/>
                    <path d="M36 68L56 50L74 60L106 38" stroke="#DC2626" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="56" cy="50" r="4" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <circle cx="74" cy="60" r="4" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <circle cx="106" cy="38" r="4.5" fill="#1E3A8A" stroke="#0F172A" stroke-width="2"/>
                    <rect x="52" y="88" width="46" height="6" rx="3" fill="#0F172A"/>
                </svg>`
        },
        {
            id: 'network',
            aisleNum: 4,
            aisle: 'AISLE 4',
            itemNum: 'ITEM #133704',
            deptTitle: 'Network',
            shortTitle: 'Network & Cloud',
            titleInCap: true,
            signImage: 'network-switch-sign.png',
            signImageCover: true,
            orangeLabel: 'Network & Cloud Architecture',
            darkOrangeSign: true,
            badge: 'AWS SAA',
            edition: 'SOLUTIONS ARCHITECT',
            title: 'Network & Cloud Architecture',
            summary: 'Solutions Architect-led network & cloud systems — translating business goals into resilient Multi-AZ infrastructure with security-first isolation, failover, and cost-optimized scale.',
            slats: ['Multi-AZ & Failover', 'Security-First Design', 'Cost & Scale Tuning'],
            stack: ['Well-Architected', 'Multi-AZ / RTO', 'Cost-Optimized'],
            tiers: ['Arch Review', 'Full Build', 'Cost & Scale'],
            defaultTier: 'Full Build',
            timeline: '1–4 Weeks Architecture & Deployment',
            deliverables: [
                'Translate business goals into compute, storage, database, network & edge patterns',
                'Multi-AZ high availability, auto-scaling & RTO/RPO failover planning',
                'Security-first baselines: network isolation, least-privilege IAM & encryption',
                'Workload right-sizing, storage tiering & serverless/managed cost optimization',
                'AWS Well-Architected alignment across reliability, security & efficiency',
                'Stakeholder architecture reviews, trade-off docs, PoCs & migration scoping'
            ],
            signIcon: `
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="7" y="10" width="34" height="11" rx="2.5"/>
                    <rect x="7" y="27" width="34" height="11" rx="2.5"/>
                    <circle cx="13" cy="15.5" r="1.5"/>
                    <circle cx="19" cy="15.5" r="1.5"/>
                    <circle cx="13" cy="32.5" r="1.5"/>
                    <circle cx="19" cy="32.5" r="1.5"/>
                    <path d="M29 15.5h6M29 32.5h6M24 21v6"/>
                </svg>`,
            svg: `
                <svg viewBox="0 0 150 108" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="20" y="34" width="110" height="24" rx="5" fill="#0F172A"/>
                    <rect x="20" y="64" width="110" height="24" rx="5" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <circle cx="32" cy="46" r="3" fill="#22C55E"/>
                    <circle cx="42" cy="46" r="3" fill="#22C55E"/>
                    <circle cx="52" cy="46" r="3" fill="#94A3B8"/>
                    <rect x="74" y="42" width="10" height="8" rx="1.5" fill="#334155"/>
                    <rect x="88" y="42" width="10" height="8" rx="1.5" fill="#334155"/>
                    <rect x="102" y="42" width="10" height="8" rx="1.5" fill="#DC2626"/>
                    <rect x="116" y="42" width="6" height="8" rx="1.5" fill="#94A3B8"/>
                    <path d="M58 22C68 14 82 14 92 22M66 28C71 24 79 24 84 28" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/>
                    <rect x="30" y="72" width="44" height="8" rx="2" fill="#E2E8F0"/>
                    <circle cx="114" cy="76" r="3" fill="#15803D"/>
                </svg>`
        },
        {
            id: 'voip',
            aisleNum: 5,
            aisle: 'AISLE 5',
            itemNum: 'ITEM #133705',
            deptTitle: 'VoIP',
            shortTitle: 'VoIP',
            titleInCap: true,
            signImage: 'voip-phone-sign.png',
            orangeLabel: 'VoIP Design & Support',
            darkOrangeSign: true,
            badge: 'CLOUD PBX',
            edition: 'VOICE SUITE',
            title: 'VoIP Design, Implementation & Support',
            summary: 'Crystal-clear enterprise voice communications — cloud PBX, SIP trunking, IVR, and contact center systems that integrate cleanly.',
            slats: ['Cloud PBX', 'SIP Trunking', 'Call Centers'],
            stack: ['3CX / Teams', 'SIP Trunking', 'Call Center'],
            tiers: ['Audit', 'Migration', 'Managed VoIP'],
            defaultTier: 'Migration',
            timeline: '1–3 Weeks Seamless Cutover',
            deliverables: [
                'Cloud PBX & hosted VoIP setup (3CX, FreePBX, MS Teams)',
                'SIP trunking, number porting & carrier optimization',
                'Smart auto-attendants, IVR trees & call routing',
                'Call recording, analytics & CRM screen-pop integration',
                'QoS voice prioritization across office & remote networks',
                'Desk phone provisioning, softphones & ongoing support'
            ],
            signIcon: `
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M35 31.5v4.5a3 3 0 0 1-3.3 3A29.6 29.6 0 0 1 18.8 34.4a29.2 29.2 0 0 1-9-9A29.6 29.6 0 0 1 5.2 12.4 3 3 0 0 1 8.2 9h4.5a3 3 0 0 1 3 2.6c.2 1.4.5 2.8 1.1 4.2a3 3 0 0 1-.7 3.2l-1.9 1.9a24 24 0 0 0 9 9l1.9-1.9a3 3 0 0 1 3.2-.7c1.4.5 2.8.9 4.2 1.1a3 3 0 0 1 2.5 3.1z"/>
                    <path d="M29 10c5 1 9 5 10 10M29 16c2.2.5 3.5 1.8 4 4"/>
                </svg>`,
            svg: `
                <svg viewBox="0 0 150 108" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="28" y="22" width="62" height="66" rx="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <rect x="38" y="32" width="42" height="24" rx="4" fill="#0F172A"/>
                    <path d="M44 46H50L54 39L59 50L64 42L68 46H74" stroke="#22C55E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="46" cy="66" r="3" fill="#CBD5E1"/><circle cx="59" cy="66" r="3" fill="#CBD5E1"/><circle cx="72" cy="66" r="3" fill="#CBD5E1"/>
                    <circle cx="46" cy="77" r="3" fill="#CBD5E1"/><circle cx="59" cy="77" r="3" fill="#DC2626"/><circle cx="72" cy="77" r="3" fill="#CBD5E1"/>
                    <path d="M102 38C112 46 112 62 102 70" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M112 30C126 42 126 66 112 78" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>
                </svg>`
        },
        {
            id: 'web-design',
            aisleNum: 6,
            aisle: 'AISLE 6',
            itemNum: 'ITEM #133706',
            deptTitle: 'Web Dev',
            shortTitle: 'Web Dev',
            titleInCap: true,
            signImage: 'web-dev-sign.png',
            orangeLabel: 'Web Design & Support',
            darkOrangeSign: true,
            badge: 'HIGH CONVERT',
            edition: 'FULL-STACK WEB KIT',
            title: 'Web Design, Implementation & Support',
            summary: 'Fast, accessible, conversion-engineered websites, brand systems, and web apps — from flagship storefronts to custom portals.',
            slats: ['Custom Sites', 'Web Apps', 'SEO & Care'],
            stack: ['Next.js / React', 'Astro', 'Brand & UI'],
            tiers: ['Redesign', 'Full Build', 'Care Retainer'],
            defaultTier: 'Full Build',
            timeline: '2–6 Weeks Launch',
            deliverables: [
                'Custom UI/UX architecture, brand identity & visual design',
                'Modern frontend & app engineering (React, Next.js, Astro)',
                'Headless CMS setup, SEO structure & schema markup',
                'E-commerce, booking & client portal integrations',
                'WCAG accessibility & Core Web Vitals performance tuning',
                'Continuous updates, security patching & uptime care'
            ],
            signIcon: `
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="6" y="9" width="36" height="30" rx="4"/>
                    <path d="M6 17h36"/>
                    <path d="M19 25l-4 4 4 4M29 25l4 4-4 4M25 23l-2 12"/>
                </svg>`,
            svg: `
                <svg viewBox="0 0 150 108" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="20" y="18" width="110" height="72" rx="9" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <path d="M20 33H130" stroke="#0F172A" stroke-width="2"/>
                    <circle cx="30" cy="25.5" r="2.2" fill="#DC2626"/>
                    <circle cx="38" cy="25.5" r="2.2" fill="#64748B"/>
                    <circle cx="46" cy="25.5" r="2.2" fill="#15803D"/>
                    <rect x="30" y="42" width="44" height="38" rx="5" fill="#0F172A"/>
                    <path d="M41 58L48 65L63 50" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <rect x="82" y="42" width="38" height="10" rx="3" fill="#E2E8F0"/>
                    <rect x="82" y="57" width="30" height="8" rx="3" fill="#E2E8F0"/>
                    <rect x="82" y="70" width="24" height="10" rx="4" fill="#DC2626"/>
                </svg>`
        },
        {
            id: 'cybersecurity',
            aisleNum: 7,
            aisle: 'AISLE 7',
            itemNum: 'ITEM #133707',
            deptTitle: 'Cybersecurity',
            shortTitle: 'Cybersecurity',
            titleInCap: true,
            signImage: 'cybersecurity-sign.png',
            signImageCover: true,
            orangeLabel: 'CyberSecurity Engagements',
            darkOrangeSign: true,
            badge: 'CEH CERTIFIED',
            edition: 'RED/BLUE/PURPLE',
            title: 'CyberSecurity Engagements',
            summary: 'Offensive and defensive security testing led by CEH-certified specialists. Red, Blue, and Purple team exercises that harden defenses.',
            slats: ['Red / Blue Team', 'Pen Testing', 'SOC 2 / HIPAA'],
            stack: ['Red / Blue Team', 'Pen Testing', 'SOC 2 / HIPAA'],
            tiers: ['Audit', 'Pen Test', 'Purple Team'],
            defaultTier: 'Pen Test',
            timeline: '1–4 Weeks Engagement + Remediation',
            deliverables: [
                'Red Team adversary simulation & external/internal pen tests',
                'Blue Team detection engineering & SOC workflow tuning',
                'Purple Team collaborative attack-and-defense exercises',
                'Cloud (AWS/GCP) & web application security assessments',
                'Prioritized remediation playbook with executive summary',
                'Compliance readiness support (SOC 2, HIPAA, PCI)'
            ],
            signIcon: `
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M24 6l15 5v11c0 10-6.5 16.5-15 20-8.5-3.5-15-10-15-20V11l15-5z"/>
                    <path d="M18 24l4 4 8-8"/>
                </svg>`,
            svg: `
                <svg viewBox="0 0 150 108" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M75 16L114 30V54C114 75 97 88 75 95C53 88 36 75 36 54V30L75 16Z" fill="#0F172A"/>
                    <path d="M75 24L106 35V53.5C106 70 92 81 75 87C58 81 44 70 44 53.5V35L75 24Z" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
                    <path d="M62 54L71 63L89 45" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>`
        },
        {
            id: 'project-management',
            aisleNum: 8,
            aisle: 'AISLE 8',
            itemNum: 'ITEM #133708',
            deptTitle: 'Project Management',
            shortTitle: 'Project Management',
            titleInCap: true,
            signImage: 'project-mgmt-sign.png',
            signImageCover: true,
            orangeLabel: 'Project Management & PMO',
            darkOrangeSign: true,
            badge: 'CSM CERTIFIED',
            edition: 'DELIVERY PMO KIT',
            title: 'Project Management',
            summary: 'Disciplined Agile, Waterfall, and hybrid execution for complex IT programs — delivered on schedule, on budget, and without drama.',
            slats: ['Agile/Scrum', 'SAFe/Lean', 'Kanban'],
            stack: ['Agile / Scrum', 'RAID Logs', 'PMO Governance'],
            tiers: ['Sprint Rescue', 'Program Lead', 'Fractional PMO'],
            defaultTier: 'Program Lead',
            timeline: 'Immediate Kickoff / Monthly Engagement',
            deliverables: [
                'Scope definition, WBS & milestone delivery schedules',
                'Agile/Scrum facilitation & Kanban flow optimization',
                'Active risk registers, RAID logs & change control',
                'Cross-functional resource & capacity planning',
                'Executive status dashboards & stakeholder alignment',
                'Third-party vendor coordination & SLA governance'
            ],
            signIcon: `
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="9" y="8" width="30" height="34" rx="3.5"/>
                    <path d="M17 8V5h14v3M16 19h16M16 26h12M16 33h8"/>
                    <path d="M31 32l2 2 4-4"/>
                </svg>`,
            svg: `
                <svg viewBox="0 0 150 108" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="22" y="20" width="106" height="68" rx="9" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
                    <path d="M22 36H128" stroke="#0F172A" stroke-width="1.8"/>
                    <rect x="32" y="46" width="38" height="9" rx="4.5" fill="#0F172A"/>
                    <rect x="52" y="60" width="46" height="9" rx="4.5" fill="#64748B"/>
                    <rect x="74" y="74" width="42" height="8" rx="4" fill="#DC2626"/>
                    <circle cx="34" cy="28" r="2.5" fill="#15803D"/>
                    <rect x="44" y="25.5" width="34" height="5" rx="2.5" fill="#E2E8F0"/>
                </svg>`
        }
    ];

    const CURATED_BUNDLES = {
        'ai-scale': {
            label: 'AI Scale Pack',
            items: [
                { id: 'it-consulting', tier: 'Roadmap' },
                { id: 'ai-agents', tier: 'Turnkey Build' }
            ]
        },
        'remote-hq': {
            label: 'Remote HQ Pallet',
            items: [
                { id: 'network', tier: 'Full Build' },
                { id: 'voip', tier: 'Migration' },
                { id: 'starlink', tier: 'ISP Failover' }
            ]
        },
        'launch-secure': {
            label: 'Secure Launch Pack',
            items: [
                { id: 'web-design', tier: 'Full Build' },
                { id: 'cybersecurity', tier: 'Pen Test' }
            ]
        }
    };

    const CART_ICON_SM = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`;

    const SLAT_ICON = `<svg class="slat-bullet" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h8M9 4l4 4-4 4"/></svg>`;

    // =========================================================
    // APPLICATION STATE
    // =========================================================
    let activeFilter = 'all';
    let selectedTiers = {};
    let cart = [];
    let toastTimer = null;

    SERVICES.forEach(s => {
        selectedTiers[s.id] = s.defaultTier;
    });

    const ready = (fn) => {
        if (document.readyState !== 'loading') fn();
        else document.addEventListener('DOMContentLoaded', fn);
    };

    ready(init);

    function init() {
        initIntroSplash();
        loadCart();
        renderApronAisleSigns();
        renderAisleTabs();
        renderWarehouseShelves();
        syncCartUI();
        initEntranceInteractions();
        initBundles();
        initCartDrawer();
        initSpecModal();
        initFloatingCartBar();
        initCheckoutForm();
        initLiveChat();
        initMobileMenu();
        initScrollReveal();
        initWayfinding();
        initSmoothScroll();
    }

    // =========================================================
    // ACCESSIBILITY HELPERS (WCAG 2.1 AA FOCUS TRAP & ANNOUNCER)
    // =========================================================
    const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function trapDialogFocus(container, e) {
        if (e.key !== 'Tab' || !container) return;
        const focusables = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR))
            .filter(el => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }

    function setRootInert(isInert) {
        const root = document.getElementById('root');
        if (!root) return;
        if (isInert) {
            root.setAttribute('inert', '');
            root.setAttribute('aria-hidden', 'true');
        } else {
            root.removeAttribute('inert');
            root.removeAttribute('aria-hidden');
        }
    }

    function announceSR(message) {
        const el = document.getElementById('sr-announcer');
        if (!el) return;
        el.textContent = '';
        requestAnimationFrame(() => {
            el.textContent = message;
        });
    }

    // =========================================================
    // FERRARI-STYLE FULL-SCREEN CINEMATIC INTRO & LOGO FINALE
    // =========================================================
    function initIntroSplash() {
        const splash = document.getElementById('intro-splash');
        const video = document.getElementById('intro-video');
        const pauseBtn = document.getElementById('intro-pause-btn');
        const muteBtn = document.getElementById('intro-mute-btn');
        const skipBtn = document.getElementById('intro-skip-btn');
        const progressBar = document.getElementById('intro-progress-bar');
        const replayBtn = document.getElementById('replay-intro-btn');
        if (!splash || !video) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const INTRO_PLAYBACK_RATE = 1.5;
        let phaseTimer = null;
        let exitTimer = null;
        let hideTimer = null;
        let safetyTimer = null;
        let logoStarted = false;
        let dismissed = false;

        const PAUSE_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
        const PLAY_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
        const MUTED_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
        const UNMUTED_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

        function clearAllTimers() {
            clearTimeout(phaseTimer);
            clearTimeout(exitTimer);
            clearTimeout(hideTimer);
            clearTimeout(safetyTimer);
        }

        function dismissIntro(immediate = false) {
            if (dismissed) return;
            dismissed = true;
            clearAllTimers();
            try { video.pause(); } catch {}
            document.body.style.overflow = '';
            setRootInert(false);

            if (immediate) {
                splash.classList.add('is-hidden');
                splash.hidden = true;
                return;
            }

            splash.classList.add('is-hidden');
            hideTimer = setTimeout(() => {
                splash.hidden = true;
            }, 390);
        }

        function triggerLogoFinale() {
            if (logoStarted || dismissed) return;
            logoStarted = true;
            clearTimeout(safetyTimer);
            if (progressBar) progressBar.style.width = '100%';
            splash.classList.add('is-logo-phase');

            // Hold centered 1337Ops full lockup on pure black (~1.35s hold), then fade emblem -> crossfade curtain
            phaseTimer = setTimeout(() => {
                splash.classList.add('is-logo-exit');
                exitTimer = setTimeout(() => {
                    dismissIntro(false);
                }, 310);
            }, 1350);
        }

        function startIntro(focusSkip = false) {
            clearAllTimers();
            logoStarted = false;
            dismissed = false;

            splash.hidden = false;
            splash.classList.remove('is-hidden', 'is-logo-phase', 'is-logo-exit');
            document.body.style.overflow = 'hidden';
            setRootInert(true);
            if (progressBar) progressBar.style.width = '0%';
            if (focusSkip) setTimeout(() => skipBtn?.focus(), 30);

            if (prefersReduced) {
                triggerLogoFinale();
                return;
            }

            video.currentTime = 0;
            video.muted = true;
            video.playbackRate = INTRO_PLAYBACK_RATE;
            if (muteBtn) muteBtn.innerHTML = MUTED_SVG;
            if (pauseBtn) pauseBtn.innerHTML = PAUSE_SVG;

            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {
                    // Autoplay blocked by browser policy -> gracefully transition to logo finale
                    triggerLogoFinale();
                });
            }

            // Hard safety fallback in case video stalls on a slow connection
            safetyTimer = setTimeout(() => {
                if (!logoStarted && !dismissed) triggerLogoFinale();
            }, 9000);
        }

        // Ensure snappy 1.5x playback speed is preserved once metadata loads or playback resumes
        video.addEventListener('loadedmetadata', () => {
            video.playbackRate = INTRO_PLAYBACK_RATE;
        });
        video.addEventListener('play', () => {
            video.playbackRate = INTRO_PLAYBACK_RATE;
        });

        // Smooth progress trace + trigger logo dissolve cleanly at the tail of the video
        video.addEventListener('timeupdate', () => {
            if (!video.duration || dismissed) return;
            const pct = Math.min(100, (video.currentTime / video.duration) * 100);
            if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;

            // Begin seamless dissolve into the centered 1337Ops logo in the final 0.6s of video
            if (!logoStarted && video.duration - video.currentTime <= 0.6) {
                triggerLogoFinale();
            }
        });

        video.addEventListener('ended', triggerLogoFinale);
        video.addEventListener('error', triggerLogoFinale);

        pauseBtn?.addEventListener('click', () => {
            if (video.paused) {
                video.play().catch(() => {});
                pauseBtn.innerHTML = PAUSE_SVG;
                pauseBtn.setAttribute('aria-label', 'Pause intro video');
            } else {
                video.pause();
                pauseBtn.innerHTML = PLAY_SVG;
                pauseBtn.setAttribute('aria-label', 'Play intro video');
            }
        });

        muteBtn?.addEventListener('click', () => {
            video.muted = !video.muted;
            muteBtn.innerHTML = video.muted ? MUTED_SVG : UNMUTED_SVG;
            muteBtn.setAttribute('aria-label', video.muted ? 'Unmute intro video' : 'Mute intro video');
        });

        skipBtn?.addEventListener('click', () => dismissIntro(false));

        replayBtn?.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'instant' });
            startIntro(true);
        });

        document.addEventListener('keydown', (e) => {
            if (!splash.hidden && !dismissed) {
                if (e.key === 'Escape') {
                    dismissIntro(false);
                } else {
                    trapDialogFocus(splash, e);
                }
            }
        });

        // Skip intro if visitor landed directly on a deep section hash (e.g. #services, #reviews, #checkout)
        const deepHashes = ['#services', '#reviews', '#checkout', '#founder'];
        if (deepHashes.includes(window.location.hash)) {
            dismissIntro(true);
            return;
        }

        startIntro();
    }

    // =========================================================
    // CART STATE & STORAGE
    // =========================================================
    function loadCart() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                cart = parsed.filter(item => SERVICES.some(s => s.id === item.id));
                cart.forEach(item => {
                    selectedTiers[item.id] = item.tier;
                });
            }
        } catch {
            cart = [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch {
            // Ignore private browsing quota errors
        }
    }

    function getService(id) {
        return SERVICES.find(s => s.id === id);
    }

    function isInCart(id) {
        return cart.some(item => item.id === id);
    }

    function addToCart(id, tierOverride = null, silent = false) {
        const service = getService(id);
        if (!service) return;
        const tier = tierOverride || selectedTiers[id] || service.defaultTier;
        selectedTiers[id] = tier;

        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.tier = tier;
            if (!silent) showToast(`Updated ${service.shortTitle} (${tier}) in cart`);
        } else {
            cart.push({ id, tier });
            if (!silent) showToast(`Added ${service.shortTitle} (${tier}) to your cart`);
        }

        saveCart();
        syncCartUI(true);
        renderWarehouseShelves();
    }

    function removeFromCart(id) {
        const service = getService(id);
        cart = cart.filter(item => item.id !== id);
        saveCart();
        syncCartUI(false);
        renderWarehouseShelves();
        if (service) showToast(`Removed ${service.shortTitle} from cart`);
    }

    function updateCartTier(id, newTier) {
        const item = cart.find(c => c.id === id);
        if (item) {
            item.tier = newTier;
            selectedTiers[id] = newTier;
            saveCart();
            syncCartUI(false);
            renderWarehouseShelves();
        }
    }

    function clearCart() {
        if (!cart.length) return;
        cart = [];
        saveCart();
        syncCartUI(false);
        renderWarehouseShelves();
        showToast('Shopping cart emptied');
    }

    // =========================================================
    // RENDER 8 ENTRANCE CURB AISLE SIGNS (HARDWARE-WAREHOUSE STYLE)
    // =========================================================
    function renderApronAisleSigns() {
        const container = document.getElementById('apron-aisle-jumps');
        if (!container) return;

        container.innerHTML = SERVICES.map(service => `
            <button type="button" class="apron-sign-card ${service.titleInCap ? 'has-cap-title' : ''}" data-jump-service="${service.id}" aria-label="Jump to Aisle ${service.aisleNum}: ${service.title}">
                <span class="apron-sign-num">
                    <span>${service.aisleNum}</span>
                    <small class="${service.titleInCap ? 'cap-title-black' : ''}">${service.titleInCap ? service.deptTitle : 'AISLE'}</small>
                </span>
                <span class="apron-sign-orange ${service.signImage ? 'has-blended-img' : 'is-icon-only'} ${service.signImageCover ? 'is-cover-img' : ''} ${service.darkOrangeSign ? 'is-dark-ink' : ''}">
                    ${service.signImage
                        ? `<img src="${service.signImage}" alt="" class="apron-blended-robot ${service.signImageCover ? 'is-cover' : ''} ${service.signImageInvert ? 'is-invert' : ''}" aria-hidden="true">`
                        : `${service.signIcon}`
                    }
                </span>
                <span class="apron-sign-slats">
                    ${service.slats.map(slat => `<span class="apron-sign-slat">${slat}</span>`).join('')}
                </span>
            </button>
        `).join('');

        container.querySelectorAll('[data-jump-service]').forEach(btn => {
            btn.addEventListener('click', () => jumpToServiceAisle(btn.dataset.jumpService));
        });
    }

    // =========================================================
    // RENDER INDIVIDUAL AISLE FILTER TABS (ALL + AISLES 1–8)
    // =========================================================
    function renderAisleTabs() {
        const container = document.getElementById('aisle-tabs');
        if (!container) return;

        container.innerHTML = `
            <button type="button" class="aisle-tab ${activeFilter === 'all' ? 'is-active' : ''}" role="tab" aria-selected="${activeFilter === 'all'}" data-filter="all">
                All Aisles <span class="tab-count">${SERVICES.length}</span>
            </button>
            ${SERVICES.map(s => `
                <button type="button" class="aisle-tab ${activeFilter === s.id ? 'is-active' : ''}" role="tab" aria-selected="${activeFilter === s.id}" data-filter="${s.id}">
                    <span class="tab-count">${s.aisleNum}</span> ${s.deptTitle}
                </button>
            `).join('')}
        `;

        container.querySelectorAll('[data-filter]').forEach(tab => {
            tab.addEventListener('click', () => {
                activeFilter = tab.dataset.filter || 'all';
                renderAisleTabs();
                renderWarehouseShelves();
            });
        });
    }

    function jumpToServiceAisle(serviceId) {
        if (activeFilter !== 'all' && activeFilter !== serviceId) {
            activeFilter = 'all';
            renderAisleTabs();
            renderWarehouseShelves();
        }
        const target = document.getElementById(`aisle-${serviceId}`);
        if (target) {
            scrollToTarget(`#aisle-${serviceId}`);
            target.classList.remove('is-highlighted');
            void target.offsetWidth;
            target.classList.add('is-highlighted');
        }
    }

    // =========================================================
    // RENDER 8 INDIVIDUAL HARDWARE-WAREHOUSE AISLE BAYS
    // =========================================================
    function renderWarehouseShelves() {
        const grid = document.getElementById('showroom-grid');
        if (!grid) return;

        const visible = activeFilter === 'all'
            ? SERVICES
            : SERVICES.filter(s => s.id === activeFilter);

        grid.classList.toggle('is-single-aisle', visible.length === 1);

        grid.innerHTML = visible.map(service => {
            const added = isInCart(service.id);
            const activeTier = selectedTiers[service.id] || service.defaultTier;

            return `
                <article class="aisle-bay-unit ${added ? 'in-cart' : ''}" id="aisle-${service.id}" data-service-id="${service.id}" aria-label="Aisle ${service.aisleNum}: ${service.title}">
                    <!-- Iconic Hardware-Warehouse Numbered End-Cap Signboard -->
                    <div class="aisle-endcap-sign ${service.titleInCap ? 'has-cap-title' : ''}" data-inspect-id="${service.id}" role="button" tabindex="0" aria-label="Inspect ${service.title}">
                        <div class="endcap-num-panel">
                            <span class="endcap-big-num">${service.aisleNum}</span>
                            <span class="endcap-aisle-word ${service.titleInCap ? 'cap-title-black' : ''}">${service.titleInCap ? service.deptTitle : 'AISLE'}</span>
                        </div>
                        <div class="endcap-orange-panel ${service.signImage ? 'has-blended-img' : 'is-icon-only'} ${service.signImageCover ? 'is-cover-img' : ''} ${service.darkOrangeSign ? 'is-dark-ink' : ''}">
                            ${service.signImage
                                ? `<img src="${service.signImage}" alt="" class="endcap-blended-robot ${service.signImageCover ? 'is-cover' : ''} ${service.signImageInvert ? 'is-invert' : ''}" aria-hidden="true">`
                                : `<div class="endcap-dept-icon">${service.signIcon}</div>`
                            }
                        </div>
                        <ul class="endcap-slats" aria-label="${service.deptTitle} highlights">
                            ${service.slats.map(slat => `<li>${SLAT_ICON}<span>${slat}</span></li>`).join('')}
                        </ul>
                    </div>

                    <!-- Stocked Shelf Bay: Retail Product Box + Steel Beam + Wholesale Placard -->
                    <div class="aisle-shelf-content">
                        <div class="aisle-box-bay" data-inspect-id="${service.id}" role="button" tabindex="0" aria-label="Pick up ${service.title} box">
                            <div class="retail-box">
                                <div class="box-top-strip">
                                    <span class="box-brand-label">1337OPS · ${service.edition}</span>
                                    <span class="box-status-sticker">${added ? '✓ IN CART' : service.badge}</span>
                                </div>
                                <div class="box-artwork">${service.svg}</div>
                                <div class="box-front-footer">
                                    <span>${service.itemNum}</span>
                                    <strong>PICK UP TO INSPECT ↗</strong>
                                </div>
                            </div>
                        </div>

                        <div class="slot-shelf-ledge" aria-hidden="true"></div>

                        <div class="shelf-placard">
                            <div class="placard-top-row">
                                <span class="item-number-tag">${service.itemNum} · ${service.aisle}</span>
                                <span class="stock-pill">● IN STOCK</span>
                            </div>

                            <h3 class="product-title">${service.title}</h3>
                            <p class="product-summary">${service.summary}</p>

                            <div class="tier-picker">
                                <div class="tier-picker-label">
                                    <span>Select Pack Scope</span>
                                    <span class="${service.price ? 'placard-price-tag' : ''}">${service.price || 'Custom Quote'}</span>
                                </div>
                                <div class="tier-options" role="group" aria-label="Choose pack scope for ${service.title}">
                                    ${service.tiers.map(tier => `
                                        <button
                                            type="button"
                                            class="tier-btn ${activeTier === tier ? 'is-selected' : ''}"
                                            data-tier-service="${service.id}"
                                            data-tier-value="${tier}"
                                            aria-pressed="${activeTier === tier}">
                                            ${tier}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>

                            <div class="product-actions">
                                <button type="button" class="btn-inspect" data-inspect-id="${service.id}">
                                    Inspect Box
                                </button>
                                <button type="button" class="btn-add-cart ${added ? 'is-added' : ''}" data-cart-action="${service.id}">
                                    ${added
                                        ? `<span>✓ In Cart · View</span>`
                                        : `${CART_ICON_SM}<span>Add to Cart</span>`
                                    }
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        bindShelfEvents(grid);
    }

    function bindShelfEvents(rootEl) {
        rootEl.querySelectorAll('[data-tier-service]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.tierService;
                const tier = btn.dataset.tierValue;
                selectedTiers[id] = tier;
                if (isInCart(id)) {
                    updateCartTier(id, tier);
                } else {
                    renderWarehouseShelves();
                }
            });
        });

        rootEl.querySelectorAll('[data-inspect-id]').forEach(el => {
            el.addEventListener('click', () => openSpecModal(el.dataset.inspectId));
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openSpecModal(el.dataset.inspectId);
                }
            });
        });

        rootEl.querySelectorAll('[data-cart-action]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.cartAction;
                if (isInCart(id)) {
                    openCartDrawer();
                } else {
                    addToCart(id);
                }
            });
        });
    }

    // =========================================================
    // SYNC ALL CART UI SURFACES
    // =========================================================
    function syncCartUI(bounce = false) {
        const count = cart.length;
        const countLabel = `${count} ${count === 1 ? 'item' : 'items'}`;

        const headerCount = document.getElementById('header-cart-count');
        const headerTrigger = document.getElementById('cart-trigger');
        if (headerCount) headerCount.textContent = String(count);
        if (headerTrigger) {
            headerTrigger.classList.toggle('has-items', count > 0);
            if (bounce) {
                headerTrigger.classList.remove('is-bouncing');
                void headerTrigger.offsetWidth;
                headerTrigger.classList.add('is-bouncing');
            }
        }

        const showroomStatus = document.getElementById('showroom-bag-status');
        if (showroomStatus) showroomStatus.textContent = `${countLabel} in cart`;

        const facadeCartStatus = document.getElementById('facade-cart-status');
        if (facadeCartStatus) facadeCartStatus.textContent = `${count} ${count === 1 ? 'Item' : 'Items'} in Cart`;

        const drawerTotal = document.getElementById('drawer-item-total');
        if (drawerTotal) drawerTotal.textContent = countLabel;
        renderDrawerItems();

        const checkoutCount = document.getElementById('checkout-item-count');
        if (checkoutCount) checkoutCount.textContent = `${count} ${count === 1 ? 'ITEM' : 'ITEMS'}`;
        renderCheckoutManifest();

        const floatingText = document.getElementById('floating-cart-text');
        if (floatingText) floatingText.textContent = `${countLabel} in your cart`;
        updateFloatingCartVisibility();
    }

    function renderDrawerItems() {
        const container = document.getElementById('drawer-cart-items');
        if (!container) return;

        if (cart.length === 0) {
            container.innerHTML = `
                <div class="drawer-empty">
                    <div class="drawer-empty-icon" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                            <circle cx="8" cy="21" r="1"></circle>
                            <circle cx="19" cy="21" r="1"></circle>
                            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                        </svg>
                    </div>
                    <h3>Your shopping cart is empty</h3>
                    <p>Walk Aisles 1–8 and add any boxed services you want included in your custom proposal.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = cart.map(item => {
            const service = getService(item.id);
            if (!service) return '';
            return `
                <div class="drawer-item">
                    <div class="drawer-item-top">
                        <div>
                            <div class="drawer-item-sku">${service.itemNum} · ${service.aisle}${service.price ? ` · ${service.price}` : ''}</div>
                            <div class="drawer-item-title">${service.title}</div>
                        </div>
                        <button type="button" class="receipt-remove-btn" data-remove-id="${service.id}" aria-label="Remove ${service.title}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>
                            </svg>
                        </button>
                    </div>
                    <label class="sr-only" for="drawer-tier-${service.id}">Pack scope for ${service.title}</label>
                    <select id="drawer-tier-${service.id}" class="drawer-item-select" data-drawer-tier="${service.id}">
                        ${service.tiers.map(t => `<option value="${t}" ${t === item.tier ? 'selected' : ''}>Pack Scope: ${t}</option>`).join('')}
                    </select>
                </div>
            `;
        }).join('');

        container.querySelectorAll('[data-remove-id]').forEach(btn => {
            btn.addEventListener('click', () => removeFromCart(btn.dataset.removeId));
        });

        container.querySelectorAll('[data-drawer-tier]').forEach(sel => {
            sel.addEventListener('change', () => updateCartTier(sel.dataset.drawerTier, sel.value));
        });
    }

    function renderCheckoutManifest() {
        const listEl = document.getElementById('checkout-cart-list');
        const chipsEl = document.getElementById('checkout-quick-chips');
        const subtotalEl = document.getElementById('receipt-subtotal');
        const grandTotalEl = document.getElementById('receipt-grand-total');

        let pricedSum = 0;
        let hasCustomQuote = false;

        if (listEl) {
            if (cart.length === 0) {
                listEl.innerHTML = `
                    <div class="receipt-empty">
                        <strong>** CART EMPTY **</strong>
                        <span>Grab a service from Aisles 1–8 or tap a quick-add item below.</span>
                    </div>
                `;
            } else {
                listEl.innerHTML = cart.map(item => {
                    const service = getService(item.id);
                    if (!service) return '';
                    const numCode = service.itemNum.replace('ITEM #', '');
                    let priceDisplay = 'QUOTE';
                    if (typeof service.priceNum === 'number') {
                        pricedSum += service.priceNum;
                        priceDisplay = `$${service.priceNum.toFixed(2)}`;
                    } else {
                        hasCustomQuote = true;
                    }
                    return `
                        <div class="thermal-line-item">
                            <div class="thermal-line-left">
                                <div class="thermal-line-main">E ${service.shortTitle.toUpperCase()} ${numCode}</div>
                                <div class="thermal-line-scope">Scope: ${item.tier}</div>
                            </div>
                            <div class="thermal-line-right">
                                <span>${priceDisplay}</span>
                                <button type="button" class="receipt-remove-btn" data-checkout-remove="${service.id}" aria-label="Remove ${service.title}">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                                        <path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');

                listEl.querySelectorAll('[data-checkout-remove]').forEach(btn => {
                    btn.addEventListener('click', () => removeFromCart(btn.dataset.checkoutRemove));
                });
            }
        }

        // Update thermal subtotal & total lines
        if (subtotalEl && grandTotalEl) {
            if (cart.length === 0) {
                subtotalEl.textContent = '$0.00';
                grandTotalEl.textContent = '$0.00';
            } else if (pricedSum > 0 && hasCustomQuote) {
                subtotalEl.textContent = `$${pricedSum.toFixed(2)} + QUOTE`;
                grandTotalEl.textContent = `$${pricedSum.toFixed(2)} + QUOTE`;
            } else if (pricedSum > 0) {
                subtotalEl.textContent = `$${pricedSum.toFixed(2)}`;
                grandTotalEl.textContent = `$${pricedSum.toFixed(2)}`;
            } else {
                subtotalEl.textContent = 'CUSTOM QUOTE';
                grandTotalEl.textContent = 'CUSTOM QUOTE';
            }
        }

        if (chipsEl) {
            chipsEl.innerHTML = SERVICES.map(service => {
                const inBag = isInCart(service.id);
                return `
                    <button type="button" class="quick-chip ${inBag ? 'is-in-bag' : ''}" data-quick-toggle="${service.id}">
                        ${inBag ? '✓ ' : '+ '}${service.shortTitle}
                    </button>
                `;
            }).join('');

            chipsEl.querySelectorAll('[data-quick-toggle]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.quickToggle;
                    if (isInCart(id)) removeFromCart(id);
                    else addToCart(id);
                });
            });
        }
    }

    // =========================================================
    // WAREHOUSE ENTRANCE WALK-IN & MULTI-PACK BUNDLES
    // =========================================================
    function initEntranceInteractions() {
        const enterBtn = document.getElementById('enter-store-btn');
        enterBtn?.addEventListener('click', () => scrollToTarget('#services'));
    }

    function initBundles() {
        document.querySelectorAll('[data-bundle]').forEach(btn => {
            btn.addEventListener('click', () => {
                const bundle = CURATED_BUNDLES[btn.dataset.bundle];
                if (!bundle) return;
                bundle.items.forEach(entry => addToCart(entry.id, entry.tier, true));
                showToast(`Added ${bundle.label} (${bundle.items.length} items) to your cart`);
            });
        });
    }

    // =========================================================
    // SLIDE-OVER SHOPPING CART DRAWER
    // =========================================================
    function initCartDrawer() {
        const trigger = document.getElementById('cart-trigger');
        const showroomOpen = document.getElementById('showroom-open-bag');
        const closeBtn = document.getElementById('close-cart-btn');
        const backdrop = document.getElementById('cart-backdrop');
        const checkoutBtn = document.getElementById('drawer-checkout-btn');
        const clearBtn = document.getElementById('clear-cart-btn');

        trigger?.addEventListener('click', openCartDrawer);
        showroomOpen?.addEventListener('click', openCartDrawer);
        closeBtn?.addEventListener('click', closeCartDrawer);
        backdrop?.addEventListener('click', closeCartDrawer);

        checkoutBtn?.addEventListener('click', () => {
            closeCartDrawer();
            scrollToTarget('#checkout');
        });

        clearBtn?.addEventListener('click', clearCart);

        document.addEventListener('keydown', (e) => {
            const drawer = document.getElementById('cart-drawer');
            const modalBackdrop = document.getElementById('spec-modal-backdrop');
            const modal = document.getElementById('spec-modal');
            if (e.key === 'Escape') {
                closeCartDrawer();
                closeSpecModal();
            } else if (drawer && !drawer.hidden) {
                trapDialogFocus(drawer, e);
            } else if (modalBackdrop && !modalBackdrop.hidden && modal) {
                trapDialogFocus(modal, e);
            }
        });
    }

    let lastDrawerTrigger = null;

    function openCartDrawer() {
        const drawer = document.getElementById('cart-drawer');
        const backdrop = document.getElementById('cart-backdrop');
        const trigger = document.getElementById('cart-trigger');
        if (!drawer || !backdrop) return;

        lastDrawerTrigger = document.activeElement;
        backdrop.hidden = false;
        drawer.hidden = false;
        trigger?.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        setRootInert(true);
        updateFloatingCartVisibility();
        setTimeout(() => document.getElementById('close-cart-btn')?.focus(), 20);
    }

    function closeCartDrawer() {
        const drawer = document.getElementById('cart-drawer');
        const backdrop = document.getElementById('cart-backdrop');
        const trigger = document.getElementById('cart-trigger');
        if (!drawer || drawer.hidden) return;

        backdrop.hidden = true;
        drawer.hidden = true;
        trigger?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        setRootInert(false);
        updateFloatingCartVisibility();
        if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === 'function') {
            lastDrawerTrigger.focus();
        }
    }

    // =========================================================
    // PRODUCT BOX SPEC SHEET MODAL
    // =========================================================
    function initSpecModal() {
        const backdrop = document.getElementById('spec-modal-backdrop');
        const closeBtn = document.getElementById('close-spec-modal');

        closeBtn?.addEventListener('click', closeSpecModal);
        backdrop?.addEventListener('click', (e) => {
            if (e.target === backdrop) closeSpecModal();
        });
    }

    let lastModalTrigger = null;

    function openSpecModal(serviceId) {
        const service = getService(serviceId);
        const backdrop = document.getElementById('spec-modal-backdrop');
        const content = document.getElementById('spec-modal-content');
        if (!service || !backdrop || !content) return;

        lastModalTrigger = document.activeElement;
        renderSpecModalContent(service);
        backdrop.hidden = false;
        document.body.style.overflow = 'hidden';
        setRootInert(true);
        setTimeout(() => document.getElementById('close-spec-modal')?.focus(), 20);
    }

    function renderSpecModalContent(service) {
        const content = document.getElementById('spec-modal-content');
        if (!content) return;

        const activeTier = selectedTiers[service.id] || service.defaultTier;
        const added = isInCart(service.id);

        content.innerHTML = `
            <div class="spec-modal-hero">
                <div class="spec-modal-visual">${service.svg}</div>
                <div>
                    <div class="item-number-tag">${service.itemNum} · ${service.aisle} · ${service.edition}</div>
                    <h2 id="spec-modal-title" class="spec-modal-title">${service.title}</h2>
                    <div class="product-specs-row" style="margin-bottom: 0;">
                        ${service.stack.map(t => `<span class="spec-chip">${t}</span>`).join('')}
                        <span class="spec-chip">Timeline: ${service.timeline}</span>
                    </div>
                </div>
            </div>

            <div class="spec-modal-body">
                <p style="color: var(--foreground-muted); margin-bottom: 1.15rem; line-height: 1.6;">${service.summary}</p>

                <span class="spec-section-label">WHAT'S INSIDE THE BOX · DELIVERABLES</span>
                <ul class="spec-deliverables">
                    ${service.deliverables.map(item => `<li>${item}</li>`).join('')}
                </ul>

                <div class="tier-picker" style="margin-bottom: 1.25rem;">
                    <div class="tier-picker-label">
                        <span>Select Pack Scope</span>
                        <span class="${service.price ? 'placard-price-tag' : ''}">${service.price ? `${service.price} Flat Rate` : 'Custom Quote at Checkout Lane'}</span>
                    </div>
                    <div class="tier-options">
                        ${service.tiers.map(tier => `
                            <button type="button" class="tier-btn ${activeTier === tier ? 'is-selected' : ''}" data-modal-tier="${tier}">
                                ${tier}
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div class="spec-modal-footer">
                    <span style="font-size: 0.84rem; color: var(--foreground-subtle);">No upfront payment — review scope with Payton first.</span>
                    <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                        ${added ? `<button type="button" class="btn btn-outline" id="modal-remove-btn">Remove from Cart</button>` : ''}
                        <button type="button" class="btn btn-primary" id="modal-add-btn">
                            ${added ? `Update Scope (${activeTier})` : `+ Add to Cart (${activeTier})`}
                        </button>
                    </div>
                </div>
            </div>
        `;

        content.querySelectorAll('[data-modal-tier]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedTiers[service.id] = btn.dataset.modalTier;
                renderSpecModalContent(service);
            });
        });

        content.querySelector('#modal-add-btn')?.addEventListener('click', () => {
            addToCart(service.id, selectedTiers[service.id]);
            closeSpecModal();
        });

        content.querySelector('#modal-remove-btn')?.addEventListener('click', () => {
            removeFromCart(service.id);
            closeSpecModal();
        });
    }

    function closeSpecModal() {
        const backdrop = document.getElementById('spec-modal-backdrop');
        if (!backdrop || backdrop.hidden) return;
        backdrop.hidden = true;
        document.body.style.overflow = '';
        setRootInert(false);
        if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
            lastModalTrigger.focus();
        }
    }

    // =========================================================
    // FLOATING MINI-CART BAR
    // =========================================================
    function initFloatingCartBar() {
        document.getElementById('floating-open-cart')?.addEventListener('click', openCartDrawer);
        document.getElementById('floating-go-checkout')?.addEventListener('click', () => scrollToTarget('#checkout'));
        window.addEventListener('scroll', updateFloatingCartVisibility, { passive: true });
    }

    function updateFloatingCartVisibility() {
        const bar = document.getElementById('floating-cart-bar');
        const drawer = document.getElementById('cart-drawer');
        const checkout = document.getElementById('checkout');
        const home = document.getElementById('home');
        if (!bar) return;

        const drawerOpen = drawer && !drawer.hidden;
        let inHomeZone = false;
        if (home) {
            const eRect = home.getBoundingClientRect();
            inHomeZone = eRect.bottom > window.innerHeight * 0.45;
        }
        let inCheckoutZone = false;
        if (checkout) {
            const rect = checkout.getBoundingClientRect();
            inCheckoutZone = rect.top < window.innerHeight * 0.72;
        }

        bar.hidden = cart.length === 0 || drawerOpen || inHomeZone || inCheckoutZone;
        document.body.classList.toggle('has-floating-cart', !bar.hidden);
    }

    // =========================================================
    // CHECKOUT LANE FORM & RECEIPT GENERATOR
    // =========================================================
    function initCheckoutForm() {
        const form = document.getElementById('contact-form');
        const confirmation = document.getElementById('order-confirmation');
        const refIdEl = document.getElementById('receipt-ref-id');
        const previewEl = document.getElementById('receipt-preview-text');
        const mailtoBtn = document.getElementById('open-mailto-btn');
        const copyBtn = document.getElementById('copy-brief-btn');
        const editBtn = document.getElementById('new-inquiry-btn');
        if (!form) return;

        let latestBriefText = '';

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!validateForm(form)) {
                form.querySelector('[aria-invalid="true"]')?.focus();
                return;
            }

            const data = new FormData(form);
            const name = String(data.get('name') || '').trim();
            const email = String(data.get('email') || '').trim();
            const company = String(data.get('company') || '').trim() || 'Not specified';
            const timeline = String(data.get('timeline') || 'Within 30 days');
            const message = String(data.get('message') || '').trim() || 'No additional notes provided.';

            const refId = `1337-${Math.floor(1000 + Math.random() * 9000)}`;
            const servicesBlock = cart.length > 0
                ? cart.map((item, idx) => {
                    const s = getService(item.id);
                    const pricePart = s && s.price ? ` (${s.price})` : '';
                    return `  ${idx + 1}. ${s ? s.title : item.id} [${s ? s.itemNum : 'ITEM'}]${pricePart} — Scope: ${item.tier}`;
                }).join('\n')
                : '  • General Consultation / Exploratory Inquiry';

            latestBriefText =
                `=== 1337OPS TECH WAREHOUSE RECEIPT (${refId}) ===\n\n` +
                `Client:   ${name}\n` +
                `Email:    ${email}\n` +
                `Company:  ${company}\n` +
                `Timeline: ${timeline}\n\n` +
                `Cart Items:\n${servicesBlock}\n\n` +
                `Project Goals & Context:\n${message}\n\n` +
                `------------------------------------------------\n` +
                `Submitted via 1337ops.tech Tech Warehouse`;

            const subject = encodeURIComponent(`[1337Ops ${refId}] Service Cart Inquiry from ${name}`);
            const body = encodeURIComponent(latestBriefText);
            const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

            if (refIdEl) refIdEl.textContent = refId;
            if (previewEl) previewEl.textContent = latestBriefText;
            if (mailtoBtn) mailtoBtn.setAttribute('href', mailtoUrl);

            form.hidden = true;
            if (confirmation) confirmation.hidden = false;

            window.location.href = mailtoUrl;
            showToast(`Warehouse receipt ${refId} ready`);
        });

        copyBtn?.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(latestBriefText);
                copyBtn.textContent = '✓ Copied to Clipboard';
                showToast('Receipt brief copied to clipboard');
                setTimeout(() => { copyBtn.textContent = 'Copy Receipt Brief'; }, 2400);
            } catch {
                showToast('Select the receipt box to copy manually');
            }
        });

        editBtn?.addEventListener('click', () => {
            if (confirmation) confirmation.hidden = true;
            form.hidden = false;
        });

        form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value.trim() || input.hasAttribute('aria-invalid')) {
                    validateField(input);
                }
            });
            input.addEventListener('input', () => {
                if (input.hasAttribute('aria-invalid')) validateField(input);
            });
        });
    }

    function validateForm(form) {
        let valid = true;
        form.querySelectorAll('[required]').forEach(input => {
            if (!validateField(input)) valid = false;
        });
        return valid;
    }

    function validateField(input) {
        const value = input.value.trim();
        const errorId = input.getAttribute('aria-describedby');
        const errorEl = errorId ? document.getElementById(errorId) : null;
        let ok = true;
        let msg = '';

        input.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';

        if (input.required && !value) {
            ok = false;
            msg = 'This field is required.';
        } else if (input.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            ok = false;
            msg = 'Please enter a valid email address.';
        }

        if (!ok) {
            input.setAttribute('aria-invalid', 'true');
            if (errorEl) errorEl.textContent = msg;
        }
        return ok;
    }

    // =========================================================
    // FLOATING SIDE LIVE CHAT ASSISTANT
    // =========================================================
    function initLiveChat() {
        const tab = document.getElementById('live-chat-tab');
        const panel = document.getElementById('live-chat-panel');
        const closeBtn = document.getElementById('live-chat-close');
        const messagesEl = document.getElementById('live-chat-messages');
        const form = document.getElementById('live-chat-form');
        const input = document.getElementById('live-chat-input');
        const quickBtns = document.querySelectorAll('[data-chat-prompt]');
        if (!tab || !panel || !messagesEl) return;

        let greeted = false;

        const openChat = () => {
            panel.hidden = false;
            tab.setAttribute('aria-expanded', 'true');
            if (!greeted) {
                greeted = true;
                appendBotMessage(
                    'Welcome to 1337Ops - Tech Warehouse! Ask me anything about Aisles 1–8 (AI Automation, Starlink, IT Consulting, Network, VoIP, Web Dev, Security, or Project Management) — I can even add services straight to your cart.',
                    [
                        { label: 'Browse Aisles 1–8', action: 'scroll', target: '#services', secondary: true },
                        { label: 'Checkout Lane', action: 'scroll', target: '#checkout', secondary: true }
                    ]
                );
            }
            setTimeout(() => input?.focus(), 40);
        };

        const closeChat = () => {
            panel.hidden = true;
            tab.setAttribute('aria-expanded', 'false');
        };

        tab.addEventListener('click', () => (panel.hidden ? openChat() : closeChat()));
        closeBtn?.addEventListener('click', closeChat);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !panel.hidden) closeChat();
        });

        quickBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const prompt = btn.dataset.chatPrompt;
                if (prompt) handleUserMessage(prompt);
            });
        });

        form?.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = input?.value.trim();
            if (!text) return;
            input.value = '';
            handleUserMessage(text);
        });

        function handleUserMessage(text) {
            appendUserMessage(text);
            const reply = buildChatReply(text);
            setTimeout(() => {
                appendBotMessage(reply.text, reply.actions);
            }, 260);
        }

        function appendUserMessage(text) {
            const div = document.createElement('div');
            div.className = 'chat-msg chat-msg-user';
            div.textContent = text;
            messagesEl.appendChild(div);
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        function appendBotMessage(text, actions = []) {
            const div = document.createElement('div');
            div.className = 'chat-msg chat-msg-bot';

            const p = document.createElement('div');
            p.textContent = text;
            div.appendChild(p);

            if (actions.length) {
                const row = document.createElement('div');
                row.className = 'chat-msg-actions';
                actions.forEach(act => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = `chat-action-btn ${act.secondary ? 'secondary' : ''}`;
                    b.textContent = act.label;
                    b.addEventListener('click', () => executeChatAction(act));
                    row.appendChild(b);
                });
                div.appendChild(row);
            }

            messagesEl.appendChild(div);
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        function executeChatAction(act) {
            if (act.action === 'add') {
                addToCart(act.serviceId);
            } else if (act.action === 'inspect') {
                closeChat();
                openSpecModal(act.serviceId);
            } else if (act.action === 'jump') {
                closeChat();
                jumpToServiceAisle(act.serviceId);
            } else if (act.action === 'scroll') {
                closeChat();
                scrollToTarget(act.target);
            } else if (act.action === 'prefill') {
                closeChat();
                scrollToTarget('#checkout');
                const msgBox = document.getElementById('message');
                if (msgBox) {
                    msgBox.value = act.note || '';
                    msgBox.focus();
                }
            }
        }

        function buildChatReply(raw) {
            const q = raw.toLowerCase();

            if (q.includes('starlink') || q.includes('satellite') || q.includes('rural')) {
                return {
                    text: 'Starlink Setup & Configuration (Aisle 2, ITEM #133702) is $350 and covers site survey, obstruction analysis, roof/pole mounting, router/mesh setup, and business ISP failover — typical turnaround is 1–5 days.',
                    actions: [
                        { label: '+ Add Starlink ($350)', action: 'add', serviceId: 'starlink' },
                        { label: 'Go to Aisle 2', action: 'jump', serviceId: 'starlink', secondary: true }
                    ]
                };
            }
            if (q.includes('ai') || q.includes('agent') || q.includes('automation') || q.includes('n8n')) {
                return {
                    text: 'AI Agents & Automation (Aisle 1, ITEM #133701) builds custom n8n, LangChain, and LangGraph workflows plus private RAG knowledge bases that automate repetitive ops — typically 2–6 weeks to production.',
                    actions: [
                        { label: '+ Add AI Automation', action: 'add', serviceId: 'ai-agents' },
                        { label: 'Go to Aisle 1', action: 'jump', serviceId: 'ai-agents', secondary: true }
                    ]
                };
            }
            if (q.includes('security') || q.includes('cyber') || q.includes('pen') || q.includes('red team') || q.includes('ceh')) {
                return {
                    text: 'CyberSecurity Engagements (Aisle 7, ITEM #133707) are led by CEH-certified specialists: Red, Blue, and Purple team exercises, pen testing, and SOC 2 / HIPAA compliance audits.',
                    actions: [
                        { label: '+ Add Security to Cart', action: 'add', serviceId: 'cybersecurity' },
                        { label: 'Go to Aisle 7', action: 'jump', serviceId: 'cybersecurity', secondary: true }
                    ]
                };
            }
            if (q.includes('network') || q.includes('wifi') || q.includes('wi-fi') || q.includes('sd-wan') || q.includes('architect') || q.includes('cloud') || q.includes('aws')) {
                return {
                    text: 'Network & Cloud Architecture (Aisle 4, ITEM #133704, AWS SAA) translates your business goals into Well-Architected Multi-AZ systems with failover (RTO/RPO), security-first network isolation, cost right-sizing, and migration PoCs.',
                    actions: [
                        { label: '+ Add Network & Cloud', action: 'add', serviceId: 'network' },
                        { label: 'Go to Aisle 4', action: 'jump', serviceId: 'network', secondary: true }
                    ]
                };
            }
            if (q.includes('voip') || q.includes('phone') || q.includes('pbx') || q.includes('sip')) {
                return {
                    text: 'VoIP Design, Implementation & Support (Aisle 5, ITEM #133705) deploys Cloud PBX (3CX, FreePBX, MS Teams), SIP trunking, IVR auto-attendants, and call center systems.',
                    actions: [
                        { label: '+ Add VoIP to Cart', action: 'add', serviceId: 'voip' },
                        { label: 'Go to Aisle 5', action: 'jump', serviceId: 'voip', secondary: true }
                    ]
                };
            }
            if (q.includes('web') || q.includes('site') || q.includes('app')) {
                return {
                    text: 'Web Design, Implementation & Support (Aisle 6, ITEM #133706) builds high-converting sites and custom web apps (React, Next.js, Astro) with SEO, accessibility, and ongoing care.',
                    actions: [
                        { label: '+ Add Web Dev to Cart', action: 'add', serviceId: 'web-design' },
                        { label: 'Go to Aisle 6', action: 'jump', serviceId: 'web-design', secondary: true }
                    ]
                };
            }
            if (q.includes('consult') || q.includes('roadmap') || q.includes('cto')) {
                return {
                    text: 'IT Consulting (Aisle 3, ITEM #133703) gives you a strategic stack audit, vendor evaluation, and 6–18 month roadmap led directly by Payton (AWS SAA, CEH, CSM).',
                    actions: [
                        { label: '+ Add IT Consulting', action: 'add', serviceId: 'it-consulting' },
                        { label: 'Go to Aisle 3', action: 'jump', serviceId: 'it-consulting', secondary: true }
                    ]
                };
            }
            if (q.includes('project') || q.includes('agile') || q.includes('scrum') || q.includes('pm')) {
                return {
                    text: 'Project Management (Aisle 8, ITEM #133708) brings CSM-certified Agile, Waterfall, or hybrid program delivery with RAID logs, vendor governance, and executive dashboards.',
                    actions: [
                        { label: '+ Add Project Mgmt', action: 'add', serviceId: 'project-management' },
                        { label: 'Go to Aisle 8', action: 'jump', serviceId: 'project-management', secondary: true }
                    ]
                };
            }
            if (q.includes('price') || q.includes('cost') || q.includes('quote') || q.includes('checkout') || q.includes('pay')) {
                return {
                    text: 'There is zero upfront charge online! Add any services from Aisles 1–8 to your cart, pick your scope, and submit at Checkout Lane 01 — Payton replies within 1 business day with a tailored scope and quote.',
                    actions: [
                        { label: 'Go to Checkout Lane', action: 'scroll', target: '#checkout' },
                        { label: 'Read Client Reviews', action: 'scroll', target: '#reviews', secondary: true }
                    ]
                };
            }
            if (q.includes('recommend') || q.includes('not sure') || q.includes('help') || q.includes('which')) {
                return {
                    text: 'Most businesses start with our AI Scale Pack (Aisle 3 IT Consulting + Aisle 1 AI Automation) or our Remote HQ Pallet (Aisles 2, 4 & 5: Starlink, Network & VoIP). Which fits closer to your goal?',
                    actions: [
                        { label: '+ Add IT Consulting', action: 'add', serviceId: 'it-consulting' },
                        { label: '+ Add AI Automation', action: 'add', serviceId: 'ai-agents' },
                        { label: 'Talk to Payton', action: 'prefill', note: 'Hi Payton — could you help recommend the best services for our current setup?', secondary: true }
                    ]
                };
            }
            if (q.includes('payton') || q.includes('human') || q.includes('talk') || q.includes('call') || q.includes('email') || q.includes('phone')) {
                return {
                    text: 'You can call Payton directly at (505) 433-7176, email payton@1337ops.tech, or submit your cart at Checkout Lane 01 — replies within 1 business day.',
                    actions: [
                        { label: 'Message Payton Now', action: 'prefill', note: 'Hi Payton — I have a quick question about a custom engagement:' },
                        { label: 'Meet Payton', action: 'scroll', target: '#founder', secondary: true }
                    ]
                };
            }

            return {
                text: `Great question! I can carry "${raw}" straight over to Payton at Checkout Lane 01 so he can reply with a tailored answer within 1 business day — or you can browse Aisles 1–8 anytime.`,
                actions: [
                    { label: 'Send Question to Payton', action: 'prefill', note: raw },
                    { label: 'Browse Aisles 1–8', action: 'scroll', target: '#services', secondary: true }
                ]
            };
        }
    }

    // =========================================================
    // WAYFINDING, SCROLL REVEAL, SMOOTH SCROLL & MOBILE MENU
    // =========================================================
    function initWayfinding() {
        const header = document.querySelector('.site-header');
        const zones = document.querySelectorAll('[data-zone]');
        const navLinks = document.querySelectorAll('[data-zone-link]');

        const updateHeader = () => {
            header?.classList.toggle('is-scrolled', window.scrollY > 24);
        };
        window.addEventListener('scroll', updateHeader, { passive: true });
        updateHeader();

        if (!zones.length || !navLinks.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.dataset.zone;
                    navLinks.forEach(link => {
                        const active = link.dataset.zoneLink === id;
                        link.classList.toggle('is-active', active);
                        if (active) link.setAttribute('aria-current', 'location');
                        else link.removeAttribute('aria-current');
                    });
                }
            });
        }, {
            rootMargin: '-30% 0px -55% 0px',
            threshold: 0
        });

        zones.forEach(zone => observer.observe(zone));
    }

    function initScrollReveal() {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const targets = document.querySelectorAll('.reveal');
        if (prefersReduced) {
            targets.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

        targets.forEach(el => observer.observe(el));
    }

    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (!href || href === '#') return;
                if (document.querySelector(href)) {
                    e.preventDefault();
                    scrollToTarget(href);
                }
            });
        });
    }

    function scrollToTarget(selector) {
        const target = document.querySelector(selector);
        if (!target) return;
        const headerH = document.querySelector('.site-header')?.offsetHeight || 70;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 14;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
        history.replaceState(null, '', selector);
    }

    function initMobileMenu() {
        const btn = document.querySelector('[data-menu-toggle]');
        const menu = document.getElementById('mobile-menu');
        const closeBtn = document.querySelector('[data-menu-close]');
        if (!btn || !menu) return;

        let lastTrigger = null;

        const open = () => {
            lastTrigger = document.activeElement;
            menu.hidden = false;
            btn.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            setTimeout(() => closeBtn?.focus(), 10);
        };

        const close = () => {
            if (menu.hidden) return;
            menu.hidden = true;
            btn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        };

        btn.addEventListener('click', () => (menu.hidden ? open() : close()));
        closeBtn?.addEventListener('click', close);
        menu.addEventListener('click', (e) => {
            if (e.target === menu) close();
        });
        menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
        document.addEventListener('keydown', (e) => {
            if (!menu.hidden) {
                if (e.key === 'Escape') close();
                else trapDialogFocus(menu, e);
            }
        });
    }

    function showToast(message) {
        const toast = document.getElementById('store-toast');
        announceSR(message);
        if (!toast) return;
        toast.textContent = message;
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.hidden = true;
        }, 2600);
    }
})();
