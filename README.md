# RepairGraph

**Your phone screen is cracked. Fix it, sell it, or let it go?**

RepairGraph looks at what broke, what the repair costs and what the device is still worth. Then it gives one answer and shows its reasons.

[Open the live app](https://repairgraph.vercel.app)

<picture>
<source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: reduce)" srcset="docs/readme/crack-still-dark.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/crack-still-light.svg">
<source media="(prefers-color-scheme: dark)" srcset="docs/readme/crack-dark.svg">
<img src="docs/readme/crack-light.svg" width="100%" alt="A cracked ₹25,000 phone. The main crack is a graph of repair cost against the phone's age. Repair it up to 2.6 years, sell it up to 4.1, replace it up to 4.9, then recycle it.">
</picture>

The crack is a graph. It climbs because the phone loses value every year while the new screen costs the same.

## Try it on something you broke

You need Node 24. No database and no account.

```bash
git clone https://github.com/reshmanth-sai/RepairGraph.git
cd RepairGraph
npm install
npm run try -- "cracked screen" --brand Samsung --price 25000 --age 3 --kind phone
```

```text
Sell it

Repair cost   ₹4,000 to ₹9,800, about 58% of what it is worth today
Fixability    72 out of 100
- Identified symptoms: "screen, cracked" correlating with Display & Touch Digitizer.

As it gets older:
  new        Have it repaired
  2.6 years  Sell it
  4.1 years  Replace it
  4.9 years  Recycle it
```

`--kind` can be `phone`, `laptop`, `tablet`, `headphones` or `monitor`. The price is what it cost new, in rupees.

## A dearer device is worth fixing for longer

<picture>
<source media="(prefers-color-scheme: dark)" srcset="docs/readme/prices-dark.svg">
<img src="docs/readme/prices-light.svg" width="100%" alt="Three cracked screens. A ₹25,000 phone is worth fixing until 2.6 years, an ₹80,000 iPhone until 6.3 years, and a ₹60,000 Dell laptop until 4.4 years.">
</picture>

## Taken apart

Cost is half the question. The other half is how hard the thing is to fix.

<picture>
<source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: reduce)" srcset="docs/readme/apart-still-dark.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/apart-still-light.svg">
<source media="(prefers-color-scheme: dark)" srcset="docs/readme/apart-dark.svg">
<img src="docs/readme/apart-light.svg" width="100%" alt="A phone taken apart into seven layers, each with its share of the score. Opening it 15 of 25, spare parts 18 of 20, repair guides 11 of 15, swappable parts 10 of 15, no software locks 7 of 10, its age 9 of 10, shops nearby 5 of 5. Total 75 out of 100.">
</picture>

Damage takes points away: 20 for liquid, 15 for a broken main board, 10 for no power, and 10 more if it is critical.

## From cost to answer

<picture>
<source media="(prefers-color-scheme: dark)" srcset="docs/readme/ruler-dark.svg">
<img src="docs/readme/ruler-light.svg" width="100%" alt="A ruler of repair cost as a share of the device's value. DIY up to 28 percent, repair up to 52, sell up to 75, replace up to 92, recycle beyond that. A three-year-old ₹25,000 phone with a cracked screen sits at 58 percent.">
</picture>

- **DIY** also needs a score of 72 or more, and a part you can swap at home.
- **Fire, smoke or a swollen battery** is never DIY and never "sell it". It goes to a professional or a recycler.

These are fixed rules, not an AI model. The same device and the same words get the same answer, and every point can be traced to [the engine](src/server/engine).

## The rest of the app

<img src="docs/readme/app.webp" width="100%" alt="The app's answer for a laptop with a swollen battery. It recommends a repair for ₹2,500 to ₹6,500, and the summary opens with a safety warning not to charge or open it.">

1. **Report** what broke.
2. **Compare** quotes from technicians.
3. **Follow** the repair to the end.
4. **Keep** the record. Each device has a passport of its past repairs.

The [sign-in page](https://repairgraph.vercel.app/login) has a sample customer and a sample technician. Everyone shares them, so don't enter anything private.

## Where it gets it wrong

- **The prices are typed in by hand.** Repair costs, and a 22% drop in value each year, are my estimates, not market data.
- **It matches words, not meaning.** "Dropped it while drinking tea" counts as liquid damage. "Touch is unresponsive" counts as no power.
- **When it doesn't understand, it says repair.** "The hinge snapped" gets a general repair estimate and a note to have it inspected.
- **It scores the brand, not the model.** Two Samsung phones of the same age get the same score.

## Run the whole app

You also need PostgreSQL.

```bash
cp .env.example .env        # then set DATABASE_URL
npx prisma migrate deploy
npx prisma db seed          # sample data; this empties the database first
npm run dev
```

```bash
npm run test:engine         # 52 checks, no database
npm run test:api            # 47 checks, needs the seeded database
```

Built with Next.js, TypeScript, Prisma and PostgreSQL. More detail: [API](API.md), [database](DATABASE.md), [architecture](CLOUD_ARCHITECTURE.md).

Made by [Naidu Reshmanth Sai](https://github.com/reshmanth-sai). [MIT licence](LICENSE).
