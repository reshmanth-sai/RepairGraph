// Ask the engine about any device. No database needed.
// npm run try -- "cracked screen" --brand Samsung --price 25000 --age 3 --kind phone
import { parseArgs } from 'node:util';
import { diagnoseAndRecommend, DeviceContext } from '../src/server/engine';

const KINDS = { phone: 'SMARTPHONE', laptop: 'LAPTOP', tablet: 'TABLET', headphones: 'HEADPHONES', monitor: 'MONITOR' } as const;
const ANSWERS = {
  DIY: 'Fix it yourself', REPAIR: 'Have it repaired', RESELL: 'Sell it', REPLACE: 'Replace it', RECYCLE: 'Recycle it',
};

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    brand: { type: 'string', default: 'Samsung' },
    price: { type: 'string', default: '25000' },
    age: { type: 'string', default: '1' },
    kind: { type: 'string', default: 'phone' },
  },
});
const problem = positionals.join(' ');
const price = Number(values.price);
const age = Number(values.age);
if (!problem || !(price > 0) || !(age >= 0) || !(values.kind in KINDS)) {
  console.error('Usage: npm run try -- "cracked screen" --brand Samsung --price 25000 --age 3 --kind phone');
  console.error(`Kinds: ${Object.keys(KINDS).join(', ')}. Price is what it cost new, in rupees. Age is in years.`);
  process.exit(1);
}

const ask = (years: number) => {
  const device: DeviceContext = {
    id: 'try', category: KINDS[values.kind as keyof typeof KINDS], brand: values.brand, model: '', condition: 'FAIR',
    purchasePrice: price, purchaseDate: new Date(Date.now() - years * 365.25 * 24 * 60 * 60 * 1000),
  };
  return diagnoseAndRecommend(device, problem);
};

const result = ask(age);
const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
console.log(`\n${ANSWERS[result.recommendedAction]}\n`);
console.log(`Repair cost   ${rupees(result.estimatedCostMin)} to ${rupees(result.estimatedCostMax)}, about ${Math.round(result.scoring.repairCostRatio * 100)}% of what it is worth today`);
console.log(`Fixability    ${result.repairabilityScore} out of 100`);
for (const line of result.signals.evidence) console.log(`- ${line}`);

console.log('\nAs it gets older:');
let last = '';
for (let tenths = 1; tenths <= 100; tenths++) {
  const answer = ANSWERS[ask(tenths / 10).recommendedAction];
  if (answer !== last) console.log(`  ${tenths === 1 ? 'new      ' : `${(tenths / 10).toFixed(1)} years`}  ${answer}`);
  last = answer;
}
