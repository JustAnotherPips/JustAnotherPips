# Listing drafts

When a seller changes the price of an item, the Facebook and Discord drafts should agree. When the item sells, neither draft should invite another offer.

This small JavaScript example runs in the browser or in Node.js. It formats the two drafts from the same item name, price and status. It uses fixed wording and makes no network requests. The separate AI caption prototype stays private.

## Example

Run from the repository root with Node.js 22 or newer.

```sh
node --input-type=module <<'JS'
import { listingDrafts } from './listing-drafts/drafts.mjs';

const item = { title: 'Gaming headset', price: 2450, state: 'available' };
console.log(listingDrafts(item).discord);
console.log(listingDrafts({ ...item, state: 'sold' }).discord);
JS
```

```text
FOR SALE · Gaming headset
₱2,450 · DM for details.
SOLD · Gaming headset
This listing is closed.
```

## Tests

```sh
node --test listing-drafts/drafts.test.mjs
```

The five tests cover price changes, sold items, unknown statuses, invalid prices and item names. Prices must be whole pesos from 1 to 9,999,999 for available items. Sold items can omit the price.
