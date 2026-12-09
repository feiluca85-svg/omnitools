/**
 * OmniTools Lab — Centralized Header, Icon, Active Tab & Tool Switcher Sync
 * Ensures 100% visual and functional parity across all IT and EN calculator pages.
 */
(function () {
    'use strict';

    const CATEGORIES = [
        { key: 'building', label: 'OmniBuilding', dot: 'bg-orange-500', text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500' },
        { key: 'graph', label: 'OmniGraph', dot: 'bg-rose-700', text: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-700' },
        { key: 'finance', label: 'OmniFinance', dot: 'bg-emerald-600', text: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-600' },
        { key: 'food', label: 'OmniFood', dot: 'bg-orange-600', text: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-600' }
    ];

    const TOOLS = [
        // OmniBuilding (7)
        {
            id: 'rampe', cat: 'building', color: 'bg-amber-500',
            itName: 'RampaFacile', enName: 'RampMaster',
            itUrl: '/rampe', enUrl: '/en/ramp-slope-calculator',
            itBadge: 'DM 236/89', enBadge: 'ADA 1:12',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 20h18L3 8v12z"/>'
        },
        {
            id: 'scale', cat: 'building', color: 'bg-amber-500',
            itName: 'ScalaFacile', enName: 'StairMaster',
            itUrl: '/scale', enUrl: '/en/stair-calculator',
            itBadge: 'Blondel', enBadge: 'IRC 7-11',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 20h4v-4h4v-4h4v-4h4"/>'
        },
        {
            id: 'tubi', cat: 'building', color: 'bg-amber-500',
            itName: 'TubiFacili', enName: 'PipeSlope',
            itUrl: '/tubi', enUrl: '/en/pipe-slope-calculator',
            itBadge: 'Scarichi', enBadge: 'Drain Slope',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 14h6a4 4 0 004-4V4"/>'
        },
        {
            id: 'tetto', cat: 'building', color: 'bg-amber-500',
            itName: 'TettoFacile', enName: 'RoofSlope',
            itUrl: '/tetto', enUrl: '/en/roof-pitch-calculator',
            itBadge: 'Pendenza & Falda', enBadge: 'Pitch & Rafters',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>'
        },
        {
            id: 'taglio', cat: 'building', color: 'bg-amber-500',
            itName: 'TaglioOttimo', enName: 'CutListOptimizer',
            itUrl: '/taglio', enUrl: '/en/cut-list-optimizer',
            itBadge: 'Bin-Packing 1D', enBadge: 'Bin-Packing 1D',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879a3 3 0 11-4.242-4.242L10.758 10.758m0 0l2.879-2.879a3 3 0 10-4.242-4.242L6.515 6.515"/>'
        },
        {
            id: 'piastrelle', cat: 'building', color: 'bg-amber-500',
            itName: 'PiastrellaFacile', enName: 'TileGrout',
            itUrl: '/piastrelle', enUrl: '/en/tile-grout-calculator',
            itBadge: 'Superfici & Posa', enBadge: 'Tile & Grout',
            svg: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
        },
        {
            id: 'calcestruzzo', cat: 'building', color: 'bg-amber-500',
            itName: 'CalcestruzzoPro', enName: 'ConcreteCalc Pro',
            itUrl: '/calcestruzzo', enUrl: '/en/concrete-calculator',
            itBadge: 'Volume m³', enBadge: 'Yards & Bags',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/>'
        },
        // OmniGraph (6)
        {
            id: 'dorso', cat: 'graph', color: 'bg-rose-700',
            itName: 'DorsoFacile', enName: 'SpineCalc',
            itUrl: '/dorso', enUrl: '/en/book-spine-calculator',
            itBadge: 'KDP & Stampa', enBadge: 'KDP & Print',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>'
        },
        {
            id: 'dpi', cat: 'graph', color: 'bg-rose-700',
            itName: 'Risoluzione', enName: 'PrintDPI',
            itUrl: '/dpi', enUrl: '/en/print-resolution-calculator',
            itBadge: '300 DPI', enBadge: '300 DPI',
            svg: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 15l-5-5L5 21"/>'
        },
        {
            id: 'tinta', cat: 'graph', color: 'bg-rose-700',
            itName: 'TintaPerfetta', enName: 'ColorMatch',
            itUrl: '/tinta', enUrl: '/en/pantone-ink-mixing-calculator',
            itBadge: 'CMYK / Pantone', enBadge: 'CMYK / Pantone',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>'
        },
        {
            id: 'barcode', cat: 'graph', color: 'bg-rose-700',
            itName: 'OmniBarcode', enName: 'OmniBarcode',
            itUrl: '/barcode', enUrl: '/en/barcode-generator',
            itBadge: 'EAN-13 / Code128', enBadge: 'EAN-13 / Code128',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14"/>'
        },
        {
            id: 'copertura', cat: 'graph', color: 'bg-rose-700',
            itName: 'Copertura', enName: 'InkCoverage',
            itUrl: '/copertura', enUrl: '/en/cmyk-ink-coverage-calculator',
            itBadge: 'TAC % & Costi', enBadge: 'TAC % & Cost',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>'
        },
        {
            id: 'resa', cat: 'graph', color: 'bg-rose-700',
            itName: 'ResaCarta', enName: 'SheetYield',
            itUrl: '/resa', enUrl: '/en/paper-cutting-yield-calculator',
            itBadge: 'Imposizione', enBadge: 'Imposition',
            svg: '<rect x="3" y="3" width="18" height="18" rx="1"/><path stroke-linecap="round" stroke-linejoin="round" d="M3 12h18M12 3v18"/>'
        },
        // OmniFinance (6)
        {
            id: 'mutuo', cat: 'finance', color: 'bg-emerald-600',
            itName: 'MutuoFacile', enName: 'MortgageCalc',
            itUrl: '/mutuo', enUrl: '/en/mortgage-loan-amortization-calculator',
            itBadge: 'Rata & TAEG', enBadge: 'P&I & DTI',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>'
        },
        {
            id: 'estinzione', cat: 'finance', color: 'bg-emerald-600',
            itName: 'Estinzione', enName: 'PayoffSim',
            itUrl: '/estinzione', enUrl: '/en/early-mortgage-payoff-calculator',
            itBadge: 'Risparmio Interessi', enBadge: 'Recast & PMI',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>'
        },
        {
            id: 'pac', cat: 'finance', color: 'bg-emerald-600',
            itName: 'Interesse', enName: 'CompoundPro',
            itUrl: '/pac', enUrl: '/en/compound-interest-calculator',
            itBadge: 'PAC & ETF', enBadge: 'DCA & ETF',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 3v18h18M7 16l4-4 4 3 5-7"/>'
        },
        {
            id: 'margine', cat: 'finance', color: 'bg-emerald-600',
            itName: 'MargineFacile', enName: 'MarginCalc',
            itUrl: '/margine', enUrl: '/en/margin-markup-calculator',
            itBadge: 'Margine / Markup', enBadge: 'Margin / Markup',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>'
        },
        {
            id: 'risparmio', cat: 'finance', color: 'bg-emerald-600',
            itName: 'Risparmio', enName: 'SavingsTarget',
            itUrl: '/risparmio', enUrl: '/en/savings-goal-calculator',
            itBadge: 'Obiettivo', enBadge: 'Sinking Fund',
            svg: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'
        },
        {
            id: 'fire', cat: 'finance', color: 'bg-emerald-600',
            itName: 'FIRE & Rendita', enName: 'FIRE & 4% Rule',
            itUrl: '/fire', enUrl: '/en/fire-financial-independence-calculator',
            itBadge: 'Regola 4%', enBadge: 'Trinity 4%',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/>'
        },
        // OmniFood (4)
        {
            id: 'shelflife', cat: 'food', color: 'bg-orange-600',
            itName: 'ShelfLife Export', enName: 'ShelfLife Export',
            itUrl: '/shelflife', enUrl: '/en/shelf-life-calculator',
            itBadge: 'UE / FDA / GSO', enBadge: 'EU / FDA / GSO',
            svg: '<rect x="3" y="4" width="18" height="18" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 2v4M8 2v4M3 10h18"/>'
        },
        {
            id: 'nutriexport', cat: 'food', color: 'bg-orange-600',
            itName: 'NutriExport FDA', enName: 'NutriExport FDA',
            itUrl: '/nutriexport', enUrl: '/en/nutri-export-converter',
            itBadge: 'FDA 21 CFR', enBadge: 'FDA 21 CFR',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>'
        },
        {
            id: 'impasti', cat: 'food', color: 'bg-orange-600',
            itName: 'BatchScaler Pro', enName: 'BatchScaler Pro',
            itUrl: '/impasti', enUrl: '/en/batch-scaler-calculator',
            itBadge: "Baker's %", enBadge: "Baker's %",
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M7 12h10M10 18h4"/>'
        },
        {
            id: 'idratazione', cat: 'food', color: 'bg-orange-600',
            itName: 'HygroBalance Lab', enName: 'HygroBalance Lab',
            itUrl: '/idratazione', enUrl: '/en/hydration-balance-calculator',
            itBadge: 'Idratazione & T-Base', enBadge: 'Hydration & DDT',
            svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>'
        }
    ];

    function detectCurrentTool() {
        const path = (window.location.pathname || '').replace(/\.html$/, '').toLowerCase();
        const isEn = path === '/en' || path.startsWith('/en/');
        let current = null;
        for (const t of TOOLS) {
            if (path === t.itUrl || path === t.enUrl || path.endsWith('/' + t.id)) {
                current = t;
                break;
            }
        }
        return { isEn, current };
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
                return `<a href="${url}" data-nav-tool-id="${t.id}" class="${rowClass}">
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

    function syncHeader(isEn, currentTool) {
        if (!currentTool) return;
        const header = document.querySelector('header.hidden.md\\:flex, header');
        if (!header) return;

        // 1. Ensure #headerToolMenuBtn exists on desktop header
        let btn = document.getElementById('headerToolMenuBtn');
        if (!btn) {
            const leftContainer = header.querySelector('.flex.items-center.gap-2\\.5');
            if (leftContainer) {
                const iconBox = leftContainer.querySelector('div.w-8, div.w-7');
                const titleSpan = leftContainer.querySelector('span.font-bold');
                if (iconBox && titleSpan) {
                    const wrapper = document.createElement('div');
                    wrapper.className = 'relative';
                    btn = document.createElement('button');
                    btn.type = 'button';
                    btn.id = 'headerToolMenuBtn';
                    btn.setAttribute('onclick', 'toggleHeaderToolMenu(event)');
                    btn.className = 'flex items-center gap-2 px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer select-none border border-transparent hover:border-slate-300 dark:hover:border-slate-700';
                    btn.style.borderRadius = '0px';
                    btn.title = isEn ? 'Switch suite calculator' : 'Cambia calcolatore suite';

                    iconBox.className = `w-7 h-7 ${currentTool.color} flex items-center justify-center text-white shrink-0 p-1 shadow-2xs`;
                    btn.appendChild(iconBox);
                    btn.appendChild(titleSpan);

                    const chevron = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                    chevron.setAttribute('id', 'headerToolMenuChevron');
                    chevron.setAttribute('class', 'w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-150 shrink-0');
                    chevron.setAttribute('fill', 'none');
                    chevron.setAttribute('stroke', 'currentColor');
                    chevron.setAttribute('stroke-width', '2.5');
                    chevron.setAttribute('viewBox', '0 0 24 24');
                    chevron.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>';
                    btn.appendChild(chevron);

                    const drop = document.createElement('div');
                    drop.id = 'headerToolDropdown';
                    drop.className = 'hidden absolute left-0 mt-1 w-72 sm:w-80 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl p-2 z-50 space-y-2 text-left max-h-[80vh] overflow-y-auto';
                    drop.style.borderRadius = '0px';

                    wrapper.appendChild(btn);
                    wrapper.appendChild(drop);
                    leftContainer.insertBefore(wrapper, leftContainer.firstChild);
                }
            }
        }

        // 2. Always sync the tool-specific SVG icon (replaces legacy wrench icon)
        if (btn) {
            const svgEl = btn.querySelector('div svg');
            if (svgEl) {
                svgEl.innerHTML = currentTool.svg;
            }
        }

        // 3. Always populate/sync #headerToolDropdown with all 23 tools
        const drop = document.getElementById('headerToolDropdown');
        if (drop) {
            drop.innerHTML = buildDropdownHTML(isEn, currentTool);
        }

        // 4. Sync #topNewToolDropdown & #topNewToolBtn '+' icon if present
        const topDrop = document.getElementById('topNewToolDropdown');
        if (topDrop) {
            topDrop.innerHTML = buildDropdownHTML(isEn, currentTool);
        }
        const topNewBtn = document.getElementById('topNewToolBtn');
        if (topNewBtn) {
            const firstSpan = topNewBtn.querySelector('span:first-child');
            if (firstSpan && !firstSpan.textContent.trim() && !firstSpan.querySelector('svg')) {
                firstSpan.innerHTML = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>';
            }
        }

        // 5. Ensure active tab in #omniChromeTabsTrack
        const track = document.getElementById('omniChromeTabsTrack');
        if (track && !document.getElementById('omniTabActive')) {
            const tab = document.createElement('div');
            tab.id = 'omniTabActive';
            tab.className = 'flex items-center gap-2 px-3 h-[34px] bg-white dark:bg-slate-900 text-[#0F172A] dark:text-slate-100 border-t-2 border-t-blue-600 border-r border-slate-200 dark:border-slate-800 shrink-0 select-none';
            tab.style.borderRadius = '0px';
            const name = isEn ? currentTool.enName : currentTool.itName;
            const homeUrl = isEn ? '/en/' : '/';
            tab.innerHTML = `
                <span class="w-4 h-4 ${currentTool.color} text-white flex items-center justify-center p-0.5 shrink-0"><svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">${currentTool.svg}</svg></span>
                <span class="text-[12px] font-bold tracking-tight whitespace-nowrap">${name}</span>
                <a href="${homeUrl}" class="ml-1 text-slate-400 hover:text-rose-500 text-[12px] leading-none" title="${isEn ? 'Close tab' : 'Chiudi scheda'}">&times;</a>
            `;
            track.appendChild(tab);
        }
    }

    // Global dropdown toggle if not defined or to unify behavior
    window.toggleHeaderToolMenu = function (e) {
        if (e) e.stopPropagation();
        const drop = document.getElementById('headerToolDropdown');
        const chev = document.getElementById('headerToolMenuChevron');
        if (!drop) return;
        const isHidden = drop.classList.contains('hidden');
        drop.classList.toggle('hidden', !isHidden);
        if (chev) chev.classList.toggle('rotate-180', isHidden);
    };

    document.addEventListener('click', function (e) {
        const drop = document.getElementById('headerToolDropdown');
        const btn = document.getElementById('headerToolMenuBtn');
        const chev = document.getElementById('headerToolMenuChevron');
        if (drop && !drop.classList.contains('hidden')) {
            if (!drop.contains(e.target) && (!btn || !btn.contains(e.target))) {
                drop.classList.add('hidden');
                if (chev) chev.classList.remove('rotate-180');
            }
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            const drop = document.getElementById('headerToolDropdown');
            const chev = document.getElementById('headerToolMenuChevron');
            if (drop) drop.classList.add('hidden');
            if (chev) chev.classList.remove('rotate-180');
        }
    });

    function init() {
        const { isEn, current } = detectCurrentTool();
        syncHeader(isEn, current);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
