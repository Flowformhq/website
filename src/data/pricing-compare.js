// Competitor prices: lowest advertised per-month price (annual billing where offered),
// read from each provider's public pricing page on VERIFIED_AT. Update all entries together.
export const VERIFIED_AT = '2026-11-30';

export const VOLUMES = [100, 1000, 5000, 10000, 25000];

export const FLOWFORM = {
  freePerMonth: 50,
  payg: { usd: 19, credits: 10000, creditsPerSubmission: 5 },
  cloudPro: { usd: 29, limit: 25000 },
  signupUrl: 'https://api.flowformhq.com/admin/register',
  selfHostUrl: 'https://docs.flowformhq.com/guide/deployment.html',
};

const UNLIMITED = Number.POSITIVE_INFINITY;

export const SEGMENTS = {
  simple: {
    label: 'Simple forms',
    unit: 'submissions',
    description: 'Contact and lead forms posted to a form backend.',
    note: 'Web3Forms is not shown: its pricing page blocks automated checks, so its prices could not be re-verified on this date.',
    competitors: [
      {
        name: 'Formspree',
        url: 'https://formspree.io/plans',
        billing: 'annual',
        plans: [
          { name: 'Free', usd: 0, limit: 50 },
          { name: 'Personal', usd: 10, limit: 200 },
          { name: 'Professional', usd: 20, limit: 2000 },
          { name: 'Business', usd: 60, limit: 20000 },
        ],
      },
      {
        name: 'Basin',
        url: 'https://usebasin.com/pricing',
        billing: 'annual',
        plans: [
          { name: 'Free', usd: 0, limit: 50 },
          { name: 'Starter', usd: 12.5, limit: 250 },
          { name: 'Growth', usd: 24.17, limit: 1000 },
          { name: 'Pro', usd: 30.62, limit: 5000 },
          { name: 'Agency', usd: 81.25, limit: 25000 },
        ],
      },
      {
        name: 'Formcarry',
        url: 'https://formcarry.com/pricing',
        billing: 'annual',
        plans: [
          { name: 'Baby', usd: 0, limit: 50 },
          { name: 'Starter', usd: 5, limit: 500 },
          { name: 'Basic', usd: 15, limit: 2000 },
          { name: 'Premium', usd: 80, limit: 30000 },
        ],
      },
      {
        name: 'FormKeep',
        url: 'https://formkeep.com/features/pricing',
        billing: 'monthly',
        plans: [
          { name: 'Free', usd: 0, limit: 50 },
          { name: 'Essential', usd: 4.99, limit: 1000 },
          { name: 'Professional', usd: 19.5, limit: 10000 },
          { name: 'Premium', usd: 59, limit: 100000 },
        ],
      },
      {
        name: 'Forminit (Getform)',
        url: 'https://forminit.com/pricing/',
        billing: 'annual',
        plans: [
          { name: 'Free', usd: 0, limit: 100 },
          { name: 'Pro', usd: 15.83, limit: 5000 },
          { name: 'Business', usd: 49.5, limit: 50000 },
        ],
      },
    ],
  },
  complex: {
    label: 'Complex forms',
    unit: 'responses',
    description: 'Multi-step forms with conditional logic and stored responses.',
    note: 'Tally, Fillout, Paperform and OpnForm include conditional logic on their free plans, which carry the vendor\'s branding. Jotform\'s pricing page does not state which plans include conditional logic. Formstack is excluded because its limits are per form, not per month.',
    competitors: [
      {
        name: 'Typeform',
        url: 'https://www.typeform.com/pricing/',
        billing: 'annual',
        plans: [
          { name: 'Basic', usd: 28, limit: 100 },
          { name: 'Plus', usd: 56, limit: 1000 },
          { name: 'Business', usd: 91, limit: 10000 },
        ],
      },
      {
        name: 'Jotform',
        url: 'https://www.jotform.com/pricing/',
        billing: 'annual',
        plans: [
          { name: 'Starter', usd: 0, limit: 100 },
          { name: 'Bronze', usd: 34, limit: 1000 },
          { name: 'Silver', usd: 39, limit: 2500 },
          { name: 'Gold', usd: 99, limit: 10000 },
        ],
      },
      {
        name: 'Fillout',
        url: 'https://www.fillout.com/pricing',
        billing: 'annual',
        plans: [
          { name: 'Free', usd: 0, limit: 1000 },
          { name: 'Starter', usd: 15, limit: 2000 },
          { name: 'Pro', usd: 40, limit: 5000 },
          { name: 'Business', usd: 75, limit: UNLIMITED },
        ],
      },
      {
        name: 'Paperform',
        url: 'https://paperform.com/pricing/',
        billing: 'annual',
        plans: [
          { name: 'Free', usd: 0, limit: 30 },
          { name: 'Pro', usd: 49, limit: UNLIMITED },
        ],
      },
      {
        name: 'Tally',
        url: 'https://tally.so/pricing',
        billing: 'free',
        plans: [{ name: 'Free', usd: 0, limit: UNLIMITED }],
      },
      {
        name: 'OpnForm',
        url: 'https://opnform.com/pricing',
        billing: 'free',
        plans: [{ name: 'Free', usd: 0, limit: UNLIMITED }],
      },
    ],
  },
};

export function flowformCloudPrice(volume) {
  const billable = Math.max(0, volume - FLOWFORM.freePerMonth);
  if (billable === 0) {
    return { usd: 0, plan: 'Free tier' };
  }
  const { usd, credits, creditsPerSubmission } = FLOWFORM.payg;
  const payg = (billable * creditsPerSubmission * usd) / credits;
  const pro = volume <= FLOWFORM.cloudPro.limit ? FLOWFORM.cloudPro.usd : null;
  if (pro !== null && pro <= payg) {
    return { usd: pro, plan: 'Cloud Pro' };
  }
  return { usd: payg, plan: 'Pay-as-you-go credits' };
}

export function competitorPrice(competitor, volume) {
  const plan = competitor.plans
    .filter((p) => p.limit >= volume)
    .sort((a, b) => a.usd - b.usd)[0];
  return plan ? { usd: plan.usd, plan: plan.name, limit: plan.limit } : null;
}

export function formatUsd(usd) {
  if (usd === 0) return '$0';
  const decimals = Number.isInteger(usd) ? 0 : 2;
  return '$' + usd.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function formatVolume(volume) {
  return volume >= 1000 ? `${volume / 1000}K` : String(volume);
}

function formatLimit(limit) {
  return limit === UNLIMITED ? 'unlimited (fair use)' : `${limit.toLocaleString('en-US')}/mo`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildComparison(segmentKey, volume) {
  const segment = SEGMENTS[segmentKey];
  const flowform = flowformCloudPrice(volume);
  const priced = [];
  const custom = [];

  for (const competitor of segment.competitors) {
    const price = competitorPrice(competitor, volume);
    if (price) {
      priced.push({ ...competitor, ...price });
    } else {
      custom.push(competitor);
    }
  }

  priced.sort((a, b) => b.usd - a.usd);
  const prices = priced.map((c) => c.usd);
  const max = Math.max(flowform.usd, ...prices, 1);
  const mostExpensive = priced[0] ?? null;
  const cheapest = priced[priced.length - 1] ?? null;
  const average = prices.length ? prices.reduce((sum, p) => sum + p, 0) / prices.length : 0;

  return {
    segment,
    volume,
    flowform,
    priced,
    custom,
    max,
    stats: {
      cheaperThan: priced.filter((c) => c.usd > flowform.usd).length,
      compared: priced.length,
      maxSaving: mostExpensive && mostExpensive.usd > flowform.usd
        ? { name: mostExpensive.name, pct: Math.round(((mostExpensive.usd - flowform.usd) / mostExpensive.usd) * 100) }
        : null,
      average,
      cheapest,
    },
  };
}

function differenceLabel(competitorUsd, flowformUsd) {
  if (competitorUsd === flowformUsd) return 'Same price';
  if (competitorUsd > flowformUsd) {
    return `${Math.round(((competitorUsd - flowformUsd) / competitorUsd) * 100)}% cheaper`;
  }
  return `${formatUsd(Math.round((flowformUsd - competitorUsd) * 100) / 100)} more`;
}

function barRow({ name, sub, usd, max, kind, tooltip }) {
  const pct = usd === 0 ? 0 : Math.max(1.5, (usd / max) * 100);
  const barClass = {
    competitor: 'bg-gray-500',
    flowform: 'bg-indigo-600 dark:bg-cyan-500',
    selfhost: 'ffpc-stripes text-indigo-600 dark:text-cyan-500',
  }[kind];
  const nameClass = kind === 'competitor'
    ? 'text-gray-700 dark:text-gray-300'
    : 'font-semibold text-gray-900 dark:text-white';

  return `<li class="ffpc-row grid grid-cols-[1fr_auto] sm:grid-cols-[minmax(7rem,9.5rem)_1fr_4.5rem] items-center gap-x-3 gap-y-1 rounded-md px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500" tabindex="0" data-tooltip="${escapeHtml(tooltip)}">
    <div class="min-w-0">
      <div class="truncate text-sm ${nameClass}">${escapeHtml(name)}</div>
      <div class="truncate text-xs text-gray-500 dark:text-gray-400">${escapeHtml(sub)}</div>
    </div>
    <div class="col-span-2 order-last sm:order-none sm:col-span-1 h-3 rounded-r bg-gray-100 dark:bg-gray-800" aria-hidden="true">
      <div class="h-3 rounded-r ${barClass}" style="width:${pct.toFixed(2)}%"></div>
    </div>
    <div class="text-right text-sm tabular-nums font-semibold text-gray-900 dark:text-white">${escapeHtml(formatUsd(Math.round(usd * 100) / 100))}</div>
  </li>`;
}

export function renderComparison(segmentKey, volume) {
  const c = buildComparison(segmentKey, volume);
  const unit = c.segment.unit;
  const volumeText = c.volume.toLocaleString('en-US');
  const ffUsd = Math.round(c.flowform.usd * 100) / 100;
  const paygMonths = c.flowform.plan === 'Pay-as-you-go credits'
    ? Math.floor(FLOWFORM.payg.usd / c.flowform.usd)
    : 0;

  const rows = [
    ...c.priced.map((comp) => barRow({
      name: comp.name,
      sub: comp.plan,
      usd: comp.usd,
      max: c.max,
      kind: 'competitor',
      tooltip: `${comp.name} ${comp.plan}: ${formatUsd(comp.usd)}/mo, includes ${formatLimit(comp.limit)}, ${comp.usd === 0 ? 'free plan' : comp.billing === 'annual' ? 'billed annually' : 'billed monthly'}`,
    })),
    barRow({
      name: 'FlowForm Cloud',
      sub: c.flowform.plan,
      usd: c.flowform.usd,
      max: c.max,
      kind: 'flowform',
      tooltip: `FlowForm Cloud: ${formatUsd(ffUsd)}/mo at ${volumeText} ${unit} (${c.flowform.plan}${paygMonths ? `: one ${formatUsd(FLOWFORM.payg.usd)} pack of ${FLOWFORM.payg.credits.toLocaleString('en-US')} credits lasts about ${paygMonths} months at this volume` : ''})`,
    }),
    barRow({
      name: 'FlowForm self-host',
      sub: 'AGPLv3, no quotas',
      usd: 0,
      max: c.max,
      kind: 'selfhost',
      tooltip: 'FlowForm self-hosted: $0 licence, no submission limits; you pay your own hosting',
    }),
  ].join('');

  const segmentNote = c.segment.note
    ? `<p class="mt-2 text-xs text-gray-500 dark:text-gray-400">${escapeHtml(c.segment.note)}</p>`
    : '';
  const customNote = c.custom.length
    ? `<p class="mt-2 text-xs text-gray-500 dark:text-gray-400">No public plan covers ${volumeText} ${unit}/mo (custom pricing): ${c.custom.map((x) => escapeHtml(x.name)).join(', ')}.</p>`
    : '';

  const s = c.stats;
  const statTiles = [
    { num: `${s.cheaperThan} of ${s.compared}`, label: 'competitors cost more than FlowForm Cloud' },
    {
      num: s.maxSaving ? `${s.maxSaving.pct}%` : '—',
      label: s.maxSaving ? `saving vs ${escapeHtml(s.maxSaving.name)}` : 'no competitor costs more',
    },
    { num: formatUsd(Math.round(s.average * 100) / 100), label: 'average competitor price/mo' },
  ].map((t) => `<div class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 px-4 py-3 text-center">
      <div class="text-2xl font-extrabold tabular-nums text-gray-900 dark:text-white">${t.num}</div>
      <div class="mt-1 text-xs text-gray-600 dark:text-gray-400">${t.label}</div>
    </div>`).join('');

  const tableRows = c.priced.map((comp) => `<tr class="border-t border-gray-100 dark:border-gray-800">
      <td class="py-2 pr-3 text-gray-800 dark:text-gray-200"><a class="hover:underline" href="${escapeHtml(comp.url)}" target="_blank" rel="noopener nofollow">${escapeHtml(comp.name)}</a> <span class="text-gray-500 dark:text-gray-400">${escapeHtml(comp.plan)}</span></td>
      <td class="py-2 pr-3 tabular-nums text-gray-800 dark:text-gray-200">${escapeHtml(formatUsd(comp.usd))}</td>
      <td class="hidden sm:table-cell py-2 pr-3 tabular-nums font-semibold text-indigo-700 dark:text-cyan-400">${escapeHtml(formatUsd(ffUsd))}</td>
      <td class="py-2 tabular-nums ${comp.usd >= ffUsd ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-400'}">${escapeHtml(differenceLabel(comp.usd, ffUsd))}</td>
    </tr>`).join('');

  return `<div class="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
    <div>
      <h3 class="sr-only">Monthly price at ${volumeText} ${unit} per month</h3>
      <ul class="space-y-1.5" aria-label="Monthly price at ${volumeText} ${unit} per month">${rows}</ul>
      ${customNote}
      ${segmentNote}
    </div>
    <div class="flex flex-col gap-3">
      ${statTiles}
    </div>
  </div>
  <div class="mt-6 flex flex-col items-start gap-3 rounded-xl border border-indigo-200 dark:border-cyan-900 bg-indigo-50/60 dark:bg-cyan-950/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
    <p class="text-sm text-gray-800 dark:text-gray-200">Handle <strong>${volumeText}</strong> ${unit}/month on FlowForm Cloud for <strong>${escapeHtml(formatUsd(ffUsd))}</strong>${c.flowform.plan === 'Pay-as-you-go credits' ? ` (credits bought in ${escapeHtml(formatUsd(FLOWFORM.payg.usd))} packs that never expire)` : ''}, or self-host for <strong>$0</strong>.</p>
    <a href="${FLOWFORM.signupUrl}" target="_blank" rel="noopener" class="shrink-0 rounded-lg bg-indigo-600 dark:bg-cyan-500 dark:text-gray-950 dark:hover:bg-cyan-400 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition">Start free →</a>
  </div>
  <div class="mt-6 overflow-x-auto">
    <table class="w-full text-left text-sm">
      <caption class="sr-only">Competitor monthly prices at ${volumeText} ${unit} per month compared with FlowForm Cloud</caption>
      <thead class="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
        <tr><th scope="col" class="py-2 pr-3 font-semibold">Provider (plan)</th><th scope="col" class="py-2 pr-3 font-semibold">Price at ${escapeHtml(formatVolume(c.volume))}/mo</th><th scope="col" class="hidden sm:table-cell py-2 pr-3 font-semibold">FlowForm Cloud</th><th scope="col" class="py-2 font-semibold">FlowForm Cloud is</th></tr>
      </thead>
      <tbody>${tableRows}</tbody>
    </table>
  </div>`;
}
