export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS_META = {
  eyebrow: 'Got Questions?',
  headingPrefix: 'Frequently Asked ',
  headingHighlight: 'Questions',
  subtitle: 'Everything you need to know about our Melbourne removal services.',
};

export const FAQS: FAQItem[] = [
  {
    id: 'cost',
    question: 'How much do house movers in Melbourne actually cost?',
    answer:
      "Really depends on the job — size of the place, how far you're going, and what needs packing. We'll give you a proper house removal quote before anything's booked, not a rough guess.",
  },
  {
    id: 'affordable',
    question: 'Are you actually affordable, or just cheap on paper?',
    answer:
      'We keep pricing straightforward and quote it properly upfront. No add-on costs sprung on you halfway through the day.',
  },
  {
    id: 'coverage',
    question: 'What do your house moving services cover?',
    answer:
      "Loading, transport and unloading — that's the core of it. Packing and furniture disassembly can be added if you need them.",
  },
  {
    id: 'local-removals',
    question: 'Do you do local house removals too, not just big relocations?',
    answer:
      "Yep. It could be two streets over or clear across Melbourne. We scope it either way and work out what's needed for the move.",
  },
  {
    id: 'relocation-vs-shifting',
    question: 'Is house relocation different from house shifting?',
    answer:
      "Bit of overlap, honestly. Relocation tends to mean the whole process — planning, packing and settling in. Shifting's more about getting your stuff from A to B.",
  },
  {
    id: 'what-to-look-for',
    question: 'What should I actually look for in a house removal company?',
    answer:
      "A quote that's specific, not vague. Clear answers on insurance. And ideally, a crew that's worked your suburb before, not just moving in general.",
  },
  {
    id: 'pack-and-disassemble',
    question: 'Can you pack and disassemble furniture before the move?',
    answer:
      "Yes — beds, wardrobes, large tables and anything bulky. We'll take things apart where needed, so they're safer to move. Just flag it ahead of time, so we bring the right gear.",
  },
];
