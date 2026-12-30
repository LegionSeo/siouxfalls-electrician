import canlessSchema from './guides/canless-vs-can-recessed-lighting.schema.json';
import flickerSchema from './guides/lights-flickering-in-house.schema.json';
import halfHouseSchema from './guides/half-my-house-has-no-power-sioux-falls.schema.json';
import inspectionSchema from './guides/home-electrical-inspection-sioux-falls.schema.json';
import outletSchema from './guides/outlet-not-working.schema.json';
import spaceHeaterSchema from './guides/space-heater-tripping-breaker-sioux-falls.schema.json';
import surgeSchema from './guides/is-whole-house-surge-protector-worth-it.schema.json';

export interface Guide {
  slug: string;
  /** Full <title>. Must include the city. */
  title: string;
  h1: string;
  description: string;
  /** One line for the guides index card. */
  summary: string;
  datePublished: string;
  dateLabel: string;
  /** WebPage dateModified. Outlet keeps the brief date when this is omitted. */
  dateModified?: string;
  /** Related guide shown after the post. */
  related?: { href: string; label: string };
  /** BlogPosting, FAQPage and BreadcrumbList nodes, placed in the head as written. */
  schema: Record<string, unknown>[];
}

export const guides: Guide[] = [
  {
    slug: 'outlet-not-working',
    title: 'Outlet Not Working? Sioux Falls Homeowner Guide',
    h1: 'Outlet Not Working? What to Check First in Sioux Falls',
    description:
      'Outlet not working in your Sioux Falls home? Check GFCIs, wall switches, and breakers in order, learn the winter causes, and know when to call (605) 250-4838.',
    summary: 'Check GFCIs, wall switches, and breakers in order, and know when a dead outlet needs an electrician.',
    datePublished: '2026-11-04',
    dateLabel: 'November 4, 2026',
    related: {
      href: '/guides/lights-flickering-in-house',
      label: 'what flickering lights mean',
    },
    schema: outletSchema as Record<string, unknown>[],
  },
  {
    slug: 'lights-flickering-in-house',
    title: 'Lights Flickering in Your House? Sioux Falls Guide',
    h1: 'Lights Flickering in Your House? What It Means in Sioux Falls',
    description:
      'Lights flickering in your Sioux Falls house? Check bulbs, dimmers, and big loads in order, learn the winter causes, and know when to call (605) 250-4838.',
    summary: 'Check bulbs, dimmers, and big loads in order, and know when flickering lights need an electrician.',
    datePublished: '2026-11-11',
    dateLabel: 'November 11, 2026',
    dateModified: '2026-11-11',
    related: {
      href: '/guides/outlet-not-working',
      label: 'what to check when an outlet is not working',
    },
    schema: flickerSchema as Record<string, unknown>[],
  },
  {
    slug: 'is-whole-house-surge-protector-worth-it',
    title: 'Is a Whole House Surge Protector Worth It? Sioux Falls',
    h1: 'Is a Whole House Surge Protector Worth It in Sioux Falls?',
    description:
      "Is a whole house surge protector worth it in Sioux Falls? What it covers, what it can't stop, when SD code requires one, and when to call (605) 250-4838.",
    summary: "What it covers, what it can't stop, and when South Dakota code already requires one.",
    datePublished: '2026-11-18',
    dateLabel: 'November 18, 2026',
    dateModified: '2026-11-18',
    schema: surgeSchema as Record<string, unknown>[],
  },
  {
    slug: 'canless-vs-can-recessed-lighting',
    title: 'Canless vs Can Recessed Lighting | Sioux Falls Guide',
    h1: 'Canless vs Can Recessed Lighting for Sioux Falls Homes',
    description:
      'Canless vs can recessed lighting in Sioux Falls: how each works, which fits your ceiling, why IC and airtight labels matter in winter, and (605) 250-4838.',
    summary: 'How canless and can recessed lights differ, which ceiling each one fits, and why IC and airtight labels matter in winter.',
    datePublished: '2026-12-09',
    dateLabel: 'December 9, 2026',
    dateModified: '2026-12-09',
    schema: canlessSchema as Record<string, unknown>[],
  },
  {
    slug: 'home-electrical-inspection-sioux-falls',
    title: 'Home Electrical Inspection: What It Covers | Sioux Falls',
    h1: 'Home Electrical Inspection in Sioux Falls: What It Covers and Who Does It',
    description:
      "Home electrical inspection in Sioux Falls: city permit inspections vs home inspectors vs an electrician's check, what gets looked at, and (605) 250-4838.",
    summary: "How a city permit inspection, a home inspector's check, and an electrician's look differ, and what each one covers.",
    datePublished: '2026-12-16',
    dateLabel: 'December 16, 2026',
    dateModified: '2026-12-16',
    schema: inspectionSchema as Record<string, unknown>[],
  },
  {
    slug: 'space-heater-tripping-breaker-sioux-falls',
    title: 'Space Heater Tripping Breaker? Sioux Falls Winter Guide',
    h1: 'Space Heater Tripping the Breaker? What to Check in Sioux Falls',
    description:
      'Space heater tripping the breaker in Sioux Falls? Why it happens, overload vs fault, safe steps to try, and when to call Sioux Falls Electricians.',
    summary: 'Why a space heater trips the breaker, how to tell overload from a fault, and when to call.',
    datePublished: '2026-12-23',
    dateLabel: 'December 23, 2026',
    dateModified: '2026-12-23',
    schema: spaceHeaterSchema as Record<string, unknown>[],
  },
  {
    slug: 'half-my-house-has-no-power-sioux-falls',
    title: 'Half My House Has No Power: Sioux Falls Safety Guide',
    h1: 'Half My House Has No Power? What to Do in Sioux Falls',
    description:
      'Half my house has no power in Sioux Falls: common causes, safe checks to make, and when to call your utility or an electrician first.',
    summary: 'Common causes of partial power loss, safe checks to make, and when to call your utility or an electrician.',
    datePublished: '2026-12-30',
    dateLabel: 'December 30, 2026',
    dateModified: '2026-12-30',
    schema: halfHouseSchema as Record<string, unknown>[],
  },
];
