export function withTrailingSlash(path) {
  const value = String(path || '/')
  if (value === '/') return '/'
  return value.endsWith('/') ? value : `${value}/`
}

export const landings = [
  {
    path: '/diwali-gift-list',
    nav: 'Diwali gift list',
    badge: '8 Nov',
    startKey: 'diwali',
    title: 'Diwali gift list — share what you actually want | GiftLink',
    description:
      'Make a Diwali gift list from Amazon and Flipkart, then share one WhatsApp link. Friends claim a gift so the family doesn’t double up.',
    eyebrow: 'Diwali is 8 Nov 2026',
    h1: 'A Diwali gift list your family can actually use',
    lede: 'Diwali is 8 Nov 2026. Put the sweets, the diyas, and the one thing you really want on a list, then send it on WhatsApp.',
    points: [
      {
        h: 'Paste the product, not a hint',
        p: 'Copy a link from Amazon.in or Flipkart. GiftLink reads the name when the shop allows it. If the shop blocks the page, you still get a title from the link and can fix the price yourself.',
      },
      {
        h: 'One WhatsApp message for the whole family',
        p: 'The list goes live when you add the first gift. The message tells people to tap “I’ll get this” before they buy, so two cousins don’t arrive with the same box.',
      },
      {
        h: 'You don’t see who claimed it',
        p: 'Everyone else only sees that a gift is taken. The person who claimed it can undo it from their own phone.',
      },
    ],
    faqs: [
      {
        q: 'How do I create a Diwali wishlist with links?',
        a: 'Start a Diwali list, paste Amazon.in or Flipkart product links, then share the WhatsApp URL. Friends open that link — they never need your shopping password.',
      },
      {
        q: 'Can relatives claim a gift without spoiling the surprise?',
        a: 'Yes. The public list shows Claimed, not the buyer’s name. You only see that the gift is taken.',
      },
    ],
  },
  {
    path: '/wedding-registry-india',
    nav: 'Wedding registry',
    badge: 'India',
    startKey: 'wedding',
    title: 'Wedding registry India — Amazon wedding registry alternative | GiftLink',
    description:
      'Build an Indian wedding registry from Amazon, Flipkart, and any other shop. Share one WhatsApp link instead of a spreadsheet or a single-store registry.',
    eyebrow: 'Wedding gifts in India',
    h1: 'A wedding registry that works on WhatsApp',
    lede: 'Guests in India don’t all shop in one store. A GiftLink registry is a list of real products from Amazon, Flipkart, or anywhere else, with one link for the family group.',
    points: [
      {
        h: 'Mix shops on one list',
        p: 'Home appliances, a sari, a travel fund note — add each as its own gift. Price and photo can be filled in when a shop won’t share them.',
      },
      {
        h: 'Guests claim before they buy',
        p: 'The public list shows which gifts are still open. It does not show the guest’s name to the rest of the group.',
      },
      {
        h: 'Keep editing from any phone',
        p: 'Save the private edit link. The WhatsApp link is only for guests.',
      },
    ],
    faqs: [
      {
        q: 'Is this an Amazon wedding registry for India?',
        a: 'You can add Amazon.in gifts, and Flipkart or any other shop on the same list. GiftLink never asks for your Amazon password. Guests buy on the shop you linked.',
      },
      {
        q: 'How do wedding guests open the registry?',
        a: 'Send one WhatsApp link. Guests open it on their phone, claim a gift, and buy it from the product link.',
      },
    ],
  },
  {
    path: '/birthday-wishlist',
    nav: 'Birthday wishlist',
    badge: '',
    startKey: 'birthday',
    title: 'Birthday wishlist you can share on WhatsApp | GiftLink',
    description:
      'Create a birthday wishlist with gift links, share it on WhatsApp, and let friends claim a gift so the party doesn’t get three of the same thing.',
    eyebrow: 'Birthdays',
    h1: 'A birthday wishlist without the guessing',
    lede: 'Send a list instead of “anything is fine”. Friends open one link, pick a gift, and buy it themselves.',
    points: [
      {
        h: 'Add what you want',
        p: 'Paste product links. Mark the one you’d love most. Leave a note for size or colour.',
      },
      {
        h: 'Share it once',
        p: 'WhatsApp gets a short message and the link. The chat preview can show the occasion and the gifts.',
      },
      {
        h: 'Claims stay quiet',
        p: 'People see that a gift is taken. They don’t see who is bringing it, so the surprise can stay a surprise.',
      },
    ],
    faqs: [
      {
        q: 'How do I create a birthday wishlist with links?',
        a: 'Start a birthday list, paste product URLs from Amazon, Flipkart, Myntra, or any shop, then share one WhatsApp link.',
      },
      {
        q: 'Do friends need an account?',
        a: 'No. They open the shared link, type their name, and tap I’ll get this.',
      },
    ],
  },
  {
    path: '/baby-shower-registry',
    nav: 'Baby shower',
    badge: '',
    startKey: 'baby',
    title: 'Baby shower registry to share on WhatsApp | GiftLink',
    description:
      'Make a baby shower registry from any shop and share it with family. Friends claim a gift so you don’t receive the same thing twice.',
    eyebrow: 'Baby shower',
    h1: 'A baby shower registry for more than one shop',
    lede: 'Clothes, a crib sheet, a book. Put them on one list even if they come from different stores, then send the link to the people who asked what to bring.',
    points: [
      {
        h: 'Notes do the explaining',
        p: 'Add size, colour, or “we already have a pram” on the gift. The product link is there when they’re ready to buy.',
      },
      {
        h: 'The list is live as soon as you add a gift',
        p: 'There isn’t a separate publish step. Share on WhatsApp when the first item is saved.',
      },
      {
        h: 'Make your own after you claim one',
        p: 'Someone who opens a shared list can start their own GiftLink from that page.',
      },
    ],
    faqs: [
      {
        q: 'Can a baby shower list mix Amazon and other shops?',
        a: 'Yes. Each gift keeps its own product link, so guests buy from the store you chose.',
      },
      {
        q: 'How do I stop duplicate baby gifts?',
        a: 'Guests tap I’ll get this before they buy. Everyone else sees that the gift is claimed.',
      },
    ],
  },
  {
    path: '/housewarming-gift-list',
    nav: 'Housewarming',
    badge: '',
    startKey: 'housewarming',
    title: 'Housewarming gift list for a new home | GiftLink',
    description:
      'Share a housewarming gift list for the new flat. Friends claim a gift from Amazon, Flipkart, or any other link you add.',
    eyebrow: 'New home',
    h1: 'A housewarming gift list for the new place',
    lede: 'The group chat asks what the flat still needs. Answer with a list: a lamp, a pan, a plant. People claim one so the house doesn’t fill up with three kettles.',
    points: [
      {
        h: 'Say what the home is missing',
        p: 'Each gift has a name, a price if you know it, and a link. A note can say which room it’s for.',
      },
      {
        h: 'Share after griha pravesh, or before',
        p: 'The same list works for a small puja at home or a weekend with friends. One WhatsApp link covers both.',
      },
      {
        h: 'Edit it from another phone',
        p: 'The private edit link opens the list on any device. Don’t forward that one.',
      },
    ],
    faqs: [
      {
        q: 'What should go on a housewarming gift list?',
        a: 'Everyday things the new home still needs: a lamp, cookware, storage, a plant. Add the exact product link so guests don’t guess the size or colour.',
      },
    ],
  },
  {
    path: '/secret-santa-india',
    nav: 'Secret Santa',
    badge: 'India',
    startKey: 'santa',
    title: 'Secret Santa India — share a wishlist, hide the buyer | GiftLink',
    description:
      'Run Secret Santa in India with a wishlist. Friends claim a gift without the group seeing who is buying it.',
    eyebrow: 'Secret Santa',
    h1: 'Secret Santa, without spoiling who is buying',
    lede: 'Office and family Secret Santas fall apart when everyone can see the shopping list and the names. GiftLink shows the gifts and hides the buyer.',
    points: [
      {
        h: 'Each person can share a list',
        p: 'Or one list can hold the ideas for the person you’re buying for. Add a budget in the note at the top.',
      },
      {
        h: '“I’ll get this” is private',
        p: 'The rest of the group only sees “Claimed”. The buyer can unclaim from the phone they used.',
      },
      {
        h: 'Works with the shops you already use',
        p: 'Amazon.in, Flipkart, or a link from any other store. If the product page won’t load, type the name from the link.',
      },
    ],
    faqs: [
      {
        q: 'How does Secret Santa stay secret on GiftLink?',
        a: 'The public list shows which gifts are claimed. It does not show who claimed them. Share each person’s list in the Secret Santa chat.',
      },
      {
        q: 'Can we set a Secret Santa budget?',
        a: 'Yes. Put the budget in the note at the top of the list, and add gifts that fit it.',
      },
    ],
  },
  {
    path: '/share-amazon-wishlist',
    nav: 'Share an Amazon list',
    badge: 'Amazon.in',
    startKey: 'amazon',
    title: 'Share an Amazon wishlist on WhatsApp | GiftLink',
    description:
      'Turn Amazon.in product links into a wishlist you can share. Friends claim a gift without signing in to your Amazon account.',
    eyebrow: 'Amazon.in',
    h1: 'Share an Amazon wishlist without sharing your account',
    lede: 'Amazon wishlists are awkward to send, and GiftLink never asks for your Amazon password. Paste product links, or a shared Amazon list link, and send one GiftLink URL.',
    points: [
      {
        h: 'Paste a product link',
        p: 'An amazon.in /dp/ link is enough. GiftLink keeps the title and photo when Amazon includes them, and leaves the price blank when the page hides it.',
      },
      {
        h: 'Or connect a shared list',
        p: 'In Amazon, open the wish list, choose Share, and copy the link that anyone can open. GiftLink can pull those items in. It cannot sign in as you.',
      },
      {
        h: 'Friends buy on Amazon',
        p: 'The public list has a buy link for each gift. Amazon.in links include the GiftLink Associates tag when the gift is saved, shown, and opened.',
      },
    ],
    faqs: [
      {
        q: 'How do I share gift links from Amazon on WhatsApp?',
        a: 'Paste each Amazon.in product link into GiftLink, or import a shared Amazon wishlist, then send the GiftLink URL. Friends buy on Amazon from that page.',
      },
    ],
  },
]
