/**
 * OmniTools Lab — Centralized Passive-Income & Sponsorship Engine (v1.0)
 *
 * HOW TO ACTIVATE REVENUE STREAMS (edit ONLY this config block):
 * 1. Google AdSense: set `adsensePubId` (e.g. 'ca-pub-1234567890123456') and `adsenseSlotId`.
 * 2. B2B Division Sponsor or Affiliate Partner: fill `sponsors.building | graph | finance | food`.
 * 3. Tool-specific Affiliate Override: add key by tool id (e.g. 'mutuo', 'estinzione', 'calcestruzzo').
 *
 * When fields are empty/null, this script renders ZERO DOM elements and adds zero visual clutter.
 */
(function () {
    'use strict';

    const OMNI_MONETIZE_CONFIG = {
        adsensePubId: '',      // e.g. 'ca-pub-XXXXXXXXXXXXXXXX'
        adsenseSlotId: '',     // e.g. '1234567890'
        sponsors: {
            building: null,
            graph: null,
            finance: null,
            food: null
            /* Example partner/affiliate entry:
            finance: {
                badgeIt: 'Partner Consigliato',
                badgeEn: 'Recommended Partner',
                titleIt: 'Confronta i migliori tassi mutuo di oggi',
                titleEn: 'Compare today\'s top fixed-rate mortgage lenders',
                descIt: 'Verifica preventivi reali in 2 minuti senza impegno.',
                descEn: 'Check live APR quotes side by side with zero obligation.',
                ctaIt: 'Confronta Tassi',
                ctaEn: 'Compare Rates',
                urlIt: 'https://partner-link-it.example/?ref=omnitoolslab',
                urlEn: 'https://partner-link-en.example/?ref=omnitoolslab'
            }
            */
        },
        toolAffiliates: {
            // Optional per-tool override by tool id ('mutuo', 'estinzione', 'calcestruzzo', 'dorso', 'nutriexport', ...)
        }
    };

    const CAT_ACCENT = {
        building: { border: '#D97706', text: '#B45309', bg: '#FFFBEB' },
        graph:    { border: '#0369A1', text: '#0369A1', bg: '#F0F9FF' },
        finance:  { border: '#059669', text: '#047857', bg: '#ECFDF5' },
        food:     { border: '#C2410C', text: '#C2410C', bg: '#FFF7ED' }
    };

    function findPostResultAnchor() {
        return (
            document.getElementById('shareBanner') ||
            document.getElementById('suggestBanner') ||
            document.getElementById('toolSuggestBanner') ||
            document.querySelector('main section[id*="faq" i], main section[id*="formula" i], main section[id*="guide" i], main details') ||
            document.querySelector('footer') ||
            document.getElementById('footerDisclaimer')
        );
    }

    function mountContextualPartner(toolId, catKey, isEn) {
        const cfg = OMNI_MONETIZE_CONFIG.toolAffiliates[toolId] || OMNI_MONETIZE_CONFIG.sponsors[catKey];
        if (!cfg) return;
        const url = isEn ? (cfg.urlEn || cfg.urlIt) : (cfg.urlIt || cfg.urlEn);
        if (!url) return;
        if (document.getElementById('omniPartnerSlot')) return;

        const accent = CAT_ACCENT[catKey] || CAT_ACCENT.finance;
        const badge = isEn ? (cfg.badgeEn || 'Partner') : (cfg.badgeIt || 'Partner');
        const title = isEn ? (cfg.titleEn || cfg.titleIt || '') : (cfg.titleIt || cfg.titleEn || '');
        const desc = isEn ? (cfg.descEn || cfg.descIt || '') : (cfg.descIt || cfg.descEn || '');
        const cta = isEn ? (cfg.ctaEn || 'Learn More') : (cfg.ctaIt || 'Scopri');

        const slot = document.createElement('aside');
        slot.id = 'omniPartnerSlot';
        slot.setAttribute('aria-label', isEn ? 'Sponsored partner recommendation' : 'Partner consigliato');
        slot.className = 'no-print max-w-5xl mx-auto my-5 px-4';
        slot.innerHTML = `<div class="p-4 sm:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4" style="border-radius:0px;border-left:4px solid ${accent.border};">
            <div class="space-y-1">
                <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 border" style="border-radius:0px;color:${accent.text};border-color:${accent.border};background-color:${accent.bg};">${badge}</span>
                <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">${title}</h3>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">${desc}</p>
            </div>
            <a href="${url}" target="_blank" rel="sponsored noopener noreferrer" class="shrink-0 inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition" style="border-radius:0px;background-color:${accent.border};">${cta} &rarr;</a>
        </div>`;

        const anchor = findPostResultAnchor();
        if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(slot, anchor);
        }
    }

    function mountAdSense() {
        const pub = OMNI_MONETIZE_CONFIG.adsensePubId;
        if (!pub) return;
        if (!document.querySelector('script[data-omni-adsense]')) {
            const s = document.createElement('script');
            s.async = true;
            s.crossOrigin = 'anonymous';
            s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(pub);
            s.setAttribute('data-omni-adsense', '1');
            document.head.appendChild(s);
        }
        const slotId = OMNI_MONETIZE_CONFIG.adsenseSlotId;
        if (!slotId || document.getElementById('omniAdSlot')) return;
        const wrap = document.createElement('div');
        wrap.id = 'omniAdSlot';
        wrap.className = 'no-print max-w-5xl mx-auto my-5 px-4';
        wrap.style.minHeight = '90px';
        wrap.innerHTML = `<ins class="adsbygoogle" style="display:block;min-height:90px;" data-ad-client="${pub}" data-ad-slot="${slotId}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
        const anchor = findPostResultAnchor();
        if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(wrap, anchor);
            try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
        }
    }

    window.OmniMonetize = {
        config: OMNI_MONETIZE_CONFIG,
        init: function (toolId, catKey, isEn) {
            if (!toolId) return;
            mountContextualPartner(toolId, catKey, isEn);
            mountAdSense();
        }
    };
})();
