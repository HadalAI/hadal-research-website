/**
 * Lab content — the single source for the public research pages.
 * Everything here is authored, not scraped: programme status and publications.
 */

export type Status = 'ACTIVE' | 'PUBLISHED' | 'PLANNED' | 'IN PREPARATION';

export type Program = {
  id: string;
  slug: string;
  title: string;
  status: Status;
  lead: string;
  summary: string;
  approach: string[];
  outputs?: { label: string; href: string; external?: boolean }[];
};

export const PROGRAMS: Program[] = [
  {
    id: '01',
    slug: 'long-context',
    title: 'Long-context behaviour',
    status: 'PUBLISHED',
    lead: 'When a model mis-indexes a list, what exactly did it get wrong?',
    summary:
      'Long-context failures are usually reported as one aggregate score. We isolate a single variable at a time on paired items, holding the item and the ordinal fixed, so a difference between two prompts can only come from the thing we changed. The result so far is a paired test of anchor direction at the midpoint of a list, where the two questions differ by one word.',
    approach: [
      'Design contrasts where one word — or one template — is the only difference between two otherwise identical prompts.',
      'Fix the practical margin before the run, then report sign and size as separate claims.',
      'Publish the analysis path with no third-party dependencies, so every interval can be regenerated from the raw records.',
    ],
    outputs: [
      {
        label: 'Changing One Word — paper (v6, Oct 2026)',
        href: '/blog/changing-one-word',
      },
    ],
  },
  {
    id: '02',
    slug: 'measurement',
    title: 'Measurement',
    status: 'PUBLISHED',
    lead: 'What would make a small-model result worth believing?',
    summary:
      'A tool-use score is reported as accuracy over function names and arguments, and those arguments are usually short identifiers. When the argument is a document instead, what gets measured stops being the model: rendering 1,762 real files through the XML tool-call framing and parsing them back with five implementations moves the reported number between 99.8% and 0.9%, with no model in the loop. The same question applies to every vocabulary we use to report an effect.',
    approach: [
      'Grade by executing the call and inspecting the result, not by matching its text.',
      'State the parser, the framing rule and the decoding settings next to every number, because they are part of the measurement.',
      'Ship the predictions and the harness, so a reader can recompute the score instead of trusting it.',
    ],
    outputs: [
      {
        label: 'Framing Newlines — paper (Nov 2026)',
        href: '/blog/framing-newlines',
      },
    ],
  },
  {
    id: '03',
    slug: 'cache-economics',
    title: 'Cache economics at small budgets',
    status: 'PUBLISHED',
    lead: 'When a cache holds eight slots, what is actually worth keeping?',
    summary:
      'KV-cache eviction is tuned at a few hundred tokens, where a policy has room to rank content. Below a hundred slots the arithmetic changes: every protected position is content you do not keep. We swept the protection fraction from 0 to 50% across capacities of 8 to 256 tokens on two sub-1B models and found the protection-dominates result strengthens rather than breaks at the small end — and that the whole effect, at sixteen slots or fewer, is the retention of one token. The remaining loss at tiny caches is query information that no prefill scorer has.',
    approach: [
      'Measure at the operating point a device actually has, not the one a benchmark happens to use.',
      'Verify the harness against independent forward paths before measuring a difference, and report that check alongside the result.',
      'Separate what a rule claims from what it does: a fraction and an absolute count are different interventions once the budget is small.',
    ],
    outputs: [
      {
        label: 'One Slot Is All You Need — paper (Nov 2026)',
        href: '/blog/one-slot',
      },
    ],
  },
  
  {
    id: '04',
    slug: 'prefix-cache-attribution',
    title: 'Prompt-cache attribution in agent histories',
    status: 'PUBLISHED',
    lead: 'When two changes in a transcript both break the prefix cache, which one is doing the damage?',
    summary:
      'A four-arm replay holds decoded argument values and document payload bytes fixed while reordering an earlier tool schema, a later historical call, or both. The predicted masking reproduces in a local CPU engine; two archived coding corpora show no late call exposure, while 8 of 96 retrieval traces show strict masking. The study met its mechanism gate and missed its archive exposure gate.',
    approach: [
      'Keep the payload fixed and vary one serialization decision per arm.',
      'Pair offline token-ID predictions with physical cache counters from a loopback engine.',
      'Report the null primary result and the exposure gate that was not met.',
    ],
    outputs: [
      {
        label: 'Same Call, Colder Cache — paper (v2, Dec 2026)',
        href: '/blog/same-call-colder-cache',
      },
    ],
  },
];

export type Publication = {
  slug: string;
  title: string;
  authors: string;
  date: string;
  displayDate: string;
  version: string;
  venue: string;
  status: string;
  abstract: string;
  bibtex: string;
  links: { label: string; href: string; external?: boolean }[];
};

export const PUBLICATIONS: Publication[] = [
  {
    slug: 'same-call-colder-cache',
    title: 'Same Call, Colder Cache: paired diagnosis of masked prompt-cache loss in agent histories',
    authors: 'Hadal Research',
    date: '2026-12-17',
    displayDate: '17 DECEMBER 2026',
    version: 'v2',
    venue: 'PREPRINT · NOT PEER REVIEWED',
    status: 'PUBLISHED',
    abstract:
      'When an earlier change already breaks a prompt’s exact token prefix, a second change later in the transcript can appear harmless in an aggregate cache metric. We test a paired diagnostic for tool-using agents: preserve both representations, reorder a tool schema only, reorder a historical call only, and reorder both. Decoded argument values and document payload bytes stay fixed. The predicted masking is reproduced in a local CPU inference engine. In the planned benchmark replay, the selected call arguments in both coding-agent collections were already sorted; re-sorting them caused no additional call loss. An exploratory reversal control shows the archive replay was sensitive to reordered calls. In a separate retrieval archive, eight of 96 selected traces exhibit strict masking under the applied sorting intervention across all three templates. The result is a replay method for diagnosing masked loss, with a negative finding about what two archived datasets can tell us. It does not estimate the frequency or cost of these rewrites in production.',
    bibtex:
      '@misc{hadalresearch2026samecall, title = {Same Call, Colder Cache: paired diagnosis of masked prompt-cache loss in agent histories}, author = {Hadal Research}, year = {2026}, note = {Preprint, v2. Not peer reviewed.}, url = {https://hadal.run/blog/same-call-colder-cache}}',
    links: [
      { label: 'Read on the blog', href: '/blog/same-call-colder-cache' },
      { label: 'Paper (PDF)', href: '/papers/same-call-colder-cache.pdf' },
      {
        label: 'Code & reproduction bundle',
        href: '/papers/same-call-colder-cache-reproduction.zip',
      },
    ],
  },
  {
    slug: 'one-slot',
    title: 'One Slot Is All You Need: structural protection in tiny KV caches',
    authors: 'Kyssta',
    date: '2026-11-26',
    displayDate: '26 NOVEMBER 2026',
    version: 'v1',
    venue: 'PREPRINT \u00b7 NOT PEER REVIEWED',
    status: 'PUBLISHED',
    abstract:
      'KV-cache eviction is tuned where caches hold hundreds of tokens, yet sub-1B on-device models often afford fewer than a hundred. A 2026 study reports that reserving a fixed fraction of the cache at the prompt boundaries \u2014 structural protection \u2014 makes the scoring policy nearly irrelevant, and recommends 10% per side; that sweep used a single capacity, C = 256, and its four-slot floor leaves no content at C = 8. We sweep protection 0\u201350% at C = 8\u2013256 across six eviction policies on Qwen2.5-0.5B and SmolLM2-360M with a slicing harness exact to 2.5 \u00d7 10\u207b\u2075 nats throughout. The law does not break: protection gains +5.78 nats/token for LRU at C = 8 versus +2.37 at C = 256, and policy spread compresses 13.9\u00d7. The mechanism is one token: position 0 carries 37% of answer attention, and one reserved slot per side recovers 76% of the eviction damage. What transfers is an absolute count, not a fraction; the remaining gap is query information eviction never sees.',
    bibtex:
      '@misc{kyssta2026oneslot, title = {One Slot Is All You Need: Structural Protection in Tiny KV Caches}, author = {Kyssta}, year = {2026}, note = {Preprint. Not peer reviewed.}, url = {https://hadal.run/blog/one-slot}}',
    links: [
      { label: 'Read on the blog', href: '/blog/one-slot' },
      { label: 'Paper (PDF)', href: '/papers/one-slot-tiny-kv-cache.pdf' },
      {
        label: 'Code & raw records',
        href: '/papers/one-slot-tiny-kv-cache-supplementary.zip',
      },
    ],
  },
  {
    slug: 'framing-newlines',
    title: 'Framing Newlines: how tool-call parsers rewrite the files agents write',
    authors: 'Kyssta',
    date: '2026-11-15',
    displayDate: '15 NOVEMBER 2026',
    version: 'v1',
    venue: 'PREPRINT \u00b7 NOT PEER REVIEWED',
    status: 'PUBLISHED',
    abstract:
      'Every open-weights agent model that emits tool calls in the Qwen/LFM3 XML framing writes each parameter value between one newline on either side. We rendered 1,762 real files as write_file calls and parsed them back with five parser implementations found in shipped code. Parsed by frame the format is invertible: 1,759 of 1,762 files return byte-identical, and the three failures contain the unescaped terminator. Parsed with .strip(), 15 survive. On a benchmark that grades file contents, a perfect model therefore scores 0.9% under the dominant client-side parser and 99.8% under the rule the reference server implementation uses \u2014 a 99-point swing with no model in the loop.',
    bibtex:
      '@misc{kyssta2026framingnewlines, title = {Framing Newlines: how tool-call parsers rewrite the files agents write}, author = {Kyssta}, year = {2026}, note = {Preprint. Not peer reviewed.}, url = {https://hadal.run/blog/framing-newlines}}',
    links: [
      { label: 'Read on the blog', href: '/blog/framing-newlines' },
      { label: 'Paper (PDF)', href: '/papers/framing-newlines.pdf?v=2' },
      {
        label: 'Code & records',
        href: 'https://github.com/HadalAI/hadal1/tree/main/experiments',
        external: true,
      },
    ],
  },
  {
    slug: 'changing-one-word',
    title: 'Changing One Word: a paired test of anchor direction in list indexing',
    authors: 'Kyssta',
    date: '2026-10-27',
    displayDate: '27 OCTOBER 2026',
    version: 'v6',
    venue: 'PREPRINT · NOT PEER REVIEWED',
    status: 'PUBLISHED',
    bibtex:
      '@misc{kyssta2026changingoneword, title = {Changing One Word: a paired test of anchor direction in list indexing}, author = {Kyssta}, year = {2026}, note = {Preprint, v6. Not peer reviewed.}, url = {https://github.com/okyssta/llm-midpoint-anchor-study}}',
    abstract:
      'For an odd-length list, the middle item can be requested two ways that name the same item at the same ordinal: “5th position from the beginning” and “5th position from the end”. Only the anchor word differs. On Qwen2.5-1.5B-Instruct with 9-item lists, the backward wording reduces accuracy by 33.3 percentage points (paired difference −33.3 pp, 95% CI [−51.2, −11.6], exact McNemar p = 0.00781), and the estimated effect differs between the two question templates tested. The reduction is established; the pre-specified 15-point practical margin is not cleared.',
    links: [
      { label: 'Read on the blog', href: '/blog/changing-one-word' },
      {
        label: 'Paper (PDF)',
        href: 'https://github.com/okyssta/llm-midpoint-anchor-study/blob/main/paper/anchor_word_v6.pdf',
        external: true,
      },
      {
        label: 'Code & records',
        href: 'https://github.com/okyssta/llm-midpoint-anchor-study',
        external: true,
      },
    ],
  },
];

export function programBySlug(slug: string) {
  return PROGRAMS.find((p) => p.slug === slug);
}
