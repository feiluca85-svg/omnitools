/**
 * OmniTools Lab — Unified Single-Source Application Shell (OmniShell)
 * Replaces per-page diverging copies of:
 *   1. Desktop Top Chrome Tab Strip (#omniChromeTabsBar)
 *   2. Desktop Calculator Header (<header>) + Language/Flag/Dark-Mode Pill
 *   3. Mobile Dual-Tier Header (#omniMobileDualHeader)
 *   4. Hub Language/Flag/Dark-Mode Pill (index.html & en/index.html)
 *   5. Footer OMNITOOLS NETWORK Suite Directory
 *   6. Hero & FAQ Left-Aligned Layout Standard
 */
(function () {
    'use strict';
    try { const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', '#000000'); } catch(e) {}

    const TABS_KEY = 'omni_open_tabs_v1';

    const CATEGORIES = [
        {
            key: 'building', label: 'OmniBuilding',
            dot: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500',
            pillCls: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
            helpCls: 'text-amber-900 bg-amber-50 hover:bg-amber-100 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
            itNetTitle: 'OmniBuilding — Cantiere & Fabbricazione',
            enNetTitle: 'OmniBuilding — Construction & Fabrication'
        },
        {
            key: 'graph', label: 'OmniGraph',
            dot: 'bg-sky-700', text: 'text-sky-700 dark:text-sky-400', bg: 'bg-sky-700',
            pillCls: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
            helpCls: 'text-sky-900 bg-sky-50 hover:bg-sky-100 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800',
            itNetTitle: 'OmniGraph — Grafica & Stampa',
            enNetTitle: 'OmniGraph — Print & Prepress'
        },
        {
            key: 'finance', label: 'OmniFinance',
            dot: 'bg-emerald-600', text: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-600',
            pillCls: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
            helpCls: 'text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800',
            itNetTitle: 'OmniFinance — Finanza & Business',
            enNetTitle: 'OmniFinance — Finance & Business'
        },
        {
            key: 'food', label: 'OmniFood',
            dot: 'bg-orange-700', text: 'text-orange-700 dark:text-orange-400', bg: 'bg-orange-700',
            pillCls: 'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800',
            helpCls: 'text-orange-900 bg-orange-50 hover:bg-orange-100 border-orange-300 dark:bg-orange-950/60 dark:text-orange-200 dark:border-orange-800',
            itNetTitle: 'OmniFood — FoodTech & Export',
            enNetTitle: 'OmniFood — FoodTech & Export Compliance'
        }
    ];

    const CAT_BY_KEY = Object.fromEntries(CATEGORIES.map(c => [c.key, c]));

    const TOOLS = [
        // OmniBuilding
        {
            id: 'tubi', cat: 'building', color: 'bg-amber-500',
            itName: 'Pendenza Tubi Lab', enName: 'PipeSlope Lab',
            itUrl: '/tubi', enUrl: '/en/pipe-slope-calculator',
            itBadge: 'Scarichi', enBadge: 'Drain Slope',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 5.5v6M3 6.5l14 4.5M3 11.5l14 4.5M17 10v6"/><path stroke-linecap="round" stroke-dasharray="2.5 2.5" stroke-opacity="0.75" d="M3 19.5h18"/><path stroke-linecap="round" stroke-linejoin="round" d="M12.5 4.2l5 1.8m0 0l-1.8-1.9m1.8 1.9l-1.3 2.1"/>'
        },
        {
            id: 'scale', cat: 'building', color: 'bg-amber-500',
            itName: 'Scale & Gradini', enName: 'StairCalc',
            itUrl: '/scale', enUrl: '/en/stair-calculator',
            itBadge: 'Blondel', enBadge: 'IRC 7-11',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 20h4v-4h4v-4h4v-4h4"/>'
        },
        {
            id: 'rampe', cat: 'building', color: 'bg-amber-500',
            itName: 'Rampe Accesso Lab', enName: 'RampSlope Lab',
            itUrl: '/rampe', enUrl: '/en/ramp-slope-calculator',
            itBadge: 'DM 236/89', enBadge: 'ADA 1:12',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 20h18L3 8v12z"/>'
        },
        {
            id: 'piastrelle', cat: 'building', color: 'bg-amber-500',
            itName: 'Posa Piastrelle Lab', enName: 'TileGrout Lab',
            itUrl: '/piastrelle', enUrl: '/en/tile-grout-calculator',
            itBadge: 'Superfici & Posa', enBadge: 'Tile & Grout',
            svg: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
        },
        {
            id: 'taglio', cat: 'building', color: 'bg-amber-500',
            itName: 'Ottimizzatore Tagli', enName: 'PanelCut',
            itUrl: '/taglio', enUrl: '/en/cut-list-optimizer',
            itBadge: 'Bin-Packing 1D', enBadge: 'Bin-Packing 1D',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879a3 3 0 11-4.242-4.242L10.758 10.758m0 0l2.879-2.879a3 3 0 10-4.242-4.242L6.515 6.515"/>'
        },
        {
            id: 'tetto', cat: 'building', color: 'bg-amber-500',
            itName: 'Falda & Tetto Lab', enName: 'RoofSlope Lab',
            itUrl: '/tetto', enUrl: '/en/roof-pitch-calculator',
            itBadge: 'Pendenza & Falda', enBadge: 'Pitch & Rafters',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>'
        },
        {
            id: 'calcestruzzo', cat: 'building', color: 'bg-amber-500',
            itName: 'Calcestruzzo & Getti', enName: 'ConcreteMix',
            itUrl: '/calcestruzzo', enUrl: '/en/concrete-calculator',
            itBadge: 'Volume m³', enBadge: 'Yards & Bags',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/>'
        },
        {
            id: 'sezione-cavi', cat: 'building', color: 'bg-amber-500',
            itName: 'Sezione Cavi Lab', enName: 'WireSize Lab',
            itUrl: '/sezione-cavi', enUrl: '/en/wire-size-voltage-drop-calculator',
            itBadge: 'CEI 64-8', enBadge: 'NEC / AWG',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>'
        },
        // OmniGraph
        {
            id: 'dorso', cat: 'graph', color: 'bg-sky-700',
            itName: 'Dorso Libro Lab', enName: 'BookSpine Lab',
            itUrl: '/dorso', enUrl: '/en/book-spine-calculator',
            itBadge: 'KDP & Stampa', enBadge: 'KDP & Print',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>'
        },
        {
            id: 'barcode', cat: 'graph', color: 'bg-sky-700',
            itName: 'OmniBarcode', enName: 'OmniBarcode',
            itUrl: '/barcode', enUrl: '/en/barcode-generator',
            itBadge: 'EAN-13 / Code128', enBadge: 'EAN-13 / Code128',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14"/>'
        },
        {
            id: 'copertura', cat: 'graph', color: 'bg-sky-700',
            itName: 'InkCoverage Lab', enName: 'InkCoverage Lab',
            itUrl: '/copertura', enUrl: '/en/cmyk-ink-coverage-calculator',
            itBadge: 'TAC % & Costi', enBadge: 'TAC % & Cost',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>'
        },
        {
            id: 'resa', cat: 'graph', color: 'bg-sky-700',
            itName: 'SheetYield Lab', enName: 'SheetYield Lab',
            itUrl: '/resa', enUrl: '/en/paper-cutting-yield-calculator',
            itBadge: 'Imposizione', enBadge: 'Imposition',
            svg: '<rect x="3" y="3" width="18" height="18" rx="1"/><path stroke-linecap="round" stroke-linejoin="round" d="M3 12h18M12 3v18"/>'
        },
        {
            id: 'dpi', cat: 'graph', color: 'bg-sky-700',
            itName: 'PrintDPI Lab', enName: 'PrintDPI Lab',
            itUrl: '/dpi', enUrl: '/en/print-resolution-calculator',
            itBadge: '300 DPI', enBadge: '300 DPI',
            svg: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 15l-5-5L5 21"/>'
        },
        {
            id: 'tinta', cat: 'graph', color: 'bg-sky-700',
            itName: 'InkMatch Lab', enName: 'InkMatch Lab',
            itUrl: '/tinta', enUrl: '/en/pantone-ink-mixing-calculator',
            itBadge: 'CMYK / Pantone', enBadge: 'CMYK / Pantone',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>'
        },
        // OmniFinance
        {
            id: 'mutuo', cat: 'finance', color: 'bg-emerald-600',
            itName: 'Mutuo & Rata Lab', enName: 'Mortgage Lab',
            itUrl: '/mutuo', enUrl: '/en/mortgage-loan-amortization-calculator',
            itBadge: 'Rata & TAEG', enBadge: 'P&I & DTI',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>'
        },
        {
            id: 'estinzione', cat: 'finance', color: 'bg-emerald-600',
            itName: 'Estinzione Mutuo', enName: 'MortgagePayoff',
            itUrl: '/estinzione', enUrl: '/en/early-mortgage-payoff-calculator',
            itBadge: 'Risparmio Interessi', enBadge: 'Recast & PMI',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>'
        },
        {
            id: 'pac', cat: 'finance', color: 'bg-emerald-600',
            itName: 'PAC & Interesse Lab', enName: 'Compound Lab',
            itUrl: '/pac', enUrl: '/en/compound-interest-calculator',
            itBadge: 'PAC & ETF', enBadge: 'DCA & ETF',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 3v18h18M7 16l4-4 4 3 5-7"/>'
        },
        {
            id: 'fire', cat: 'finance', color: 'bg-emerald-600',
            itName: 'FIRE 4% Lab', enName: 'FIRE 4% Lab',
            itUrl: '/fire', enUrl: '/en/fire-financial-independence-calculator',
            itBadge: 'Regola 4%', enBadge: 'Trinity 4%',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/>'
        },
        {
            id: 'roi-immobiliare', cat: 'finance', color: 'bg-emerald-600',
            itName: 'RealEstate ROI Lab', enName: 'RealEstate ROI Lab',
            itUrl: '/roi-immobiliare', enUrl: '/en/real-estate-roi-calculator',
            itBadge: 'Cap Rate & Affitto', enBadge: 'Rent vs Buy',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 10l9-7 9 7v11a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V10z"/>'
        },
        {
            id: 'margine', cat: 'finance', color: 'bg-emerald-600',
            itName: 'Margin & Markup Lab', enName: 'MarginMarkup Lab',
            itUrl: '/margine', enUrl: '/en/margin-markup-calculator',
            itBadge: 'Margine / Markup', enBadge: 'Margin / Markup',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>'
        },
        {
            id: 'risparmio', cat: 'finance', color: 'bg-emerald-600',
            itName: 'SavingsGoal Lab', enName: 'SavingsGoal Lab',
            itUrl: '/risparmio', enUrl: '/en/savings-goal-calculator',
            itBadge: 'Obiettivo', enBadge: 'Sinking Fund',
            svg: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'
        },
        // OmniFood
        {
            id: 'shelflife', cat: 'food', color: 'bg-orange-700',
            itName: 'ShelfLife Lab', enName: 'ShelfLife Lab',
            itUrl: '/shelflife', enUrl: '/en/shelf-life-calculator',
            itBadge: 'UE / FDA / GSO', enBadge: 'EU / FDA / GSO',
            svg: '<rect x="3" y="4" width="18" height="18" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 2v4M8 2v4M3 10h18"/>'
        },
        {
            id: 'idratazione', cat: 'food', color: 'bg-orange-700',
            itName: 'Idratazione Impasti', enName: 'DoughHydration',
            itUrl: '/idratazione', enUrl: '/en/hydration-balance-calculator',
            itBadge: 'Idratazione & T-Base', enBadge: 'Hydration & DDT',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>'
        },
        {
            id: 'nutriexport', cat: 'food', color: 'bg-orange-700',
            itName: 'NutriExport Lab', enName: 'NutriExport Lab',
            itUrl: '/nutriexport', enUrl: '/en/nutri-export-converter',
            itBadge: 'FDA 21 CFR', enBadge: 'FDA 21 CFR',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>'
        },
        {
            id: 'food-cost', cat: 'food', color: 'bg-orange-700',
            itName: 'Food Cost Ricette', enName: 'RecipeCost',
            itUrl: '/food-cost', enUrl: '/en/food-cost-calculator',
            itBadge: 'Food Cost & Menu', enBadge: 'Menu Pricing',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2a7 7 0 00-7 7v4h14V9a7 7 0 00-7-7zM5 13v7h14v-7"/>'
        },
        {
            id: 'impasti', cat: 'food', color: 'bg-orange-700',
            itName: 'BatchScaler Lab', enName: 'BatchScaler Lab',
            itUrl: '/impasti', enUrl: '/en/batch-scaler-calculator',
            itBadge: "Baker's %", enBadge: "Baker's %",
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M7 12h10M10 18h4"/>'
        }
    ];

    const TOOLS_BY_ID = Object.fromEntries(TOOLS.map(t => [t.id, t]));

    // Single canonical SVG flags (18x12 sharp, crisp 1px subtle outline)
    const FLAG_SVG_IT = '<svg data-omni-flag="1" data-omni-lang="it" width="18" height="12" viewBox="0 0 18 12" style="width:18px;height:12px;min-width:18px;display:block;border-radius:0px;box-shadow:0 0 0 1px rgba(15,23,42,0.15);" aria-hidden="true"><rect x="0" y="0" width="6" height="12" fill="#009246"/><rect x="6" y="0" width="6" height="12" fill="#FFFFFF"/><rect x="12" y="0" width="6" height="12" fill="#CE2B37"/></svg>';
    const FLAG_SVG_EN = '<svg data-omni-flag="1" data-omni-lang="en" width="18" height="12" viewBox="0 0 18 12" style="width:18px;height:12px;min-width:18px;display:block;border-radius:0px;box-shadow:0 0 0 1px rgba(15,23,42,0.15);" aria-hidden="true"><rect width="18" height="12" fill="#FFFFFF"/><rect y="0" width="18" height="1.7" fill="#B22234"/><rect y="3.4" width="18" height="1.7" fill="#B22234"/><rect y="6.8" width="18" height="1.7" fill="#B22234"/><rect y="10.2" width="18" height="1.8" fill="#B22234"/><rect width="8.5" height="6.8" fill="#3C3B6E"/><circle cx="2.1" cy="1.9" r="0.65" fill="#FFFFFF"/><circle cx="4.25" cy="1.9" r="0.65" fill="#FFFFFF"/><circle cx="6.4" cy="1.9" r="0.65" fill="#FFFFFF"/><circle cx="3.2" cy="3.4" r="0.65" fill="#FFFFFF"/><circle cx="5.35" cy="3.4" r="0.65" fill="#FFFFFF"/><circle cx="2.1" cy="4.9" r="0.65" fill="#FFFFFF"/><circle cx="4.25" cy="4.9" r="0.65" fill="#FFFFFF"/><circle cx="6.4" cy="4.9" r="0.65" fill="#FFFFFF"/></svg>';

    const SUN_SVG = '<svg width="15" height="15" style="width:15px;height:15px;" class="text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
    const MOON_SVG = '<svg width="15" height="15" style="width:15px;height:15px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

    const BRAND_LOGO_SVG = '<svg class="w-full h-full" style="display:block;" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="13.2" stroke="#ffffff" stroke-width="3.4"/><path d="M 7.5 11.5 H 24.5 M 16 11.5 V 24.5" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="11.5" r="2.1" fill="#38bdf8"/></svg>';

    function detectContext() {
        const path = (window.location.pathname || '').replace(/\.html$/, '').replace(/\/+$/, '').toLowerCase() || '/';
        const isEn = path === '/en' || path.startsWith('/en/') || (window.location.search || '').includes('lang=en');
        let current = null;
        for (const t of TOOLS) {
            if (path === t.itUrl || path === t.enUrl || path.endsWith('/' + t.id)) {
                current = t;
                break;
            }
        }
        return { path, isEn, current };
    }

    function getStoredTabs() {
        try {
            const raw = localStorage.getItem(TABS_KEY) || sessionStorage.getItem(TABS_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed.filter(id => !!TOOLS_BY_ID[id]) : [];
            // 1c. Private Build Version Badge (visible ONLY on localhost BETA or when omni_notrack=1)
            (function mountPrivateVersionBadge() {
                if (document.getElementById('omniPrivateVerBadge')) return;
                const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
                let isNoTrack = false;
                try { isNoTrack = localStorage.getItem('omni_notrack') === '1'; } catch (e) {}
                if (!isLocal && !isNoTrack) return;

                const badge = document.createElement('div');
                badge.id = 'omniPrivateVerBadge';
                badge.className = 'no-print';
                const ver = 'v142';
                const envLabel = isLocal ? 'BETA' : 'WEB';
                const bg = isLocal ? '#dc2626' : '#2563eb';
                badge.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:90;padding:3px 8px;font-family:JetBrains Mono,monospace;font-size:10px;font-weight:800;letter-spacing:0.04em;color:#ffffff;background:' + bg + ';opacity:0.9;pointer-events:none;border-radius:0px;box-shadow:0 2px 6px rgba(0,0,0,0.2);';
                badge.textContent = ver + ' \u00B7 ' + envLabel;
                document.body.appendChild(badge);
            })();

        } catch (e) {
            return [];
        }
    }

    function saveStoredTabs(tabs) {
        try {
            const clean = Array.from(new Set(tabs.filter(id => !!TOOLS_BY_ID[id])));
            const data = JSON.stringify(clean);
            localStorage.setItem(TABS_KEY, data);
            sessionStorage.setItem(TABS_KEY, data);
            // 1c. Private Build Version Badge (visible ONLY on localhost BETA or when omni_notrack=1)
            (function mountPrivateVersionBadge() {
                if (document.getElementById('omniPrivateVerBadge')) return;
                const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
                let isNoTrack = false;
                try { isNoTrack = localStorage.getItem('omni_notrack') === '1'; } catch (e) {}
                if (!isLocal && !isNoTrack) return;

                const badge = document.createElement('div');
                badge.id = 'omniPrivateVerBadge';
                badge.className = 'no-print';
                const ver = 'v142';
                const envLabel = isLocal ? 'BETA' : 'WEB';
                const bg = isLocal ? '#dc2626' : '#2563eb';
                badge.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:90;padding:3px 8px;font-family:JetBrains Mono,monospace;font-size:10px;font-weight:800;letter-spacing:0.04em;color:#ffffff;background:' + bg + ';opacity:0.9;pointer-events:none;border-radius:0px;box-shadow:0 2px 6px rgba(0,0,0,0.2);';
                badge.textContent = ver + ' \u00B7 ' + envLabel;
                document.body.appendChild(badge);
            })();

        } catch (e) {}
    }

    // Single canonical Flag + USA/ITA + Dark Mode Pill HTML
    function buildLangThemePillHTML(isEn, isMobile) {
        const selectId = isMobile ? 'langSelectMobile' : 'langSelect';
        const labelId = isMobile ? 'langDisplayLabelMobile' : 'langDisplayLabel';
        const darkBtnId = isMobile ? 'darkModeBtnMobile' : 'darkModeBtn';
        const flagSvg = isEn ? FLAG_SVG_EN : FLAG_SVG_IT;
        const labelTxt = isEn ? 'USA' : 'ITA';
        const isDark = document.documentElement.classList.contains('omni-dark');
        const themeIcon = isDark ? SUN_SVG : MOON_SVG;
        const themeTitle = isEn ? 'Toggle Light/Dark Theme' : 'Cambia Tema Chiaro/Scuro';

        return `<div data-omni-shell-pill="1" class="omni-unified-lang-pill">
            <div class="omni-unified-lang-trigger" title="${isEn ? 'Switch Language / Market' : 'Cambia Lingua / Mercato'}">
                ${flagSvg}
                <span id="${labelId}" class="omni-unified-lang-code">${labelTxt}</span>
                <svg width="11" height="11" style="width:11px;height:11px;opacity:0.6;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
                <select id="${selectId}" data-lang-switcher onchange="if(window.omniSwitchLanguage) window.omniSwitchLanguage(this.value); else if(window.changeLanguage) window.changeLanguage(this.value);" class="omni-unified-lang-select" aria-label="Language Selector">
                    <option value="it"${!isEn ? ' selected' : ''}>ITA</option>
                    <option value="en"${isEn ? ' selected' : ''}>USA</option>
                </select>
            </div>
            <span class="omni-unified-pill-sep"></span>
            <button type="button" id="${darkBtnId}" onclick="window.toggleDarkMode()" class="omni-unified-dark-btn" title="${themeTitle}" aria-label="${themeTitle}">
                ${themeIcon}
            </button>
        </div>`;
    }

    function buildDropdownHTML(isEn, currentTool) {
        const headerTitle = isEn ? 'All Suite Calculators' : 'Tutti i Calcolatori';
        const countLabel = isEn ? `${TOOLS.length} Tools` : `${TOOLS.length} Tool`;
        const activeCat = currentTool ? currentTool.cat : '';

        const sections = CATEGORIES.map(cat => {
            const items = TOOLS.filter(t => t.cat === cat.key);
            const openAttr = (cat.key === activeCat) ? ' open' : '';
            const links = items.map(t => {
                const isActive = currentTool && currentTool.id === t.id;
                const url = isEn ? t.enUrl : t.itUrl;
                const name = isEn ? t.enName : t.itName;
                const badge = isEn ? t.enBadge : t.itBadge;
                const rowClass = isActive
                    ? 'flex items-center justify-between p-2 rounded-none text-xs transition bg-slate-900 text-white dark:bg-blue-600 font-semibold'
                    : 'flex items-center justify-between p-2 rounded-none text-xs transition text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800';
                return `<a href="${url}" onclick="if(window.openToolInTab) window.openToolInTab('${t.id}');" data-nav-tool-id="${t.id}" class="${rowClass}">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="w-4 h-4 rounded-none ${t.color} text-white flex items-center justify-center p-0.5 shrink-0"><svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">${t.svg}</svg></span>
                        <span class="nav-tool-name font-bold truncate">${name}</span>
                    </div>
                    <span class="nav-tool-badge text-[9px] uppercase px-1.5 py-0.5 rounded-none bg-black/10 font-mono font-bold shrink-0">${badge}</span>
                </a>`;
            }).join('');

            return `<details class="group/cat" data-cat="${cat.key}"${openAttr}>
                <summary class="px-2 py-1.5 text-[10px] font-extrabold uppercase tracking-wider ${cat.text} flex items-center justify-between w-full hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden" style="border-radius: 0px;">
                    <span class="flex items-center gap-1.5">
                        <span class="w-1.5 h-1.5 rounded-none ${cat.dot}"></span>
                        <span>${cat.label} (${items.length})</span>
                    </span>
                    <svg class="w-3.5 h-3.5 text-slate-400 transition-transform duration-150 group-open/cat:rotate-180 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                </summary>
                <div class="space-y-0.5 pt-1">${links}</div>
            </details>`;
        }).join('');

        return `<div class="px-2 pt-1 pb-1 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span id="headerDropTitle">${headerTitle}</span>
            <span class="text-blue-600 dark:text-blue-400 font-mono tabular-nums font-bold">${countLabel}</span>
        </div>${sections}`;
    }

    // 1. Replace Desktop Top Chrome Tab Strip (#omniChromeTabsBar) completely
    function renderUnifiedChromeTabs() {
        const { isEn, current } = detectContext();
        let tabs = getStoredTabs();
        if (current && !tabs.includes(current.id)) {
            tabs.push(current.id);
            saveStoredTabs(tabs);
        }

        let bar = document.getElementById('omniChromeTabsBar');
        if (!bar) return;

        const homeUrl = isEn ? '/en/' : '/';
        const isHome = !current;
        const homeCls = isHome
            ? 'flex items-center gap-1.5 px-3 h-[34px] bg-[#FFFFFF] dark:bg-slate-900 text-[#0F172A] dark:text-slate-100 font-bold border-t-2 border-blue-600 shrink-0 text-[12px] border-r border-slate-300 dark:border-slate-800 shadow-xs select-none group'
            : 'flex items-center gap-1.5 px-3 h-[34px] bg-[#F8FAFC] dark:bg-[#1e293b] hover:bg-slate-100 dark:hover:bg-slate-800 text-[#475569] dark:text-slate-200 font-medium border-t-2 border-transparent transition shrink-0 text-[12px] border-r border-slate-200 dark:border-slate-700 select-none group';

        const tabsHTML = tabs.map(id => {
            const tool = TOOLS_BY_ID[id];
            if (!tool) return '';
            const isActive = current && current.id === id;
            const targetUrl = isEn ? tool.enUrl : tool.itUrl;
            const name = isEn ? tool.enName : tool.itName;
            const closeTitle = isEn ? 'Close tab' : 'Chiudi scheda';
            const cls = isActive
                ? 'omni-dyn-tab active-tab group flex items-center gap-2 px-3 h-[34px] text-[12px] border-t-2 border-r transition shrink-0 cursor-pointer bg-[#FFFFFF] dark:bg-slate-900 text-[#0F172A] dark:text-slate-100 border-t-blue-600 border-r-slate-300 dark:border-r-slate-700 font-bold shadow-xs'
                : 'omni-dyn-tab inactive-tab group flex items-center gap-2 px-3 h-[34px] text-[12px] border-t-2 border-r transition shrink-0 cursor-pointer bg-[#F8FAFC] dark:bg-[#1e293b] hover:bg-slate-100 dark:hover:bg-slate-700 text-[#475569] dark:text-slate-300 border-t-transparent border-r-slate-200 dark:border-r-slate-700 font-medium';

            return `<div${isActive ? ' id="omniTabActive"' : ''} class="${cls}" style="border-radius:0px;width:175px;min-width:175px;max-width:175px;justify-content:space-between;">
                <a href="${targetUrl}" class="flex items-center gap-1.5 text-inherit no-underline min-w-0 flex-1">
                    <span class="w-4 h-4 ${tool.color} text-white flex items-center justify-center p-0.5 shrink-0" style="border-radius:0px;"><svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">${tool.svg}</svg></span>
                    <span class="truncate block">${name}</span>
                </a>
                <button type="button" onclick="event.preventDefault(); event.stopPropagation(); window.closeToolTab('${id}')" class="close-tab ml-1 w-4 h-4 flex items-center justify-center text-slate-400 hover:text-white hover:bg-rose-600 transition cursor-pointer shrink-0" style="border-radius:0px;" title="${closeTitle}">
                    <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
            </div>`;
        }).join('');

        const plusTitle = isEn ? 'Open another tool' : 'Apri un altro strumento';
        const plusDropdownHTML = buildDropdownHTML(isEn, current);
        bar.className = 'hidden md:flex bg-white dark:bg-[#0b1120] px-3 pt-2 pb-0 items-center justify-start border-b border-slate-200 dark:border-slate-800 text-xs select-none sticky top-0 z-50 shadow-xs no-print';
        bar.innerHTML = `<div id="omniChromeTabsTrack" class="flex items-center gap-1 overflow-x-auto no-scrollbar w-full">
            <a href="${homeUrl}" id="omniTabHome" class="${homeCls}" style="border-radius:0px;width:175px;min-width:175px;max-width:175px;justify-content:center;" title="${isEn ? 'Back to Home' : 'Torna alla Home'}">
                <div class="w-[20px] h-[20px] bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-2xs shrink-0" style="border-radius:0px;width:20px;height:20px;">
                    ${BRAND_LOGO_SVG}
                </div>
                <div class="flex items-center gap-1 leading-none shrink-0">
                    <span class="font-jakarta font-black text-[12px] tracking-tight leading-none">Omni<span class="text-blue-600 dark:text-blue-400">Tools</span></span>
                    <span class="omni-lab-pill text-[9px] font-jakarta font-extrabold uppercase tracking-wider px-1 py-0.2 border leading-none" style="border-radius:0px;">LAB</span>
                </div>
            </a>
            ${tabsHTML}
            <button type="button" id="omniChromeAddTabBtn" onclick="window.toggleChromePlusMenu(event)" class="flex items-center justify-center w-[34px] h-[34px] bg-[#F8FAFC] dark:bg-[#1e293b] hover:bg-slate-100 dark:hover:bg-slate-700 text-[#475569] dark:text-slate-200 border-t-2 border-t-transparent border-r border-slate-200 dark:border-slate-700 transition shrink-0 cursor-pointer" style="border-radius:0px;" title="${plusTitle}" aria-expanded="false">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
        </div>
        <div id="chromePlusToolDropdown" class="hidden fixed w-72 sm:w-80 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl p-2 z-[70] space-y-2 text-left max-h-[80vh] overflow-y-auto" style="border-radius:0px;top:42px;left:12px;">
            ${plusDropdownHTML}
        </div>`;

        window.toggleChromePlusMenu = function (e) {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }
            const btn = document.getElementById('omniChromeAddTabBtn');
            const drop = document.getElementById('chromePlusToolDropdown');
            if (!btn || !drop) return;
            const willOpen = drop.classList.contains('hidden');
            if (willOpen) {
                const rect = btn.getBoundingClientRect();
                const leftPos = Math.max(12, Math.min(rect.left, window.innerWidth - 332));
                drop.style.top = (rect.bottom + 2) + 'px';
                drop.style.left = leftPos + 'px';
                drop.classList.remove('hidden');
                btn.setAttribute('aria-expanded', 'true');
            } else {
                drop.classList.add('hidden');
                btn.setAttribute('aria-expanded', 'false');
            }
        };
        if (!window._omniChromePlusOutsideBound) {
            window._omniChromePlusOutsideBound = true;
            document.addEventListener('click', function (ev) {
                const drop = document.getElementById('chromePlusToolDropdown');
                const btn = document.getElementById('omniChromeAddTabBtn');
                if (drop && !drop.classList.contains('hidden') && !drop.contains(ev.target) && (!btn || !btn.contains(ev.target))) {
                    drop.classList.add('hidden');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // Keep #omniChromeTabsBar visibility and header.omni-home-header top offset in sync
        const homeHeader = document.querySelector('header.omni-home-header');
        if (window.innerWidth < 768) {
            bar.classList.add('omni-tabs-hidden');
            bar.style.display = 'none';
            if (homeHeader) {
                homeHeader.classList.remove('omni-header-pinned-top');
                homeHeader.style.top = '0px';
            }
        } else if (isHome && tabs.length === 0) {
            bar.classList.add('omni-tabs-hidden');
            bar.style.display = 'none';
            if (homeHeader) {
                homeHeader.classList.add('omni-header-pinned-top');
                homeHeader.style.top = '0px';
            }
        } else {
            bar.classList.remove('omni-tabs-hidden');
            bar.style.display = '';
            if (homeHeader) {
                homeHeader.classList.remove('omni-header-pinned-top');
                homeHeader.style.top = '42px';
            }
        }
    }

    // 2. Replace Desktop <header> & Mobile #omniMobileDualHeader from ONE single template
    function mountUnifiedHeaders(isEn, currentTool) {
        // On Hub / Non-calculator pages: still replace the lang/theme pill so the flag & USA/ITA pill is 100% identical!
        if (!currentTool) {
            document.querySelectorAll('#langSelect, #langSelectMobile').forEach((sel) => {
                const isMob = sel.id === 'langSelectMobile';
                const pillContainer = sel.closest('.omni-lang-theme-pill') || (sel.parentElement && sel.parentElement.parentElement);
                if (pillContainer && !pillContainer.hasAttribute('data-omni-shell-pill')) {
                    pillContainer.outerHTML = buildLangThemePillHTML(isEn, isMob);
                }
            });
            return;
        }

        document.body.setAttribute('data-omni-tool', currentTool.id);
        document.body.setAttribute('data-omni-cat', currentTool.cat);
        const cat = CAT_BY_KEY[currentTool.cat] || CATEGORIES[0];
        const toolName = isEn ? currentTool.enName : currentTool.itName;
        const toolBadge = isEn ? currentTool.enBadge : currentTool.itBadge;
        const helpLabel = isEn ? 'Guide' : 'Guida';
        const CAT_HEX = { building: '#D97706', graph: '#0369A1', finance: '#059669', food: '#C2410C' };
        const divColor = CAT_HEX[currentTool.cat] || '#2563EB';
        const homeUrl = isEn ? '/en/' : '/';
        const dropHTML = buildDropdownHTML(isEn, currentTool);

        // A. Desktop <header> (Single Clean Row: Home Brand + Tool Title/Badge on Left | Guida + Lang/Theme + Installa on Right)
        const oldHeader = document.querySelector('header');
        if (oldHeader) {
            const newHeaderHTML = `<header id="omniUnifiedDesktopHeader" class="hidden md:flex no-print bg-white dark:bg-[#0B1120] border-b border-[#E2E8F0] dark:border-slate-800 sticky top-[42px] z-40 items-center shadow-xs" style="border-radius:0px;min-height:66px;padding:8px 0;">
                <div class="max-w-5xl mx-auto px-3 sm:px-6 w-full flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                        <a href="${homeUrl}" class="flex items-center gap-2.5 group omni-brand-logo select-none shrink-0" style="text-decoration:none;" title="OmniTools Lab — Precision Engineering Suite">
                            <div style="border-radius:0px;width:40px;height:40px;min-width:40px;min-height:40px;" class="bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-sm p-1.5 shrink-0 transition-transform group-hover:scale-105">
                                ${BRAND_LOGO_SVG}
                            </div>
                            <div class="flex flex-col justify-center">
                                <div class="flex items-center gap-1.5 leading-none">
                                    <span class="font-jakarta font-black text-lg text-slate-900 dark:text-white tracking-tight leading-none">Omni<span class="text-blue-600">Tools</span></span>
                                    <span class="text-[10px] font-jakarta font-extrabold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200 px-1.5 py-0.5 border border-blue-200/80 dark:border-blue-700/60 leading-none" style="border-radius:0px;">LAB</span>
                                </div>
                                <span class="text-[10px] text-slate-500 dark:text-slate-400 font-medium inline leading-tight mt-0.5">Precision Utilities Suite</span>
                            </div>
                        </a>

                        <span class="shrink-0" style="width:2px;height:28px;background-color:${divColor};" aria-hidden="true"></span>

                        <div class="relative min-w-0">
                            <button type="button" id="headerToolMenuBtn" onclick="window.toggleHeaderToolMenu(event)" class="flex items-center gap-2 px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer select-none border border-transparent hover:border-slate-300 dark:hover:border-slate-700" style="border-radius:0px;" title="${isEn ? 'Switch suite calculator' : 'Cambia calcolatore suite'}">
                                <div style="border-radius:0px;width:30px;height:30px;min-width:30px;min-height:30px;" class="${currentTool.color} flex items-center justify-center text-white shrink-0 p-1 shadow-2xs">
                                    <svg class="w-full h-full" style="width:18px;height:18px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${currentTool.svg}</svg>
                                </div>
                                <span class="font-bold text-[#0F172A] dark:text-slate-100 truncate tracking-tight" style="font-size:15px;">${toolName}</span>
                                <svg id="headerToolMenuChevron" class="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-150 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                            </button>
                            <div id="headerToolDropdown" class="hidden absolute left-0 mt-1 w-72 sm:w-80 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl p-2 z-50 space-y-2 text-left max-h-[80vh] overflow-y-auto" style="border-radius:0px;">
                                ${dropHTML}
                            </div>
                        </div>
                        <span class="hidden sm:inline-block omni-branch-pill shrink-0" style="border-radius:0px;">${toolBadge}</span>
                    </div>

                    <div class="flex items-center gap-2 shrink-0">
                        <button type="button" id="headerHelpBtn" onclick="if(window.openHelpDrawer) window.openHelpDrawer()" class="no-print omni-branch-help-btn inline-flex items-center justify-center gap-1.5 px-3 text-xs font-semibold transition cursor-pointer shrink-0" style="border-radius:0px;height:36px;" title="${isEn ? 'Quick Guide & Formulas' : 'Guida Rapida & Formule'}">
                            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                            <span id="headerHelpText" class="text-[12px] font-semibold">${helpLabel}</span>
                        </button>
                        ${buildLangThemePillHTML(isEn, false)}
                        <button type="button" onclick="if(window.triggerInstall){window.triggerInstall();}else if(window.triggerPwaInstall){window.triggerPwaInstall();}" id="headerInstallBtn" class="inline-flex items-center gap-1.5 px-3 text-xs font-semibold text-[#0F172A] dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-[#F1F5F9] dark:hover:bg-slate-800 border border-[#0F172A] dark:border-slate-400 transition-all duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0" style="border-radius:0px;height:36px;" title="${isEn ? 'Install OmniTools Lab' : 'Installa OmniTools Lab'}">
                            <svg width="14" height="14" class="w-3.5 h-3.5 text-[#475569] dark:text-slate-300 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                            <span id="headerInstallText" class="tracking-tight">${isEn ? 'Install' : 'Installa'}</span>
                        </button>
                    </div>
                </div>
            </header>`;
            oldHeader.outerHTML = newHeaderHTML;
        }

        // B. Mobile Dual-Tier Header (#omniMobileDualHeader)
        const oldMobile = document.getElementById('omniMobileDualHeader');
        if (oldMobile) {
            const newMobileHTML = `<div id="omniMobileDualHeader" class="md:hidden no-print sticky top-0 z-50 bg-white dark:bg-[#0f172a] border-b border-slate-200 dark:border-slate-800 shadow-xs" style="border-radius:0px;">
                <div class="mobile-tier-1 bg-white dark:bg-[#0B1120] flex items-center justify-between border-b border-slate-200 dark:border-slate-800 select-none" style="padding:6px 10px;gap:6px;">
                    <a href="${homeUrl}" class="flex items-center group omni-brand-logo select-none cursor-pointer shrink-0" style="gap:6px;text-decoration:none;" title="OmniTools Lab — Precision Engineering Suite">
                        <div class="bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-sm p-1 shrink-0" style="border-radius:0px;width:30px;height:30px;">
                            ${BRAND_LOGO_SVG}
                        </div>
                        <div class="flex flex-col justify-center">
                            <div class="flex items-center leading-none" style="gap:4px;">
                                <span class="font-jakarta font-black text-slate-900 dark:text-white tracking-tight leading-none" style="font-size:15px;">Omni<span class="text-blue-600">Tools</span></span>
                                <span class="font-jakarta font-extrabold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200 border border-blue-200/80 dark:border-blue-700/60 leading-none" style="border-radius:0px;font-size:9px;padding:2px 4px;">LAB</span>
                            </div>
                            <span class="hidden min-[420px]:inline text-slate-500 dark:text-slate-400 font-medium leading-tight mt-0.5" style="font-size:9px;">Precision Utilities Suite</span>
                        </div>
                    </a>
                    <div class="flex items-center shrink-0" style="gap:6px;">
                        ${buildLangThemePillHTML(isEn, true)}
                        <button type="button" id="installBtnMobile" aria-label="${isEn ? 'Install app offline' : 'Installa app offline'}" title="${isEn ? 'Use offline without browser' : 'Usalo offline in cantiere/laboratorio'}" onclick="if(window.triggerInstall){window.triggerInstall();}else if(window.triggerPwaInstall){window.triggerPwaInstall();}" class="omni-mobile-install-btn inline-flex items-center font-semibold text-[#0F172A] dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-[#F1F5F9] dark:hover:bg-slate-800 transition-all duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0" style="border-radius:0px;height:32px;padding:0 8px;font-size:11px;gap:4px;border:1px solid #0F172A;">
                            <svg width="14" height="14" class="w-3.5 h-3.5 text-[#475569] dark:text-slate-300 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                            <span class="hidden min-[400px]:inline tracking-tight">${isEn ? 'Install' : 'Installa'}</span>
                        </button>
                    </div>
                </div>
                <div class="mobile-tier-2 bg-white dark:bg-[#0f172a] px-3 py-1.5 flex items-center justify-between">
                    <div class="relative flex items-center min-w-0">
                        <button type="button" id="mobileHeaderToolMenuBtn" onclick="window.toggleMobileHeaderToolMenu(event)" class="flex items-center gap-2 px-1.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer select-none border border-transparent" style="border-radius:0px;">
                            <div class="w-6 h-6 ${currentTool.color} flex items-center justify-center text-white shrink-0 p-1" style="border-radius:0px;">
                                <svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${currentTool.svg}</svg>
                            </div>
                            <span class="text-[14px] font-bold text-slate-900 dark:text-slate-100 truncate">${toolName}</span>
                            <svg id="mobileHeaderToolMenuChevron" class="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-150 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div id="mobileHeaderToolDropdown" class="hidden absolute left-0 top-full mt-1 w-72 max-w-[88vw] bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl p-2 z-50 space-y-2 text-left max-h-[75vh] overflow-y-auto" style="border-radius:0px;">
                            ${dropHTML}
                        </div>
                    </div>
                    <button type="button" onclick="if(window.openHelpDrawer) window.openHelpDrawer()" class="omni-branch-help-btn inline-flex items-center gap-1 h-[30px] px-2.5 text-[11px] font-semibold cursor-pointer shrink-0" style="border-radius:0px;">
                        <svg class="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                        <span>${helpLabel}</span>
                    </button>
                </div>
            </div>`;
            oldMobile.outerHTML = newMobileHTML;
        }

        // C. Normalize Hero & Primary Calculator Card identically across all tools
        const mainEl = document.querySelector('main');
        const h1 = mainEl ? mainEl.querySelector('h1, h1#heroTitle, h1#mainTitle') : null;
        if (h1 && mainEl) {
            const heroTextCol = h1.parentElement;
            let heroWrap = heroTextCol;
            while (heroWrap && heroWrap.parentElement && heroWrap.parentElement !== mainEl) {
                heroWrap = heroWrap.parentElement;
            }

            if (heroWrap && heroWrap !== mainEl) {
                heroWrap.classList.remove('text-center', 'items-center', 'mx-auto');
                heroWrap.classList.add('omni-tool-hero-wrap');
            }
            if (heroTextCol && heroTextCol !== mainEl) {
                heroTextCol.classList.remove('text-center', 'items-center', 'mx-auto');
                heroTextCol.classList.add('omni-tool-hero-text');
            }

            // Standardize Kicker (Branch + Badge) above H1
            const catNames = { building: 'OMNIBUILDING', finance: 'OMNIFINANCE', graph: 'OMNIGRAPH', food: 'OMNIFOOD' };
            const kickerText = `${catNames[currentTool.cat] || 'OMNITOOLS'} · ${toolBadge.toUpperCase()}`;
            const prevEl = h1.previousElementSibling;
            if (prevEl && !prevEl.matches('h1, h2, p, button, select, input')) {
                prevEl.className = 'omni-tool-kicker';
                prevEl.textContent = kickerText;
            } else {
                const k = document.createElement('div');
                k.className = 'omni-tool-kicker';
                k.textContent = kickerText;
                h1.insertAdjacentElement('beforebegin', k);
            }

            // Standardize H1 & Subtitle
            h1.classList.remove('text-center', 'mx-auto');
            h1.classList.add('omni-tool-h1');
            const p = heroTextCol ? heroTextCol.querySelector('p') : null;
            if (p) {
                p.classList.remove('text-center', 'mx-auto');
                p.classList.add('omni-tool-sub');
            }

            // Standardize top colored accent bar on primary calculator card
            let nextCard = heroWrap ? heroWrap.nextElementSibling : null;
            while (nextCard && (nextCard.classList.contains('print-only') || nextCard.tagName === 'SCRIPT' || nextCard.tagName === 'STYLE')) {
                nextCard = nextCard.nextElementSibling;
            }
            if (nextCard) {
                nextCard.classList.add('omni-calc-top-accent');
            }
        }
    }

    // 3. Replace ALL 4 Divisions inside Footer OMNITOOLS NETWORK box with ONE canonical suite directory

    // Centralized Home Branch Bar rendered across all tool pages (exact match with Home icons & colors)
    function renderSharedBranchBar(isEn, currentTool) {
        return; // Disabled on individual tool pages
        if (document.getElementById('omniBranchTabsBar') || document.getElementById('omniSharedBranchBar')) return;
        const baseHome = isEn ? '/en/' : '/';
        const activeCat = currentTool ? currentTool.cat : 'all';
        const items = [
            { key: 'all', label: 'OmniTools', href: baseHome, bg: '#334155', svg: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>' },
            { key: 'building', label: 'OmniBuilding', href: baseHome + '?branch=building', bg: '#d97706', svg: '<path d="M21.3 8.7 8.7 21.3c-.4.4-1 .4-1.4 0l-4.6-4.6c-.4-.4-.4-1 0-1.4L15.3 2.7c.4-.4 1-.4 1.4 0l4.6 4.6c.4.4.4 1 0 1.4Z"/><path d="m14.5 3.5 2 2"/><path d="m11.5 6.5 2 2"/><path d="m8.5 9.5 2 2"/><path d="m5.5 12.5 2 2"/>' },
            { key: 'finance', label: 'OmniFinance', href: baseHome + '?branch=finance', bg: '#059669', svg: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>' },
            { key: 'graph', label: 'OmniGraph', href: baseHome + '?branch=graph', bg: '#0369a1', svg: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>' },
            { key: 'food', label: 'OmniFood', href: baseHome + '?branch=food', bg: '#c2410c', svg: '<path d="M3 6l3 18h12l3-18H3zm6 0v18m6-18v18"/>' }
        ];
        const bar = document.createElement('nav');
        bar.id = 'omniSharedBranchBar';
        bar.setAttribute('aria-label', isEn ? 'Branch navigation' : 'Navigazione branche');
        bar.className = 'no-print w-full overflow-x-auto no-scrollbar';
        bar.innerHTML = `<div class="max-w-5xl mx-auto px-3 sm:px-4 py-1.5 grid grid-cols-2 sm:grid-cols-5 gap-1.5">` +
            items.map((it, idx) => {
                const isActive = activeCat === it.key;
                const spanCls = idx === 0 ? 'col-span-2 sm:col-span-1' : '';
                const activeCls = isActive
                    ? 'font-bold text-slate-900 dark:text-white bg-white dark:bg-slate-900 shadow-2xs'
                    : 'font-semibold text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-800';
                const borderStyle = isActive ? `border:2px solid ${it.bg};` : '';
                return `<a href="${it.href}" class="${spanCls} flex items-center h-[36px] border border-slate-200 dark:border-slate-800 transition overflow-hidden ${activeCls}" style="border-radius:0px;${borderStyle}">` +
                    `<span class="w-[36px] h-full flex items-center justify-center text-white shrink-0" style="background-color:${it.bg};"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${it.svg}</svg></span>` +
                    `<span class="px-2 text-[12px] truncate">${it.label}</span>` +
                    `</a>`;
            }).join('') +
            `</div>`;
        const mob = document.getElementById('omniMobileDualHeader');
        const hdr = document.querySelector('header');
        const anchor = (mob && window.innerWidth < 768) ? mob : (hdr || mob);
        if (anchor && anchor.parentNode) {
            anchor.insertAdjacentElement('afterend', bar);
        }
    }
    function syncNetworkFooter(isEn) {
        // Ensure OmniDesk is completely removed everywhere
        document.querySelectorAll('[id*="omniDesk"], [id*="OmniDesk"], [class*="omnidesk"]').forEach(el => el.remove());
        const deskSpan = document.getElementById('footerCatDesk');
        if (deskSpan) { const w = deskSpan.closest('div.space-y-1\\.5') || deskSpan.parentElement?.parentElement; if (w) w.remove(); }

        // Centralize Share & Suggest banners in clean Light Mode with branch accents
        const activeCat = (typeof currentTool !== 'undefined' && currentTool && CAT_BY_KEY[currentTool.cat]) ? CAT_BY_KEY[currentTool.cat] : CAT_BY_KEY.building;
        document.querySelectorAll('#shareBanner, #suggestBanner, #toolSuggestBanner').forEach(el => {
            el.classList.remove('bg-slate-900', 'text-white', 'border-slate-800');
            el.classList.add('bg-white', 'dark:bg-slate-900', 'text-slate-900', 'dark:text-slate-100', 'border-slate-200', 'dark:border-slate-800', 'rounded-none');
        });
        const netSub = document.getElementById('footerNetSub');
        if (netSub) {
            netSub.textContent = isEn
                ? `${TOOLS.length} Free Tools • Precision Utilities Suite`
                : `${TOOLS.length} Strumenti Gratuiti • Precision Utilities Suite`;
        }

        const catMap = [
            { id: 'footerCatBuilding', key: 'building' },
            { id: 'footerCatGraph', key: 'graph' },
            { id: 'footerCatFinance', key: 'finance' },
            { id: 'footerCatFood', key: 'food' }
        ];
        const openLabel = isEn ? 'Open →' : 'Apri →';

        // Switch outer OMNITOOLS NETWORK container to clean Light Mode default (preserving Dark Mode)
        const firstCat = document.getElementById('footerCatBuilding');
        const netBox = firstCat ? firstCat.closest('div.bg-slate-900, div.bg-slate-50, div[class*="rounded-"]') : null;
        if (netBox) {
            netBox.classList.remove('bg-slate-900', 'text-white', 'border-slate-800');
            netBox.classList.add('bg-slate-50', 'dark:bg-slate-900', 'text-slate-900', 'dark:text-slate-100', 'border-slate-200', 'dark:border-slate-800');
            netBox.querySelectorAll('span.text-white').forEach(el => {
                el.classList.remove('text-white');
                el.classList.add('text-slate-900', 'dark:text-white');
            });
            if (netSub) {
                netSub.classList.remove('text-slate-400', 'text-slate-600');
                netSub.classList.add('text-slate-700', 'dark:text-slate-300');
            }
        }

        catMap.forEach(({ id, key }) => {
            const span = document.getElementById(id);
            if (!span) return;
            const cat = CAT_BY_KEY[key];
            const catTools = TOOLS.filter(t => t.cat === key);
            span.textContent = isEn ? cat.enNetTitle : cat.itNetTitle;
            span.className = `text-xs font-extrabold uppercase tracking-wider ${cat.text}`;
            const details = span.closest('details');
            const summary = details ? details.querySelector('summary') : null;
            if (summary) {
                summary.classList.remove('text-slate-200', 'hover:bg-slate-800/60');
                summary.classList.add('text-slate-900', 'dark:text-slate-200', 'hover:bg-slate-100', 'dark:hover:bg-slate-800/60');
            }
            const grid = details ? details.querySelector('div.grid') : null;
            if (grid) {
                grid.innerHTML = catTools.map(t => {
                    const url = isEn ? t.enUrl : t.itUrl;
                    const name = isEn ? t.enName : t.itName;
                    const sub = isEn ? t.enBadge : t.itBadge;
                    return `<a href="${url}" onclick="if(window.openToolInTab) window.openToolInTab('${t.id}');" class="p-2 sm:p-2.5 rounded-none bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 hover:border-slate-400 dark:hover:border-slate-500 flex items-center justify-between transition group">
                        <div class="flex items-center gap-2 min-w-0 pr-1"><span class="w-4 h-4 ${t.color} text-white flex items-center justify-center p-0.5 shrink-0 rounded-none" style="border-radius:0px;"><svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">${t.svg}</svg></span><div class="min-w-0">
                            <span class="font-bold text-slate-900 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-white text-[11px] block truncate">${name}</span>
                            <span class="text-[9px] text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 block truncate tabular-nums">${sub}</span>
                        </div></div>
                        <span class="footer-pill-open text-[9px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 group-hover:text-slate-900 dark:group-hover:text-white font-semibold rounded-none shrink-0">${openLabel}</span>
                    </a>`;
                }).join('');
            }
        });

        // Centralized tool footer disclaimer (IT & EN/US)
        const discText = isEn
            ? "OmniTools Lab provides calculators, formulas, and technical utilities strictly for informational, educational, and preliminary estimation purposes. Outputs are generated automatically from user-supplied inputs and may involve approximations, rounding, or differences due to local regulations, manufacturing tolerances, market conditions, or case-specific variables. Nothing provided constitutes certified engineering, structural, tax, financial, investment, legal, or food-safety/regulatory advice, nor does it replace mandatory inspections or sign-off by qualified professionals. Use of these tools and reliance on their outputs is solely at the user's own risk and responsibility; to the fullest extent permitted by law, OmniTools Lab disclaims liability for any direct or indirect damages, financial losses, production waste, or compliance issues arising from use of the suite."
            : "OmniTools Lab fornisce calcolatori, formule e strumenti tecnici gratuiti esclusivamente a scopo informativo, orientativo e di supporto preliminare. I risultati sono generati automaticamente in base ai dati inseriti dall'utente e possono contenere approssimazioni, arrotondamenti o variazioni legate a normative locali, tolleranze di lavorazione, condizioni di mercato o parametri specifici del caso. Nessun output costituisce consulenza o certificazione professionale, ingegneristica, strutturale, fiscale, finanziaria, d'investimento, legale o alimentare/sanitaria, né esonera dalle verifiche obbligatorie previste dalla legge o da tecnici abilitati. L'utilizzo degli strumenti e delle relative elaborazioni avviene ad esclusivo rischio e sotto la piena responsabilità dell'utente; nei limiti consentiti dalla legge, OmniTools Lab non risponde di eventuali danni diretti, indiretti, perdite economiche, scarti di produzione o non conformità derivanti dall'uso o dall'affidamento sui calcoli.";
        let discEl = document.getElementById('footerDisclaimer');
        if (!discEl && netBox && netBox.parentElement) {
            discEl = document.createElement('p');
            discEl.id = 'footerDisclaimer';
            netBox.insertAdjacentElement('afterend', discEl);
        }
        if (discEl) {
            discEl.textContent = discText;
            discEl.className = 'text-[11px] leading-relaxed text-slate-600 dark:text-slate-400 w-full text-left pt-3';
            discEl.style.maxWidth = '100%';
        }
    }

    // Unified Dark Mode controller across all pages
    function syncDarkButtons(isDark) {
        ['darkModeBtn', 'darkModeBtnMobile'].forEach(id => {
            const btn = document.getElementById(id);
            if (btn) btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
        });
    }

    const origApplyDark = window.applyDark;
    window.applyDark = function (on) {
        document.documentElement.classList.toggle('omni-dark', !!on);
        syncDarkButtons(!!on);
        if (typeof origApplyDark === 'function' && origApplyDark !== window.applyDark) {
            try { origApplyDark(on); } catch (e) {}
            syncDarkButtons(!!on);
        }
    };

    window.toggleDarkMode = function () {
        const next = !document.documentElement.classList.contains('omni-dark');
        try { localStorage.setItem('omnitools_dark', next ? '1' : '0'); } catch (e) {}
        window.applyDark(next);
    };

    // Unified global tab functions
    window.openToolInTab = function (toolId, targetUrl) {
        const tabs = getStoredTabs();
        if (toolId && TOOLS_BY_ID[toolId] && !tabs.includes(toolId)) {
            tabs.push(toolId);
            saveStoredTabs(tabs);
        }
        if (targetUrl) {
            window.location.href = targetUrl;
        }
    };

    window.closeToolTab = function (id) {
        const { isEn, current } = detectContext();
        const tabs = getStoredTabs().filter(x => x !== id);
        saveStoredTabs(tabs);
        if (current && current.id === id) {
            const nextId = tabs.length ? tabs[tabs.length - 1] : '';
            if (nextId && TOOLS_BY_ID[nextId]) {
                window.location.href = isEn ? TOOLS_BY_ID[nextId].enUrl : TOOLS_BY_ID[nextId].itUrl;
            } else {
                window.location.href = isEn ? '/en/' : '/';
            }
        } else {
            renderUnifiedChromeTabs();
        }
    };

    window.renderChromeTabs = renderUnifiedChromeTabs;

    window.omniSwitchLanguage = function (lang) {
        const targetLang = (lang === 'en') ? 'en' : 'it';
        try { localStorage.setItem('omnitools_lang', targetLang); } catch (e) {}
        const ctx = detectContext();
        const search = window.location.search || '';
        if (ctx.currentTool) {
            const dest = targetLang === 'en' ? ctx.currentTool.enUrl : ctx.currentTool.itUrl;
            if (dest && window.location.pathname.replace(/\.html$/, '') !== dest) {
                window.location.href = dest + search;
                return;
            }
        }
        const mirror = document.body && document.body.getAttribute('data-mirror-url');
        if (mirror && mirror !== window.location.pathname) {
            const mirrorIsEn = mirror === '/en' || mirror === '/en/' || mirror.startsWith('/en/');
            if ((targetLang === 'en' && mirrorIsEn) || (targetLang === 'it' && !mirrorIsEn)) {
                window.location.href = mirror + search;
                return;
            }
        }
        const p = (window.location.pathname || '/').replace(/\.html$/, '').toLowerCase();
        if (p === '/' && targetLang === 'en') { window.location.href = '/en/' + search; return; }
        if ((p === '/en' || p === '/en/' || p === '/en/index') && targetLang === 'it') { window.location.href = '/' + search; return; }
        if (typeof window.changeLanguage === 'function') {
            window.changeLanguage(targetLang);
        }
    };

    window.toggleHeaderToolMenu = function (e) {
        if (e) e.stopPropagation();
        const drop = document.getElementById('headerToolDropdown');
        const chev = document.getElementById('headerToolMenuChevron');
        if (!drop) return;
        const isHidden = drop.classList.contains('hidden');
        drop.classList.toggle('hidden', !isHidden);
        if (chev) chev.classList.toggle('rotate-180', isHidden);
    };

    window.toggleMobileHeaderToolMenu = function (e) {
        if (e) e.stopPropagation();
        const drop = document.getElementById('mobileHeaderToolDropdown');
        const chev = document.getElementById('mobileHeaderToolMenuChevron');
        if (!drop) return;
        const isHidden = drop.classList.contains('hidden');
        drop.classList.toggle('hidden', !isHidden);
        if (chev) chev.classList.toggle('rotate-180', isHidden);
    };

    document.addEventListener('click', function (e) {
        [
            ['headerToolDropdown', 'headerToolMenuBtn', 'headerToolMenuChevron'],
            ['mobileHeaderToolDropdown', 'mobileHeaderToolMenuBtn', 'mobileHeaderToolMenuChevron']
        ].forEach(([dropId, btnId, chevId]) => {
            const drop = document.getElementById(dropId);
            const btn = document.getElementById(btnId);
            const chev = document.getElementById(chevId);
            if (drop && !drop.classList.contains('hidden')) {
                if (!drop.contains(e.target) && (!btn || !btn.contains(e.target))) {
                    drop.classList.add('hidden');
                    if (chev) chev.classList.remove('rotate-180');
                }
            }
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            ['headerToolDropdown', 'mobileHeaderToolDropdown'].forEach(id => {
                const d = document.getElementById(id);
                if (d) d.classList.add('hidden');
            });
            ['headerToolMenuChevron', 'mobileHeaderToolMenuChevron'].forEach(id => {
                const c = document.getElementById(id);
                if (c) c.classList.remove('rotate-180');
            });
        }
    });

    function isEmbedMode() {
        try {
            return new URLSearchParams(window.location.search).get('embed') === '1';
            // 1c. Private Build Version Badge (visible ONLY on localhost BETA or when omni_notrack=1)
            (function mountPrivateVersionBadge() {
                if (document.getElementById('omniPrivateVerBadge')) return;
                const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
                let isNoTrack = false;
                try { isNoTrack = localStorage.getItem('omni_notrack') === '1'; } catch (e) {}
                if (!isLocal && !isNoTrack) return;

                const badge = document.createElement('div');
                badge.id = 'omniPrivateVerBadge';
                badge.className = 'no-print';
                const ver = 'v142';
                const envLabel = isLocal ? 'BETA' : 'WEB';
                const bg = isLocal ? '#dc2626' : '#2563eb';
                badge.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:90;padding:3px 8px;font-family:JetBrains Mono,monospace;font-size:10px;font-weight:800;letter-spacing:0.04em;color:#ffffff;background:' + bg + ';opacity:0.9;pointer-events:none;border-radius:0px;box-shadow:0 2px 6px rgba(0,0,0,0.2);';
                badge.textContent = ver + ' \u00B7 ' + envLabel;
                document.body.appendChild(badge);
            })();

        } catch (e) {
            return false;
        }
    }

    const SKIP_SHARE_IDS = new Set(['langSelect', 'langSelectMobile', 'searchInput', 'omniEmbedCodeTextarea']);

    function serializeToolState() {
        const state = {};
        document.querySelectorAll('main input[id], main select[id]').forEach(el => {
            if (!el.id || SKIP_SHARE_IDS.has(el.id) || el.type === 'file' || el.type === 'password') return;
            if (el.type === 'checkbox' || el.type === 'radio') {
                if (el.checked) state[el.id] = '1';
            } else if (el.value !== '') {
                state[el.id] = String(el.value).slice(0, 60);
            }
        });
        return state;
    }

    function copyTextToClipboard(text) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            return navigator.clipboard.writeText(text).catch(() => {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); } catch (e) {}
                ta.remove();
            });
        }
        return new Promise(resolve => {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (e) {}
            ta.remove();
            resolve();
        });
    }

    window.omniCopyCalculationLink = function (btnEl) {
        const { isEn } = detectContext();
        const state = serializeToolState();
        const u = new URL(window.location.href);
        u.searchParams.delete('embed');
        if (Object.keys(state).length > 0) {
            u.searchParams.set('omni', JSON.stringify(state));
        }
        const finalUrl = u.toString();
        if (!isEmbedMode()) {
            try { window.history.replaceState(null, '', finalUrl); } catch (e) {}
        }
        copyTextToClipboard(finalUrl).then(() => {
            if (!btnEl) return;
            const span = btnEl.querySelector('.omni-btn-label');
            if (!span) return;
            const orig = span.getAttribute('data-orig') || span.textContent;
            span.setAttribute('data-orig', orig);
            span.textContent = isEn ? 'Calculation link copied!' : 'Link calcolo copiato!';
            setTimeout(() => { span.textContent = orig; }, 2200);
        });
    };

    window.omniOpenEmbedModal = function () {
        const modal = document.getElementById('omniEmbedModal');
        if (modal) modal.classList.add('is-open');
    };

    window.omniCloseEmbedModal = function () {
        const modal = document.getElementById('omniEmbedModal');
        if (modal) modal.classList.remove('is-open');
    };

    window.omniCopyEmbedCode = function (btnEl) {
        const { isEn } = detectContext();
        const ta = document.getElementById('omniEmbedCodeTextarea');
        if (!ta) return;
        copyTextToClipboard(ta.value).then(() => {
            if (!btnEl) return;
            const orig = btnEl.getAttribute('data-orig') || btnEl.textContent;
            btnEl.setAttribute('data-orig', orig);
            btnEl.textContent = isEn ? 'HTML Copied!' : 'Codice HTML copiato!';
            setTimeout(() => { btnEl.textContent = orig; }, 2200);
        });
    };

    function mountGrowthStripAndPrintStamp(isEn, currentTool) {
        if (!currentTool) return;
        const mainEl = document.querySelector('main');
        if (!mainEl) return;

        const canonicalPath = isEn ? currentTool.enUrl : currentTool.itUrl;
        const canonicalUrl = 'https://www.omnitoolslab.com' + canonicalPath;
        const toolName = isEn ? currentTool.enName : currentTool.itName;
        const embed = isEmbedMode();

        if (embed) {
            document.documentElement.classList.add('omni-embed-mode');
            if (!document.getElementById('omniEmbedCreditBar')) {
                const credit = document.createElement('div');
                credit.id = 'omniEmbedCreditBar';
                credit.className = 'no-print';
                credit.innerHTML = isEn
                    ? `<span>Free calculator powered by <a href="${canonicalUrl}" target="_blank" rel="noopener">OmniTools Lab</a></span><a href="${canonicalUrl}" target="_blank" rel="noopener">Open full version &rarr;</a>`
                    : `<span>Calcolatore gratuito offerto da <a href="${canonicalUrl}" target="_blank" rel="noopener">OmniTools Lab</a></span><a href="${canonicalUrl}" target="_blank" rel="noopener">Apri versione completa &rarr;</a>`;
                mainEl.appendChild(credit);
            }
        } else {
            if (!document.getElementById('omniToolGrowthStrip')) {
                const strip = document.createElement('section');
                strip.id = 'omniToolGrowthStrip';
                strip.className = 'no-print';
                strip.setAttribute('aria-label', isEn ? 'Share or embed calculator' : 'Condividi o incorpora calcolatore');
                strip.innerHTML = `<div>
                    <div class="omni-growth-title">${isEn ? 'Share this calculation or embed it on your website' : 'Condividi questo calcolo o incorpora il widget sul tuo sito'}</div>
                    <div class="omni-growth-sub">${isEn ? '100% free &bull; Preserves your current inputs via URL &bull; Responsive iframe ready' : '100% gratuito &bull; Salva i dati inseriti nel link &bull; Codice iframe responsive pronto'}</div>
                </div>
                <div class="omni-growth-actions">
                    <button type="button" id="omniCopyCalcLinkBtn" onclick="window.omniCopyCalculationLink(this)" class="omni-growth-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                        <span class="omni-btn-label">${isEn ? 'Copy Calculation Link' : 'Condividi Link Calcolo'}</span>
                    </button>
                    <button type="button" id="omniOpenEmbedBtn" onclick="window.omniOpenEmbedModal()" class="omni-growth-btn omni-growth-btn-primary">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                        <span>${isEn ? 'Embed Widget' : 'Incorpora'}</span>
                    </button>
                </div>`;

                const faqEl = mainEl.querySelector('#faqSection');
                const partnerEl = mainEl.querySelector('#omniPartnerSlot');
                const shareEl = mainEl.querySelector('#shareBanner');
                const insertTarget = faqEl || partnerEl || shareEl;
                if (insertTarget && insertTarget.parentNode === mainEl) {
                    mainEl.insertBefore(strip, insertTarget);
                } else {
                    mainEl.appendChild(strip);
                }
            }

            if (!document.getElementById('omniEmbedModal')) {
                const embedSnippet = `<iframe src="${canonicalUrl}?embed=1" title="${toolName} — OmniTools Lab" width="100%" height="760" style="border:1px solid #e2e8f0;background:#fff;" loading="lazy"></iframe>\n<p style="font-size:12px;margin-top:6px;">${isEn ? 'Free calculator by' : 'Calcolatore gratuito di'} <a href="${canonicalUrl}" target="_blank" rel="noopener">OmniTools Lab</a></p>`;
                const modal = document.createElement('div');
                modal.id = 'omniEmbedModal';
                modal.className = 'no-print';
                modal.setAttribute('role', 'dialog');
                modal.setAttribute('aria-modal', 'true');
                modal.onclick = function (e) { if (e.target === modal) window.omniCloseEmbedModal(); };
                modal.innerHTML = `<div class="omni-embed-dialog">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
                        <h3 style="font-size:16px;font-weight:800;margin:0;">${isEn ? `Embed ${toolName} on Your Site` : `Incorpora ${toolName} sul tuo sito`}</h3>
                        <button type="button" onclick="window.omniCloseEmbedModal()" aria-label="Close" style="background:transparent;border:1px solid #cbd5e1;width:30px;height:30px;cursor:pointer;font-size:16px;line-height:1;color:inherit;">&times;</button>
                    </div>
                    <p style="font-size:12px;opacity:0.8;margin:0 0 12px 0;">${isEn ? 'Paste this HTML snippet into WordPress, Webflow, Notion, or any webpage. Free to use with attribution link included.' : 'Incolla questo codice HTML su WordPress, Webflow, blog o siti aziendali. Gratuito mantenendo il link di attribuzione.'}</p>
                    <textarea id="omniEmbedCodeTextarea" class="omni-embed-textarea" readonly></textarea>
                    <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:12px;">
                        <button type="button" onclick="window.omniCloseEmbedModal()" class="omni-growth-btn">${isEn ? 'Close' : 'Chiudi'}</button>
                        <button type="button" id="omniCopyEmbedBtn" onclick="window.omniCopyEmbedCode(this)" class="omni-growth-btn omni-growth-btn-primary">${isEn ? 'Copy HTML Snippet' : 'Copia Codice HTML'}</button>
                    </div>
                </div>`;
                document.body.appendChild(modal);
                const ta = document.getElementById('omniEmbedCodeTextarea');
                if (ta) ta.value = embedSnippet;
            }
        }

        if (!mainEl.querySelector('.omni-print-stamp')) {
            const stamp = document.createElement('div');
            stamp.className = 'omni-print-stamp';
            const today = new Date().toLocaleDateString(isEn ? 'en-US' : 'it-IT');
            stamp.innerHTML = `<span><strong>OmniTools Lab</strong> &middot; ${canonicalUrl}</span><span>${today} &middot; ${isEn ? 'Indicative estimate — verify with a qualified professional' : 'Stima orientativa — verifica tecnica obbligatoria'}</span>`;
            mainEl.appendChild(stamp);
        }
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') window.omniCloseEmbedModal();
    });

    function initUniversalUrlShare(currentTool) {
        if (!currentTool) return;
        try {
            const params = new URLSearchParams(window.location.search);
            const raw = params.get('omni');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    Object.keys(parsed).forEach(id => {
                        if (SKIP_SHARE_IDS.has(id)) return;
                        const el = document.getElementById(id);
                        if (!el) return;
                        if (el.type === 'checkbox' || el.type === 'radio') {
                            el.checked = parsed[id] === '1';
                        } else {
                            el.value = parsed[id];
                        }
                        el.dispatchEvent(new Event('input', { bubbles: true }));
                        el.dispatchEvent(new Event('change', { bubbles: true }));
                    });
                }
            }
            // 1c. Private Build Version Badge (visible ONLY on localhost BETA or when omni_notrack=1)
            (function mountPrivateVersionBadge() {
                if (document.getElementById('omniPrivateVerBadge')) return;
                const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
                let isNoTrack = false;
                try { isNoTrack = localStorage.getItem('omni_notrack') === '1'; } catch (e) {}
                if (!isLocal && !isNoTrack) return;

                const badge = document.createElement('div');
                badge.id = 'omniPrivateVerBadge';
                badge.className = 'no-print';
                const ver = 'v142';
                const envLabel = isLocal ? 'BETA' : 'WEB';
                const bg = isLocal ? '#dc2626' : '#2563eb';
                badge.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:90;padding:3px 8px;font-family:JetBrains Mono,monospace;font-size:10px;font-weight:800;letter-spacing:0.04em;color:#ffffff;background:' + bg + ';opacity:0.9;pointer-events:none;border-radius:0px;box-shadow:0 2px 6px rgba(0,0,0,0.2);';
                badge.textContent = ver + ' \u00B7 ' + envLabel;
                document.body.appendChild(badge);
            })();

        } catch (e) {}

        if (typeof window.copyShareLink === 'function') return;
        const origCopy = window.copyCurrentUrl;
        if (typeof origCopy === 'function' && !origCopy._omniWrapped) {
            const wrapped = function () {
                try {
                    const state = serializeToolState();
                    if (Object.keys(state).length > 0) {
                        const u = new URL(window.location.href);
                        u.searchParams.set('omni', JSON.stringify(state));
                        window.history.replaceState(null, '', u.toString());
                    }
                    // 1c. Private Build Version Badge (visible ONLY on localhost BETA or when omni_notrack=1)
            (function mountPrivateVersionBadge() {
                if (document.getElementById('omniPrivateVerBadge')) return;
                const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
                let isNoTrack = false;
                try { isNoTrack = localStorage.getItem('omni_notrack') === '1'; } catch (e) {}
                if (!isLocal && !isNoTrack) return;

                const badge = document.createElement('div');
                badge.id = 'omniPrivateVerBadge';
                badge.className = 'no-print';
                const ver = 'v142';
                const envLabel = isLocal ? 'BETA' : 'WEB';
                const bg = isLocal ? '#dc2626' : '#2563eb';
                badge.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:90;padding:3px 8px;font-family:JetBrains Mono,monospace;font-size:10px;font-weight:800;letter-spacing:0.04em;color:#ffffff;background:' + bg + ';opacity:0.9;pointer-events:none;border-radius:0px;box-shadow:0 2px 6px rgba(0,0,0,0.2);';
                badge.textContent = ver + ' \u00B7 ' + envLabel;
                document.body.appendChild(badge);
            })();

        } catch (e) {}
                return origCopy.apply(this, arguments);
            };
            wrapped._omniWrapped = true;
            window.copyCurrentUrl = wrapped;
        }
    }

    function syncSponsorAndRecommended(isEn, currentTool) {
        if (!currentTool) return;
        const CAT_HEX = { building: '#D97706', finance: '#059669', graph: '#0369A1', food: '#C2410C' };
        const CAT_LABEL_IT = { building: 'EDILIZIA', finance: 'FINANZA', graph: 'GRAFICA', food: 'FOODTECH' };
        const CAT_LABEL_EN = { building: 'BUILDING', finance: 'FINANCE', graph: 'PRINT', food: 'FOODTECH' };
        const CAT_SVG = {
            building: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/>',
            finance: '<path d="M4 20v-5"/><path d="M9 20v-9"/><path d="M14 20v-7"/><path d="M19 20V8"/><path d="M3 10l6-4 5 3 6-5"/><polyline points="16 4 20 4 20 8"/>',
            graph: '<circle cx="12" cy="8.5" r="4.5"/><circle cx="8.5" cy="14.5" r="4.5"/><circle cx="15.5" cy="14.5" r="4.5"/>',
            food: '<path d="M3 17h18"/><path d="M5 17a7 7 0 0 1 14 0"/><circle cx="12" cy="8" r="1.5"/><path d="M2 20h20"/>'
        };
        const SPONSOR_COPY = {
            building: {
                itBadge: 'SLOT SPONSOR TECNICO • OMNIBUILDING',
                enBadge: 'TECHNICAL SPONSOR SLOT • OMNIBUILDING',
                itTitle: 'Produci sistemi per edilizia, impianti elettrici, tubazioni o attrezzature da cantiere?',
                enTitle: 'Do you supply construction materials, electrical systems, plumbing, or job-site tools?',
                itDesc: 'Posiziona il tuo brand e le tue schede tecniche davanti a Geometri, Architetti, Ingegneri e Imprese Edili mentre eseguono i calcoli.',
                enDesc: 'Place your brand directly in front of contractors, engineers, and builders while they run job-site calculations.'
            },
            finance: {
                itBadge: 'SLOT SPONSOR TECNICO • OMNIFINANCE',
                enBadge: 'TECHNICAL SPONSOR SLOT • OMNIFINANCE',
                itTitle: 'Offri mutui, conti investimento, broker ETF o consulenza immobiliare e finanziaria?',
                enTitle: 'Do you offer mortgages, brokerage accounts, real estate financing, or financial software?',
                itDesc: 'Mostra la tua offerta in modo trasparente a utenti ad alto intento mentre simulano mutui, PAC, ROI immobiliare e piani FIRE.',
                enDesc: 'Reach high-intent users actively modeling mortgages, real estate ROI, compounding, and FIRE targets.'
            },
            graph: {
                itBadge: 'SLOT SPONSOR TECNICO • OMNIGRAPH',
                enBadge: 'TECHNICAL SPONSOR SLOT • OMNIGRAPH',
                itTitle: 'Sei una Cartiera, Tipografia Online, Service di Stampa o Fornitore Packaging?',
                enTitle: 'Are you a Print Shop, Paper Mill, Packaging Supplier, or Prepress Software Brand?',
                itDesc: 'Mostra le tue carte, profili colore e servizi di stampa a Grafici, Case Editrici, Tipografie e autori KDP mentre preparano gli esecutivi.',
                enDesc: 'Showcase your print services, paper stocks, and prepress tools to designers, print shops, and KDP publishers.'
            },
            food: {
                itBadge: 'SLOT SPONSOR TECNICO • OMNIFOOD',
                enBadge: 'TECHNICAL SPONSOR SLOT • OMNIFOOD',
                itTitle: 'Produci etichette, packaging alimentare, bilance, forni o consulenza HACCP/Export?',
                enTitle: 'Do you supply food packaging, label printers, commercial bakery gear, or FDA compliance?',
                itDesc: 'Posiziona il tuo brand davanti a Pasticcerie, Panifici, Ristoratori e Responsabili Qualità alimentare mentre preparano lotti e schede export.',
                enDesc: 'Connect with bakeries, restaurants, food labs, and QA managers calculating shelf life, food cost, and FDA labels.'
            }
        };

        // 1. Unified Sponsor Banner (100% branch-aligned Light & Dark)
        const sp = document.getElementById('omniSponsorBanner');
        if (sp) {
            const copy = SPONSOR_COPY[currentTool.cat] || SPONSOR_COPY.building;
            const svgPath = CAT_SVG[currentTool.cat] || CAT_SVG.building;
            const partnerUrl = isEn ? '/en/partnership' : '/partnership';
            sp.className = 'no-print omni-unified-sponsor';
            sp.removeAttribute('style');
            sp.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
                <div style="display:flex;align-items:flex-start;gap:14px;flex:1 1 320px;min-width:0;">
                    <div class="omni-sponsor-icon-box" style="flex-shrink:0;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${svgPath}</svg>
                    </div>
                    <div style="min-width:0;">
                        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px;">
                            <span id="sponsorBannerBadge" class="omni-branch-pill">${isEn ? copy.enBadge : copy.itBadge}</span>
                            <span id="sponsorBannerAvail" style="font-size:11px;font-weight:600;color:#64748b;" class="dark:text-slate-400">&bull; ${isEn ? 'Exclusive Slot Available' : 'Postazione Esclusiva Disponibile'}</span>
                        </div>
                        <div id="sponsorBannerTitle" style="font-size:14px;font-weight:800;line-height:1.35;margin-bottom:4px;" class="text-slate-900 dark:text-slate-100">${isEn ? copy.enTitle : copy.itTitle}</div>
                        <p id="sponsorBannerDesc" style="font-size:12px;line-height:1.5;margin:0;" class="text-slate-600 dark:text-slate-400">${isEn ? copy.enDesc : copy.itDesc}</p>
                    </div>
                </div>
                <a id="sponsorBannerCta" href="${partnerUrl}" class="omni-sponsor-cta">
                    <span>${isEn ? 'Become a Partner' : 'Candida la tua Azienda'} &rarr;</span>
                </a>
            </div>`;

            // 1b. Affiliate Stack (Amazon Associates IT/USA + Awin Zenind on EN Finance business tools)
            // Always mounted identically ABOVE #faqSection on BOTH IT & EN pages
            const findFaqAnchor = () => {
                const byId = document.getElementById('faqSection');
                if (byId) return byId;
                const byTitle = document.getElementById('faqTitle');
                if (byTitle) return byTitle.closest('section') || byTitle.closest('div');
                const secs = document.querySelectorAll('main section');
                for (let i = 0; i < secs.length; i++) {
                    const txt = (secs[i].textContent || '').slice(0, 120);
                    if (/domande frequenti|frequently asked/i.test(txt)) return secs[i];
                }
                return null;
            };
            let affBar = document.getElementById('omniAffiliateBar');
            if (!affBar) {
                affBar = document.createElement('div');
                affBar.id = 'omniAffiliateBar';
                affBar.className = 'no-print';
                const faqAnchor = findFaqAnchor();
                if (faqAnchor && faqAnchor.parentNode) {
                    faqAnchor.parentNode.insertBefore(affBar, faqAnchor);
                } else {
                    sp.parentNode.insertBefore(affBar, sp);
                }
            }
            // 1a. Cross-Tool Workflow Handoff Bar (#omniWorkflowHandoff)
            const HANDOFF_MAP = {
                mutuo: [
                    { id: 'estinzione', it: 'Simula estinzione anticipata', en: 'Simulate early payoff' },
                    { id: 'roi-immobiliare', it: 'Valuta ROI immobiliare', en: 'Analyze rental ROI' }
                ],
                estinzione: [{ id: 'mutuo', it: 'Ricalcola rata mutuo', en: 'Recalculate mortgage payment' }],
                pac: [{ id: 'obiettivo', it: 'Calcola obiettivo risparmio', en: 'Plan savings target' }],
                'food-cost': [{ id: 'margine', it: 'Verifica margine & markup', en: 'Check margin & markup' }],
                impasti: [{ id: 'idratazione', it: 'Bilancia idratazione reale', en: 'Balance real hydration' }],
                scale: [
                    { id: 'rampe', it: 'Verifica rampe DM 236/89', en: 'Check ADA ramp slope' },
                    { id: 'calcestruzzo', it: 'Calcola volume calcestruzzo', en: 'Calculate concrete volume' }
                ],
                rampe: [{ id: 'scale', it: 'Progetta scale collegate', en: 'Design stair geometry' }],
                piastrelle: [{ id: 'calcestruzzo', it: 'Calcola massetto / calcestruzzo', en: 'Calculate slab concrete' }],
                dorso: [
                    { id: 'dpi', it: 'Verifica DPI copertina', en: 'Verify cover DPI' },
                    { id: 'barcode', it: 'Genera barcode ISBN / EAN', en: 'Generate ISBN / EAN barcode' }
                ]
            };
            const handoffs = HANDOFF_MAP[currentTool.id] || [];
            if (handoffs.length > 0 && !document.getElementById('omniWorkflowHandoff')) {
                const hw = document.createElement('div');
                hw.id = 'omniWorkflowHandoff';
                hw.className = 'no-print bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700';
                hw.style.cssText = 'margin:14px 0 0 0;padding:10px 14px;border-radius:0px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;';
                const linksHTML = handoffs.map(h => {
                    const t = TOOLS_BY_ID[h.id];
                    if (!t) return '';
                    const href = isEn ? t.enUrl : t.itUrl;
                    const label = isEn ? h.en : h.it;
                    return `<a href="${href}" onclick="try{if(window.gtag)gtag('event','cross_tool_click',{from_slug:'${currentTool.id}',to_slug:'${h.id}'});}catch(e){}" class="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-300 px-3 py-1.5 transition" style="border-radius:0px;text-decoration:none;">${label} &rarr;</a>`;
                }).join('');
                hw.innerHTML = `<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">${isEn ? 'Next step in your workflow' : 'Continua il flusso di lavoro'}</span><div style="display:flex;flex-wrap:wrap;gap:8px;">${linksHTML}</div>`;
                affBar.parentNode.insertBefore(hw, affBar);
            }

            // 1a-bis. Unified Save Calculation Bar (#omniActionSaveBar) — ALWAYS full <main> width, ALWAYS same position above Workflow Handoff / FAQ on all 26 IT & EN tools
            (function initActionSaveBar() {
                if (document.getElementById('omniActionSaveBar')) return;
                const targetParent = affBar.parentNode;
                const targetBefore = document.getElementById('omniWorkflowHandoff') || affBar;
                if (!targetParent) return;

                const saveKey = 'omni_saved_' + currentTool.id;
                const wrap = document.createElement('div');
                wrap.id = 'omniActionSaveBar';
                wrap.className = 'no-print w-full';
                wrap.style.cssText = 'margin:14px 0 0 0;';
                targetParent.insertBefore(wrap, targetBefore);

                let isOpen = false;
                const readList = () => {
                    try { return JSON.parse(localStorage.getItem(saveKey) || '[]'); } catch (e) { return []; }
                };
                const captureInputs = () => {
                    const data = {};
                    document.querySelectorAll('main input, main select').forEach(el => {
                        if (!el.id || el.id === 'omniActionSaveInput' || el.type === 'hidden' || el.type === 'password' || el.type === 'file') return;
                        data[el.id] = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value;
                    });
                    return data;
                };
                const applyInputs = (data) => {
                    Object.keys(data).forEach(id => {
                        const el = document.getElementById(id);
                        if (!el) return;
                        if (el.type === 'checkbox' || el.type === 'radio') el.checked = !!data[id];
                        else el.value = data[id];
                        el.dispatchEvent(new Event('input', { bubbles: true }));
                        el.dispatchEvent(new Event('change', { bubbles: true }));
                    });
                };
                const render = () => {
                    const list = readList();
                    const rows = list.length ? list.map((item, idx) =>
                        `<div class="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70" style="border-radius:0px;">
                            <button type="button" data-omni-load="${idx}" class="flex-1 text-left px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-blue-50 dark:hover:bg-slate-700 truncate cursor-pointer" style="border:none;background:transparent;">${item.name.replace(/</g, '&lt;')}</button>
                            <button type="button" data-omni-del="${idx}" title="${isEn ? 'Delete' : 'Elimina'}" class="px-3 py-2 text-xs text-slate-400 hover:text-rose-600 cursor-pointer shrink-0" style="border:none;border-left:1px solid rgba(148,163,184,0.3);background:transparent;">&times;</button>
                        </div>`
                    ).join('') : `<div class="border-t border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-400">${isEn ? 'No saved calculations yet.' : 'Nessun calcolo salvato.'}</div>`;

                    wrap.innerHTML = `<div class="w-full border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-900" style="border-radius:0px;">
                        <div class="flex items-center w-full" style="min-height:36px;">
                            <input type="text" id="omniActionSaveInput" maxlength="32" placeholder="${isEn ? 'Name this calculation...' : 'Nome del calcolo...'}" class="flex-1 min-w-0 px-3 py-2 text-xs bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400" style="border:none;outline:none;border-radius:0px;">
                            <button type="button" id="omniActionSaveBtn" class="h-[36px] px-3 sm:px-4 text-[11px] sm:text-[12px] font-bold bg-slate-900 dark:bg-blue-600 text-white hover:opacity-90 cursor-pointer shrink-0 whitespace-nowrap" style="border:none;border-left:1px solid #CBD5E1;border-radius:0px;">${isEn ? 'Save' : 'Salva'}</button>
                            <button type="button" id="omniActionSavedToggle" class="h-[36px] px-2.5 sm:px-3 text-[11px] sm:text-[12px] font-semibold bg-slate-50 dark:bg-slate-800 text-[#0F172A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 inline-flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap" style="border:none;border-left:1px solid #CBD5E1;border-radius:0px;">
                                <span>${isEn ? 'Saved' : 'Salvati'} (${list.length})</span>
                                <svg class="w-3 h-3 text-slate-500 dark:text-slate-400 shrink-0" style="transform:rotate(${isOpen ? 180 : 0}deg);transition:transform 0.15s;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                            </button>
                        </div>
                        ${isOpen ? `<div>${rows}</div>` : ''}
                    </div>`;

                    const inp = document.getElementById('omniActionSaveInput');
                    const saveBtn = document.getElementById('omniActionSaveBtn');
                    const toggleBtn = document.getElementById('omniActionSavedToggle');
                    const doSave = () => {
                        const raw = inp ? inp.value.trim() : '';
                        if (!raw) { if (inp) inp.focus(); return; }
                        const next = readList();
                        next.unshift({ name: raw.slice(0, 32), data: captureInputs(), ts: Date.now() });
                        try { localStorage.setItem(saveKey, JSON.stringify(next.slice(0, 5))); } catch (e) {}
                        isOpen = true;
                        render();
                    };
                    if (saveBtn) saveBtn.addEventListener('click', doSave);
                    if (inp) inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') doSave(); });
                    if (toggleBtn) toggleBtn.addEventListener('click', () => { isOpen = !isOpen; render(); });
                    wrap.querySelectorAll('[data-omni-load]').forEach(b => {
                        b.addEventListener('click', () => {
                            const item = readList()[parseInt(b.getAttribute('data-omni-load'), 10)];
                            if (item && item.data) applyInputs(item.data);
                            isOpen = false;
                            render();
                        });
                    });
                    wrap.querySelectorAll('[data-omni-del]').forEach(b => {
                        b.addEventListener('click', () => {
                            const next = readList();
                            next.splice(parseInt(b.getAttribute('data-omni-del'), 10), 1);
                            try { localStorage.setItem(saveKey, JSON.stringify(next)); } catch (e) {}
                            render();
                        });
                    });
                };
                render();
            })();


            const AFF_MAP = {
                building: {
                    itTitle: 'Ti servono livelle laser, distanziometri o strumenti da cantiere?',
                    enTitle: 'Need laser levels, digital tape measures, or jobsite tools?',
                    itSub: 'Confronta i modelli più usati dai professionisti su Amazon.it',
                    enSub: 'Compare top-rated contractor & DIY gear on Amazon.com',
                    itUrl: 'https://www.amazon.it/s?k=livella+laser+distanziometro+cantiere&tag=omnitoolslab-21',
                    enUrl: 'https://www.amazon.com/s?k=laser+level+tape+measure+construction&tag=omnitoolslab-20'
                },
                graph: {
                    itTitle: 'Stai preparando una stampa o un libro? Vedi taglierine e campionari colore',
                    enTitle: 'Preparing a print run or KDP book? Check trimmers & color guides',
                    itSub: 'Attrezzatura e carte professionali selezionate su Amazon.it',
                    enSub: 'Prepress tools, paper cutters & Pantone guides on Amazon.com',
                    itUrl: 'https://www.amazon.it/s?k=campionario+pantone+taglierina+carta+stampa&tag=omnitoolslab-21',
                    enUrl: 'https://www.amazon.com/s?k=pantone+color+guide+paper+trimmer+print&tag=omnitoolslab-20'
                },
                finance: {
                    itTitle: 'Vuoi approfondire investimenti, ETF, mutui e finanza immobiliare?',
                    enTitle: 'Want to go deeper on investing, mortgages & real estate ROI?',
                    itSub: 'I manuali più letti su finanza personale e immobiliare su Amazon.it',
                    enSub: 'Top-rated personal finance & real estate books on Amazon.com',
                    itUrl: 'https://www.amazon.it/s?k=libri+investimenti+etf+finanza+personale&tag=omnitoolslab-21',
                    enUrl: 'https://www.amazon.com/s?k=real+estate+investing+personal+finance+books&tag=omnitoolslab-20'
                },
                food: {
                    itTitle: 'Ti servono bilance di precisione, termometri HACCP o etichettatrici?',
                    enTitle: 'Need precision lab scales, HACCP thermometers, or label printers?',
                    itSub: 'Strumentazione per pasticcerie, panifici e laboratori su Amazon.it',
                    enSub: 'Commercial bakery & food-lab essentials on Amazon.com',
                    itUrl: 'https://www.amazon.it/s?k=bilancia+precisione+cucina+termometro+alimentare&tag=omnitoolslab-21',
                    enUrl: 'https://www.amazon.com/s?k=digital+kitchen+scale+food+thermometer&tag=omnitoolslab-20'
                }
            };
            const aff = AFF_MAP[currentTool.cat] || AFF_MAP.building;
            const affUrl = isEn ? aff.enUrl : aff.itUrl;
            const affTitle = isEn ? aff.enTitle : aff.itTitle;
            const affSub = isEn ? aff.enSub : aff.itSub;
            const affBadge = isEn ? 'GEAR &amp; TOOLS • AMAZON.COM' : 'ATTREZZATURA • AMAZON.IT';
            const affCta = isEn ? 'Shop on Amazon.com' : 'Vedi su Amazon.it';
            const affDisc = isEn
                ? 'As an Amazon Associate, OmniTools Lab earns from qualifying purchases.'
                : 'In qualità di Affiliato Amazon, OmniTools Lab riceve un guadagno dagli acquisti idonei.';
            const affNetwork = isEn ? 'amazon_us' : 'amazon_it';
            const ctaAlign = document.getElementById('sponsorBannerCta');
            if (ctaAlign) {
                ctaAlign.style.minWidth = '186px';
                ctaAlign.style.justifyContent = 'center';
            }
            const isZenindBusinessTool = isEn && ['roi-immobiliare', 'margine', 'food-cost'].includes(currentTool.id);
            const zenindCardHTML = isZenindBusinessTool ? `<div class="bg-emerald-50/50 dark:bg-slate-800/70" style="padding:16px 20px;border-radius:0px;border:1px solid rgba(16,185,129,0.45);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px;">
                <div style="display:flex;align-items:flex-start;gap:14px;flex:1 1 320px;min-width:0;">
                    <div class="text-emerald-600 dark:text-emerald-300" style="flex-shrink:0;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.14);">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9h1"/><path d="M9 13h1"/><path d="M9 17h1"/></svg>
                    </div>
                    <div style="min-width:0;">
                        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:5px;">
                            <span class="text-emerald-800 dark:text-emerald-200" style="display:inline-block;padding:2px 8px;font-size:10px;font-weight:800;letter-spacing:0.04em;border:1px solid rgba(16,185,129,0.5);background:rgba(16,185,129,0.18);">BUSINESS PARTNER &bull; ZENIND</span>
                            <span class="text-slate-600 dark:text-slate-300" style="font-size:12.5px;">Zenind U.S. Company Formation &mdash; Awin Partner</span>
                        </div>
                        <div style="font-size:15px;font-weight:800;line-height:1.35;margin-bottom:4px;" class="text-slate-900 dark:text-slate-100">Forming a U.S. LLC or scaling a business? Start online in minutes</div>
                        <div style="font-size:12px;line-height:1.4;" class="text-slate-600 dark:text-slate-300">Affiliate partner link: OmniTools Lab may earn a commission at no extra cost to you.</div>
                    </div>
                </div>
                <a href="https://tidd.ly/4BQQh4x" target="_blank" rel="sponsored noopener noreferrer" onclick="try{if(window.gtag)gtag('event','affiliate_click',{network:'awin_zenind',branch:'${currentTool.cat}',tool:'${currentTool.id}'});}catch(e){}" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;width:210px;min-width:210px;padding:11px 16px;border-radius:0px;font-size:12.5px;font-weight:800;text-decoration:none;background:#059669;color:#ffffff;white-space:nowrap;">Start Your U.S. LLC &rarr;</a>
            </div>` : '';
            const isRetouchGraphTool = ['dpi', 'tinta'].includes(currentTool.id);
            const r4mBadge = isEn ? 'PHOTO &amp; PRINT AI &bull; RETOUCH4ME' : 'AI FOTO &amp; STAMPA &bull; RETOUCH4ME';
            const r4mSub = isEn ? 'Retouch4me AI Plugins &mdash; 20 Free Retouches, No Card' : 'Plugin AI Retouch4me &mdash; 20 ritocchi gratis, senza carta';
            const r4mTitle = isEn ? 'Preparing photos for print? Retouch portraits in 1 click (Photoshop / Standalone)' : 'Prepari foto per la stampa? Ritocco AI professionale in 1 click (Photoshop / Standalone)';
            const r4mDisc = isEn ? 'Affiliate partner link: OmniTools Lab may earn a commission at no extra cost to you.' : 'Link affiliato partner: OmniTools Lab può ricevere una commissione senza costi extra per te.';
            const r4mCta = isEn ? 'Try 20 Free Retouches &rarr;' : 'Prova 20 Ritocchi Gratis &rarr;';
            const retouchCardHTML = isRetouchGraphTool ? `<div class="bg-sky-50/50 dark:bg-slate-800/70" style="padding:16px 20px;border-radius:0px;border:1px solid rgba(3,105,161,0.45);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px;">
                <div style="display:flex;align-items:flex-start;gap:14px;flex:1 1 320px;min-width:0;">
                    <div class="text-sky-700 dark:text-sky-300" style="flex-shrink:0;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(3,105,161,0.45);background:rgba(3,105,161,0.14);">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                    </div>
                    <div style="min-width:0;">
                        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:5px;">
                            <span class="text-sky-800 dark:text-sky-200" style="display:inline-block;padding:2px 8px;font-size:10px;font-weight:800;letter-spacing:0.04em;border:1px solid rgba(3,105,161,0.5);background:rgba(3,105,161,0.18);">${r4mBadge}</span>
                            <span class="text-slate-600 dark:text-slate-300" style="font-size:12.5px;">${r4mSub}</span>
                        </div>
                        <div style="font-size:15px;font-weight:800;line-height:1.35;margin-bottom:4px;" class="text-slate-900 dark:text-slate-100">${r4mTitle}</div>
                        <div style="font-size:12px;line-height:1.4;" class="text-slate-600 dark:text-slate-300">${r4mDisc}</div>
                    </div>
                </div>
                <a href="https://tidd.ly/4AGFRmS" target="_blank" rel="sponsored noopener noreferrer" onclick="try{if(window.gtag)gtag('event','affiliate_click',{network:'awin_retouch4me',branch:'${currentTool.cat}',tool:'${currentTool.id}'});}catch(e){}" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;width:210px;min-width:210px;padding:11px 16px;border-radius:0px;font-size:12.5px;font-weight:800;text-decoration:none;background:#0369a1;color:#ffffff;white-space:nowrap;">${r4mCta}</a>
            </div>` : '';
            const isEinstarBuildingTool = isEn && ['taglio', 'tubi', 'scale', 'rampe'].includes(currentTool.id);
            const einstarCardHTML = isEinstarBuildingTool ? `<div class="bg-slate-50/70 dark:bg-slate-800/70" style="padding:16px 20px;border-radius:0px;border:1px solid rgba(217,119,6,0.45);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px;">
                <div style="display:flex;align-items:flex-start;gap:14px;flex:1 1 320px;min-width:0;">
                    <div class="text-amber-700 dark:text-amber-300" style="flex-shrink:0;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(217,119,6,0.45);background:rgba(217,119,6,0.14);">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                    </div>
                    <div style="min-width:0;">
                        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:5px;">
                            <span class="text-amber-800 dark:text-amber-200" style="display:inline-block;padding:2px 8px;font-size:10px;font-weight:800;letter-spacing:0.04em;border:1px solid rgba(217,119,6,0.5);background:rgba(217,119,6,0.18);">3D SCANNING &bull; EINSTAR</span>
                            <span class="text-slate-600 dark:text-slate-300" style="font-size:12.5px;">EINSTAR 3D Scanners &mdash; Save $50 with code <strong class="text-slate-900 dark:text-white">EINSTARSAS</strong></span>
                        </div>
                        <div style="font-size:15px;font-weight:800;line-height:1.35;margin-bottom:4px;" class="text-slate-900 dark:text-slate-100">Fast CAD measurements? Get $50 off EINSTAR 3D scanners (Code: EINSTARSAS)</div>
                        <div style="font-size:12px;line-height:1.4;" class="text-slate-600 dark:text-slate-300">Affiliate partner link: OmniTools Lab may earn a commission at no extra cost to you.</div>
                    </div>
                </div>
                <a href="https://www.awin1.com/cread.php?awinmid=105805&awinaffid=3194628&ued=https%3A%2F%2Fus.einstar.com%2F&platform=ma" target="_blank" rel="sponsored noopener noreferrer" onclick="try{if(window.gtag)gtag('event','affiliate_click',{network:'awin_einstar',branch:'${currentTool.cat}',tool:'${currentTool.id}'});}catch(e){}" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;width:210px;min-width:210px;padding:11px 16px;border-radius:0px;font-size:12.5px;font-weight:800;text-decoration:none;background:#b45309;color:#ffffff;white-space:nowrap;">Explore EINSTAR &rarr;</a>
            </div>` : '';
            affBar.style.cssText = 'margin:14px 0;';
            affBar.className = 'no-print';
            affBar.innerHTML = `${zenindCardHTML}${retouchCardHTML}${einstarCardHTML}<div class="bg-amber-50/40 dark:bg-slate-800/70" style="padding:16px 20px;border-radius:0px;border:1px solid rgba(245,158,11,0.45);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
                <div style="display:flex;align-items:flex-start;gap:14px;flex:1 1 320px;min-width:0;">
                    <div class="text-amber-600 dark:text-amber-300" style="flex-shrink:0;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(245,158,11,0.45);background:rgba(245,158,11,0.14);">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                    </div>
                    <div style="min-width:0;">
                        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:5px;">
                            <span class="text-amber-800 dark:text-amber-200" style="display:inline-block;padding:2px 8px;font-size:10px;font-weight:800;letter-spacing:0.04em;border:1px solid rgba(245,158,11,0.5);background:rgba(245,158,11,0.18);">${affBadge}</span>
                            <span class="text-slate-600 dark:text-slate-300" style="font-size:12.5px;">${affSub}</span>
                        </div>
                        <div style="font-size:15px;font-weight:800;line-height:1.35;margin-bottom:4px;" class="text-slate-900 dark:text-slate-100">${affTitle}</div>
                        <div style="font-size:12px;line-height:1.4;" class="text-slate-600 dark:text-slate-300">${affDisc}</div>
                    </div>
                </div>
                <a href="${affUrl}" target="_blank" rel="sponsored noopener noreferrer" onclick="try{if(window.gtag)gtag('event','affiliate_click',{network:'${affNetwork}',branch:'${currentTool.cat}',tool:'${currentTool.id}'});}catch(e){}" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;width:210px;min-width:210px;padding:11px 16px;border-radius:0px;font-size:12.5px;font-weight:800;text-decoration:none;background:#f59e0b;color:#0f172a;white-space:nowrap;">${affCta} &rarr;</a>
            </div>`;
        }

        // 2. Unified "Altri Calcolatori Tecnici Consigliati" (Always 3 live tools, branch icons, clean cards, never self)
        const relTitle = document.getElementById('footerRelTitle');
        if (relTitle) {
            const relBox = relTitle.closest('div.border, section, div[class*="p-5"], div[class*="p-6"]') || relTitle.parentElement?.parentElement;
            const grid = relBox ? relBox.querySelector('.grid') : null;
            if (relBox && grid) {
                relBox.classList.add('omni-rel-box');
                const sameCat = TOOLS.filter(t => t.cat === currentTool.cat && t.id !== currentTool.id);
                const otherCat = TOOLS.filter(t => t.cat !== currentTool.cat);
                const picks = [];
                if (sameCat.length > 0) picks.push(sameCat[0]);
                if (sameCat.length > 1) picks.push(sameCat[1]);
                if (otherCat.length > 0) picks.push(otherCat[0]);
                while (picks.length < 3 && otherCat.length > picks.length) {
                    picks.push(otherCat[picks.length]);
                }

                grid.className = 'grid grid-cols-1 sm:grid-cols-3 gap-3';
                grid.innerHTML = picks.slice(0, 3).map(t => {
                    const url = isEn ? t.enUrl : t.itUrl;
                    const name = isEn ? t.enName : t.itName;
                    const badge = isEn ? t.enBadge : t.itBadge;
                    const catLabel = isEn ? (CAT_LABEL_EN[t.cat] || 'TOOL') : (CAT_LABEL_IT[t.cat] || 'TOOL');
                    const hex = CAT_HEX[t.cat] || '#2563EB';
                    return `<a href="${url}" onclick="if(window.openToolInTab) window.openToolInTab('${t.id}');" class="omni-rel-card" style="border-left:3px solid ${hex} !important;">
                        <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
                                <span style="width:28px;height:28px;min-width:28px;background-color:${hex};color:#ffffff;display:inline-flex;align-items:center;justify-content:center;border-radius:0px;">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${t.svg}</svg>
                                </span>
                                <span style="font-size:10px;font-weight:700;letter-spacing:0.05em;padding:2px 6px;border:1px solid #cbd5e1;color:#64748b;" class="dark:border-slate-700 dark:text-slate-400">${catLabel}</span>
                            </div>
                            <div style="font-size:14px;font-weight:800;line-height:1.25;margin-bottom:4px;" class="text-slate-900 dark:text-slate-100">${name}</div>
                            <div style="font-size:12px;line-height:1.4;" class="text-slate-600 dark:text-slate-400">${badge}</div>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:10px;border-top:1px solid rgba(148,163,184,0.22);font-size:11.5px;font-weight:700;color:${hex};">
                            <span>${isEn ? 'Open Calculator' : 'Apri Calcolatore'}</span>
                            <span>&rarr;</span>
                        </div>
                    </a>`;
                }).join('');
            }
        }
    }

    function normalizeActionBars(currentTool) {
        if (!currentTool) return;
        const mainEl = document.querySelector('main');
        if (!mainEl) return;
        const printBtn = mainEl.querySelector('button[onclick*="window.print"]');
        if (!printBtn) return;
        const resultsCol = printBtn.closest('.omni-split-results');
        if (!resultsCol) return;
        const splitRow = resultsCol.closest('.omni-split-row');
        if (!splitRow || !splitRow.parentNode) return;
        let actionBar = printBtn.parentElement;
        if (actionBar && actionBar.parentElement && actionBar.parentElement !== resultsCol && actionBar.parentElement.querySelectorAll('button').length <= 5 && actionBar.parentElement.querySelectorAll('input, select, table, svg.w-full').length === 0) {
            actionBar = actionBar.parentElement;
        }
        if (actionBar && actionBar !== resultsCol && !actionBar.querySelector('input, select, table')) {
            actionBar.classList.add('omni-unified-action-bar');
            actionBar.style.gridColumn = '1 / -1';
            actionBar.style.width = '100%';
            actionBar.style.marginTop = '16px';
            actionBar.style.paddingTop = '14px';
            actionBar.style.borderTop = '1px solid rgba(148, 163, 184, 0.28)';
            splitRow.insertAdjacentElement('afterend', actionBar);
        }
    }

    function syncUnifiedPrintHeader(isEn, currentTool) {
        if (!currentTool) return;
        const titleEl = document.getElementById('omniPrintHeaderTitle');
        const box = document.getElementById('omniUniversalPrintHeader') || (titleEl ? (titleEl.closest('.print-only') || titleEl.closest('[class*="print-only"]')) : null);
        if (!box) return;

        const THEME = {
            building: { label: 'OMNIBUILDING', grad: 'linear-gradient(135deg,#f59e0b 0%,#b45309 100%)', hex: '#b45309', bg: '#fffbeb', brd: '#fde68a' },
            graph:    { label: 'OMNIGRAPH',    grad: 'linear-gradient(135deg,#0284c7 0%,#075985 100%)', hex: '#0369a1', bg: '#f0f9ff', brd: '#bae6fd' },
            finance:  { label: 'OMNIFINANCE',  grad: 'linear-gradient(135deg,#10b981 0%,#047857 100%)', hex: '#047857', bg: '#ecfdf5', brd: '#a7f3d0' },
            food:     { label: 'OMNIFOOD',     grad: 'linear-gradient(135deg,#ea580c 0%,#9a3412 100%)', hex: '#9a3412', bg: '#fff7ed', brd: '#fed7aa' }
        };
        const th = THEME[currentTool.cat] || THEME.building;
        const toolName = isEn ? currentTool.enName : currentTool.itName;
        const badge = isEn ? currentTool.enBadge : currentTool.itBadge;
        const urlPath = isEn ? currentTool.enUrl : currentTool.itUrl;
        const now = new Date();
        const dd = String(now.getDate()).padStart(2, '0');
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const yyyy = now.getFullYear();
        const dateStr = isEn ? `${mm}/${dd}/${yyyy}` : `${dd}/${mm}/${yyyy}`;
        const dateLabel = isEn ? `Date: ${dateStr}` : `Data: ${dateStr}`;
        const specLabel = isEn ? `Spec: ${badge}` : `Specifica: ${badge}`;
        const fullUrl = 'https://www.omnitoolslab.com' + urlPath;
        const shortUrl = 'omnitoolslab.com' + urlPath;
        const qrSrc = 'https://api.qrserver.com/v1/create-qr-code/?size=72x72&data=' + encodeURIComponent(fullUrl);

        box.style.cssText = 'margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid #0f172a;width:100%;';
        box.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <div style="width:36px;height:36px;flex-shrink:0;display:flex;align-items:center;justify-content:center;padding:4px;background:${th.grad} !important;-webkit-print-color-adjust:exact !important;print-color-adjust:exact !important;border-radius:0px;">
                    <svg viewBox="0 0 64 64" style="width:24px;height:24px;" fill="none"><circle cx="32" cy="32" r="24" stroke="#ffffff" stroke-width="5"/><rect x="17" y="19" width="30" height="4.5" fill="#ffffff"/><rect x="29.5" y="19" width="5" height="27" fill="#ffffff"/><rect x="29.5" y="19" width="5" height="4.5" fill="#FACC15"/></svg>
                </div>
                <div style="min-width:0;">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:nowrap;">
                        <span style="font-size:15px;font-weight:900;letter-spacing:-0.02em;color:#0f172a;white-space:nowrap;">Omni<span style="color:${th.hex};">Tools</span> Lab</span>
                        <span style="font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;padding:2px 6px;border:1px solid ${th.brd};background:${th.bg} !important;color:${th.hex};white-space:nowrap;-webkit-print-color-adjust:exact !important;print-color-adjust:exact !important;">A4 &bull; ${th.label}</span>
                    </div>
                    <div id="omniPrintHeaderTitle" style="font-size:11px;font-weight:700;color:#334155;margin-top:2px;white-space:nowrap;">${toolName} &mdash; ${badge}</div>
                </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;margin-left:16px;">
                <div style="text-align:right;font-size:9px;line-height:1.35;font-family:JetBrains Mono,ui-monospace,monospace;color:#475569;white-space:nowrap;">
                    <div id="omniUniversalPrintDate" style="font-weight:700;color:#0f172a;">${dateLabel}</div>
                    <div>${specLabel}</div>
                    <div style="font-weight:700;color:${th.hex};">${shortUrl}</div>
                </div>
                <img id="omniPrintQrImg" src="${qrSrc}" alt="QR Code" style="width:36px;height:36px;border:1px solid #cbd5e1;background:#ffffff;padding:2px;flex-shrink:0;border-radius:0px;" />
            </div>
        </div>`;
    }

    function init() {
        const { isEn, current } = detectContext();
        mountUnifiedHeaders(isEn, current);
        syncUnifiedPrintHeader(isEn, current);
        renderUnifiedChromeTabs();
        syncNetworkFooter(isEn);
        syncSponsorAndRecommended(isEn, current);
        syncDarkButtons(document.documentElement.classList.contains('omni-dark'));
        initUniversalUrlShare(current);
        normalizeActionBars(current);
        mountGrowthStripAndPrintStamp(isEn, current);
        if (current) {
            setTimeout(() => {
                if (!document.querySelector('script[data-omni-monetize]')) {
                    const ms = document.createElement('script');
                    ms.src = '/js/omni_monetize.js?v=2';
                    ms.async = true;
                    ms.setAttribute('data-omni-monetize', '1');
                    ms.onload = () => {
                        if (window.OmniMonetize && typeof window.OmniMonetize.init === 'function') {
                            window.OmniMonetize.init(current.id, current.cat, isEn);
                        }
                    };
                    document.head.appendChild(ms);
                }
            }, 400);
        }
        setTimeout(() => {
            renderUnifiedChromeTabs();
            syncNetworkFooter(isEn);
            syncDarkButtons(document.documentElement.classList.contains('omni-dark'));
        }, 80);
    }

    if (isEmbedMode()) {
        document.documentElement.classList.add('omni-embed-mode');
    }
    try {
        if (localStorage.getItem('omnitools_dark') === '1') {
            document.documentElement.classList.add('omni-dark');
        }
    } catch (e) {}

    function mountPrivateVersionBadge() {
        if (!document.body || document.getElementById('omniPrivateVerBadge')) return;
        const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
        let isNoTrack = false;
        try { isNoTrack = localStorage.getItem('omni_notrack') === '1'; } catch (e) {}
        if (!isLocal && !isNoTrack) return;
        const badge = document.createElement('div');
        badge.id = 'omniPrivateVerBadge';
        badge.className = 'no-print';
        const ver = 'v142';
        const envLabel = isLocal ? 'BETA' : 'WEB';
        const bg = isLocal ? '#dc2626' : '#2563eb';
        badge.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:90;padding:3px 8px;font-family:JetBrains Mono,monospace;font-size:10px;font-weight:800;letter-spacing:0.04em;color:#ffffff;background:' + bg + ';opacity:0.92;pointer-events:none;border-radius:0px;box-shadow:0 2px 6px rgba(0,0,0,0.2);';
        badge.textContent = ver + ' \u00B7 ' + envLabel;
        document.body.appendChild(badge);
    }

    function initStandardFunnelEvents() {
        try {
            if (window.__omniFunnelBound) return;
            window.__omniFunnelBound = true;
            const ctx = detectContext();
            if (!ctx || !ctx.current) return;
            const slug = ctx.current.id;
            const branch = ctx.current.cat;
            const lang = ctx.isEn ? 'en' : 'it';
            const emit = (name, extra) => {
                try {
                    if (typeof window.gtag === 'function') {
                        window.gtag('event', name, Object.assign({ tool_slug: slug, branch: branch, lang: lang }, extra || {}));
                    }
                } catch (e) {}
            };
            emit('tool_view');

            let inputStarted = false;
            let calcSuccessSent = false;
            let calcTimer = null;
            const mainEl = document.querySelector('main');
            if (mainEl) {
                const onFirstInput = function (ev) {
                    if (ev && ev.target && /^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName)) {
                        if (!inputStarted) {
                            inputStarted = true;
                            emit('tool_input_start');
                        }
                        if (!calcSuccessSent) {
                            clearTimeout(calcTimer);
                            calcTimer = setTimeout(function () {
                                const hasErr = !!mainEl.querySelector('[aria-invalid="true"], .text-red-600:not(.hidden), .border-red-500');
                                if (hasErr) {
                                    emit('tool_calculate_error', { error_code: 'validation_error' });
                                } else if (!calcSuccessSent) {
                                    calcSuccessSent = true;
                                    emit('tool_calculate_success');
                                }
                            }, 900);
                        }
                    }
                };
                mainEl.addEventListener('input', onFirstInput, true);
                mainEl.addEventListener('change', onFirstInput, true);
            }
        } catch (e) {}
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { init(); mountPrivateVersionBadge(); initStandardFunnelEvents(); });
    } else {
        init();
        mountPrivateVersionBadge();
        initStandardFunnelEvents();
    }
    window.addEventListener('load', renderUnifiedChromeTabs);
    window.addEventListener('pageshow', renderUnifiedChromeTabs);
    window.addEventListener('storage', function (e) {
        if (e.key === TABS_KEY) renderUnifiedChromeTabs();
    });
})();
