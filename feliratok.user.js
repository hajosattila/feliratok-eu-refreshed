// ==UserScript==
// @name         Feliratok.eu Refreshed
// @namespace    https://feliratok.eu/
// @version      1.13.2
// @description  Poster-based subtitle results with original titles, compact metadata, and release names.
// @updateURL    https://raw.githubusercontent.com/hajosattila/feliratok-eu-refreshed/main/feliratok.user.js
// @downloadURL  https://raw.githubusercontent.com/hajosattila/feliratok-eu-refreshed/main/feliratok.user.js
// @match        https://feliratok.eu/*
// @match        https://www.feliratok.eu/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

(() => {
    'use strict';

    const AUTO_OPEN_DETAILS = true;
    const OPEN_INTERVAL_MS = 125;
    const TITLE_DETAILS_GAP = 8;
    const pending = new Map();

    function extractReleases(originalTitle) {
        const text = originalTitle.textContent.trim();
        const suffix = text.match(/\s+\(([^()]*)\)$/);
        const releasePattern = /\b(?:\d{3,4}[pi]|4k|uhd|web[ .-]?(?:dl|rip)|blu[ .-]?ray|(?:bd|br|dvd|hd)rip|hdtv|remux|x26[45]|hevc)\b/i;

        if (!suffix || !releasePattern.test(suffix[1])) return '';

        originalTitle.textContent = text.slice(0, suffix.index);
        originalTitle.title = suffix[1];
        return suffix[1];
    }

    function renderSeriesTitle(title, series, label) {
        const suffix = document.createElement('span');
        suffix.className = 'vm-series-suffix';
        suffix.textContent = ` - ${label}`;
        title.replaceChildren(series, suffix);
    }

    function formatSeriesTitle(title) {
        const text = title.textContent.trim();
        const seasonPack = text.match(/^(.+?)\s+(?:[-–—]\s+)?\(season\s+(\d+)\)$/i);

        if (seasonPack) {
            renderSeriesTitle(title, seasonPack[1], `(Season ${seasonPack[2]})`);
            return;
        }

        const match = text.match(
            /^(.+?)\s+[-–—]\s+(?:S(\d{1,2})E(\d{1,3})|(\d{1,2})x(\d{1,3}))(?=\s|$|[(-–—])([\s\S]*)$/i
        );
        if (!match) return;

        const [, series, seasonCode, episodeCode, seasonNumber, episodeNumber, suffix] = match;
        const season = (seasonCode ?? seasonNumber).padStart(2, '0');
        const episode = (episodeCode ?? episodeNumber).padStart(2, '0');
        const range = suffix.match(
            /^\s*[-–—]\s*(?:S(\d{1,2})E|(\d{1,2})x|E)?(\d{1,3})(?=\s|$|[(-–—])/i
        );
        const remainder = range ? suffix.slice(range[0].length) : suffix;

        if (/^\s*(?:E\d|\d|\+\s*\d|[-–—]\s*(?:S\d|E\d|\d))/i.test(remainder)) return;

        let episodeLabel = `S${season}E${episode}`;
        if (range) {
            const endEpisode = range[3].padStart(2, '0');
            const endSeason = (range[1] ?? range[2] ?? season).padStart(2, '0');
            episodeLabel += endSeason === season ? `-${endEpisode}` : `-S${endSeason}E${endEpisode}`;
        }

        renderSeriesTitle(title, series, episodeLabel);
    }

    function watchDetails(panel, row, titleContent, releases) {
        const categoryCell = row.cells[0];
        const badge = categoryCell.querySelector('img');
        const categoryLink = badge?.closest('a');
        (categoryLink || badge)?.classList.add('vm-category-badge');

        const detailsCell = panel.parentElement;
        const visibleColumns = row.cells.length - 1;
        panel.classList.add('vm-details');
        detailsCell.classList.add('vm-details-cell');
        detailsCell.colSpan = visibleColumns;
        const posterPlaceholder = document.createComment('Original poster position');
        let movedPoster = null;
        let coverImage = null;

        const releaseSlot = document.createElement('div');
        releaseSlot.className = 'vm-release-slot';
        const releasePreview = document.createElement('div');
        releasePreview.className = 'vm-release-preview';
        releasePreview.hidden = true;
        let actionRow = null;

        function fitDetails() {
            const metadata = panel.querySelector(':scope > div > div:has(> div.flex)');
            if (!metadata) return;

            const metadataBounds = metadata.getBoundingClientRect();
            const metadataScale = metadataBounds.width / metadata.offsetWidth;
            const titleBottom = titleContent.getBoundingClientRect().bottom;
            const offset = row.classList.contains('vm-poster-row') && metadataScale > 0
                ? (titleBottom - metadataBounds.top) / metadataScale + TITLE_DETAILS_GAP
                : 0;

            const offsetValue = `${offset}px`;
            if (detailsCell.style.getPropertyValue('--vm-details-offset') !== offsetValue) {
                detailsCell.style.setProperty('--vm-details-offset', offsetValue);
            }

            if (!actionRow) return;

            const slot = releaseSlot.getBoundingClientRect();
            const scale = slot.width / releaseSlot.offsetWidth;
            const lineHeight = parseFloat(getComputedStyle(releasePreview).lineHeight);
            const clearance = (actionRow.getBoundingClientRect().top - slot.top) / scale;
            const lines = scale > 0 ? Math.max(0, Math.floor((clearance - 1) / lineHeight)) : 0;

            releasePreview.hidden = lines === 0;
            const value = String(lines || 1);
            if (releasePreview.style.getPropertyValue('--vm-release-lines') !== value) {
                releasePreview.style.setProperty('--vm-release-lines', value);
            }
        }

        const resizeObserver = new ResizeObserver(fitDetails);
        resizeObserver.observe(titleContent);
        resizeObserver.observe(detailsCell);

        if (releases) {
            const label = document.createElement('strong');
            label.textContent = 'Releases: ';
            releasePreview.append(label, releases);
            releasePreview.title = releases;
            releaseSlot.append(releasePreview);
            resizeObserver.observe(releaseSlot);
        }

        function update() {
            const dateRow = releases && panel.querySelector(':scope > div > div > div.flex');
            if (dateRow && releaseSlot.previousElementSibling !== dateRow) {
                if (actionRow) resizeObserver.unobserve(actionRow);
                actionRow = dateRow.parentElement.lastElementChild;
                dateRow.after(releaseSlot);
                if (actionRow === dateRow || actionRow === releaseSlot) {
                    actionRow = null;
                } else {
                    resizeObserver.observe(actionRow);
                }
            }

            coverImage = movedPoster?.querySelector('img')
                || panel.querySelector(':scope > div > div:first-child img');
            const image = coverImage;
            const poster = movedPoster || image?.closest('div');
            const showPoster = Boolean(
                image?.complete && image.naturalWidth && getComputedStyle(panel).display !== 'none'
            );

            if (showPoster && !movedPoster) {
                if (categoryLink && !image.closest('a')) {
                    const link = categoryLink.cloneNode(false);
                    link.classList.remove('vm-category-badge');
                    link.setAttribute('aria-label', 'All subtitles for this title');
                    image.before(link);
                    link.append(image);
                }

                poster.classList.add('vm-poster');
                poster.before(posterPlaceholder);
                categoryCell.append(poster);
                movedPoster = poster;
                categoryCell.rowSpan = 2;
                detailsCell.colSpan = visibleColumns - 1;
            } else if (!showPoster && movedPoster) {
                posterPlaceholder.replaceWith(movedPoster);
                movedPoster = null;
                categoryCell.rowSpan = 1;
                detailsCell.colSpan = visibleColumns;
            }

            row.classList.toggle('vm-poster-row', showPoster);
            fitDetails();
        }

        function onCoverLoad(event) {
            if (event.target === coverImage) update();
        }

        new MutationObserver(update).observe(panel, {
            attributes: true,
            attributeFilter: ['style'],
            childList: true
        });
        panel.addEventListener('load', onCoverLoad, true);
        update();
    }

    for (const row of document.querySelectorAll('table.result > tbody > tr')) {
        const titleCell = row.cells[2];
        const panelId = titleCell?.getAttribute('onclick')?.match(/\(\s*['"](a_\d+)['"]\s*\)/)?.[1];
        const panel = panelId && document.getElementById(panelId);
        if (!panel || !row.nextElementSibling?.contains(panel)) continue;

        row.classList.add('vm-result-row');
        row.closest('table').classList.add('vm-subtitles');

        let releases = '';
        const [localTitle, originalTitle] = titleCell.querySelectorAll(':scope > div');
        if (localTitle && originalTitle?.textContent.trim()) {
            localTitle.before(originalTitle);
            originalTitle.classList.add('vm-original-title');
            localTitle.classList.add('vm-local-title');
            releases = extractReleases(originalTitle);
            formatSeriesTitle(originalTitle);
            formatSeriesTitle(localTitle);
        }

        const titleContent = document.createElement('div');
        titleContent.className = 'vm-title-content';
        titleContent.append(...titleCell.childNodes);
        titleCell.append(titleContent);

        watchDetails(panel, row, titleContent, releases);
        if (getComputedStyle(panel).display === 'none') pending.set(row, titleCell);
    }

    const style = document.createElement('style');
    style.textContent = `
        .vm-subtitles {
            --vm-poster-width: 112px;
            table-layout: fixed;
        }
        .vm-subtitles tr.vm-result-row.over td {
            background-color: transparent;
        }
        .vm-subtitles > thead > tr > th:nth-child(1) { width: var(--vm-poster-width); }
        .vm-subtitles > thead > tr > th:nth-child(2) { width: 35px; }
        .vm-subtitles > thead > tr > th:nth-child(3) { width: auto; }
        .vm-subtitles > thead > tr > th:nth-child(5) { width: 80px; }
        .vm-subtitles > thead > tr > th:nth-child(6) { width: 55px; }
        .vm-subtitles > thead > tr > th:nth-child(4),
        .vm-subtitles tr.vm-result-row > td:nth-child(4),
        .vm-details > div > div:has(> div.flex) > div:is(:nth-child(2), :nth-child(3)) {
            display: none;
        }
        .vm-subtitles tr.vm-poster-row + tr > .vm-details-cell {
            position: relative;
            vertical-align: top;
        }
        .vm-subtitles tr.vm-poster-row + tr .vm-details > div:has(> div > div.flex) {
            padding-bottom: 28px;
        }
        .vm-subtitles tr.vm-poster-row + tr .vm-details > div > div:has(> div.flex) > div:last-child {
            position: absolute;
            bottom: 5px;
            left: 5px;
            right: 10px;
        }
        .vm-subtitles tr.vm-poster-row + tr .vm-details > div > div:has(> div.flex) > :is(:first-child, .flex, .vm-release-slot) {
            position: relative;
            top: var(--vm-details-offset, 0px);
        }
        .vm-details > div > div:has(> div.flex) {
            min-width: 0;
            overflow-wrap: anywhere;
        }
        .vm-details > div > div:has(> div.flex) > div:is(:first-child, .flex) {
            box-sizing: border-box;
            min-height: 20px;
            margin: 0;
            padding: 0;
            color: #333b44;
            font-size: 12px;
            line-height: 16px;
        }
        .vm-details > div > div:has(> div.flex) > div.flex {
            justify-content: flex-start;
            align-items: baseline;
            flex-wrap: wrap;
            column-gap: 10px;
        }
        .vm-details > div > div:has(> div.flex) > div.flex > div {
            flex: 0 0 auto;
            width: auto;
        }
        .vm-details > div > div:has(> div.flex) > div:last-child {
            min-height: 0;
        }
        .vm-details > div > div:has(> div.flex) > div:last-child img {
            height: 22px;
            width: auto;
            vertical-align: bottom;
        }
        .vm-details :is(b, strong) {
            color: #25303a;
            font-weight: 600;
        }
        .result .vm-original-title {
            color: #17212b;
            font-size: 15px;
            font-weight: 700;
            line-height: 18px;
        }
        .result .vm-local-title {
            color: #555f6a;
            font-size: 12px;
            font-weight: 400;
            line-height: 15px;
        }
        .result .vm-series-suffix {
            font-weight: 400;
        }
        .vm-title-content > div:not(.vm-original-title, .vm-local-title) {
            font-size: 11px;
            line-height: 14px;
        }
        .vm-title-content > div:not(.vm-original-title, .vm-local-title) > span[style*="color"] {
            color: #2f6b49 !important;
            font-size: 11px !important;
        }
        .vm-title-content > div:not(.vm-original-title, .vm-local-title) > span[style*="color"] :is(b, strong) {
            font-weight: 600;
        }
        .vm-details .vm-release-slot {
            position: relative;
            height: 0;
            min-height: 0;
        }
        .vm-release-preview {
            position: absolute;
            inset: 0 0 auto;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: var(--vm-release-lines, 1);
            color: #4b5563;
            font-size: 12px;
            line-height: 16px;
            overflow: hidden;
            overflow-wrap: anywhere;
        }
        .vm-release-preview[hidden] {
            display: none;
        }
        .result tr.vm-poster-row {
            height: 1px;
        }
        .result tr.vm-poster-row > td {
            vertical-align: top;
        }
        .result tr.vm-poster-row > td:first-child > .vm-poster {
            width: var(--vm-poster-width);
            margin: 0;
            padding: 0;
        }
        .vm-subtitles .vm-poster img,
        .vm-subtitles :is(img.vm-category-badge, .vm-category-badge img) {
            display: block;
            width: var(--vm-poster-width);
            height: auto;
        }
        .result tr.vm-poster-row .vm-category-badge {
            display: none;
        }
    `;
    document.head.append(style);

    if (!AUTO_OPEN_DETAILS || !pending.size) return;

    const nearby = new Set();
    let openTimer = null;
    const observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
            if (isIntersecting && pending.has(target)) {
                nearby.add(target);
            } else {
                nearby.delete(target);
            }
        }
        if (openTimer === null) openNext();
    }, { rootMargin: `${window.innerHeight}px 0px` });

    function stopWatching(row) {
        if (!pending.delete(row)) return;
        nearby.delete(row);
        observer.unobserve(row);
        if (!pending.size) document.removeEventListener('click', skipManualOpen, true);
    }

    function skipManualOpen(event) {
        const trigger = event.target.closest('td[onclick]');
        if (trigger) stopWatching(trigger.parentElement);
    }

    function openNext() {
        openTimer = null;
        const row = nearby.values().next().value;
        if (!row) return;

        const titleCell = pending.get(row);
        stopWatching(row);
        openTimer = window.setTimeout(openNext, OPEN_INTERVAL_MS);
        titleCell.click();
    }

    document.addEventListener('click', skipManualOpen, true);
    for (const row of pending.keys()) observer.observe(row);
})();
