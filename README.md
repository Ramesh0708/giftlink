# GiftLink

A shareable gift wishlist. Add products from Amazon, Flipkart, Myntra, and anywhere else, then send one link so friends can buy what you actually want — and claim a gift so nobody doubles up.

Amazon and Flipkart do **not** allow apps to sign in with your shopping password. GiftLink never asks for those. Instead, connect a **shared wishlist link** (Amazon: Wish List → Share → Anyone with the link) or paste product URLs. The list goes live when you add a gift.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints. Sharing and “I’ll get this” work on your machine via a local store in `.data/`.

## Deploy on Netlify

1. Push this folder to GitHub (or drag the **repo**, not only `dist`, into [Netlify](https://app.netlify.com)).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. `netlify.toml` is already set. Functions store published lists so friends on other phones can open `/w/your-id`.

After deploy:

1. Open your Netlify URL
2. Open **How to use** if you need the walkthrough
3. Create a wishlist and add a gift. It goes live on its own.
4. Tap **Share on WhatsApp**. Friends open `/s/...`.

Save the private edit link shown in the editor. It opens the list on any device. Don’t send that link to friends.

Occasion pages (`/diwali-gift-list` and the other lists linked from the home page) are prerendered so the HTML is not an empty shell. Diwali 2026 is 8 November.

## Amazon Associates

Amazon.in buy links include an Associates `tag`. The default tag is `giftlink0e-21`, so this works with no Netlify setting. Set `AMAZON_ASSOCIATE_TAG` to use a different tag. A blank or invalid value falls back to `giftlink0e-21`. GiftLink appends or keeps `tag=giftlink0e-21` when an Amazon.in URL is stored, displayed, or opened, without changing non-Amazon links or duplicating the `tag` parameter. Amazon.in and `amzn.in` links always get the GiftLink tag.

The home page has a **Curated Gift Ideas** section with three Amazon.in lists. Those product links use `https://www.amazon.in/dp/<ASIN>?tag=giftlink0e-21` and a “Check price on Amazon” button. GiftLink does not show static Amazon prices on that section.

In a function this is read with `Netlify.env.get("AMAZON_ASSOCIATE_TAG")`. The tag stays on the outbound Amazon.in `href` values; it is not shown as page copy.

## Flipkart, CueLinks, and EarnKaro

These stay off until you set Netlify environment variables. No code change is required.

- `FLIPKART_AFFILIATE_ID` — adds `affid` to Flipkart and fkrt.it buy links.
- `CUELINKS_CHANNEL_ID` — wraps outbound buy links with `https://linksredirect.com/?cid=…&source=linkkit&url=…`.
- `CUELINKS_PUB_ID` — same CueLinks wrap, using `pub_id` when you do not have a channel id.
- `EARNKARO_ID` plus `EARNKARO_WRAP_TEMPLATE` — wraps buy links only when you also provide the wrap URL. Use `{id}` and `{url}` in the template. EarnKaro Profit Links are normally made in their dashboard, so GiftLink does not guess a wrap URL.

If CueLinks is set, it wraps the already-tagged Amazon or Flipkart URL. Leave CueLinks unset if you want Amazon Associates clicks to go straight to Amazon.in.

## License

This project is licensed under the [MIT License](LICENSE).
