// Hand-written guides for individual tools.
// Only add an entry when you have something specific and checked to say about that tool.
// Pages without a guide simply show their overview, formulas and FAQs.

export interface ToolGuide {
  title: string;
  description: string;
  overview: string[];
  steps: string[];
  example: { title: string; intro: string; rows: [string, string][]; note: string };
  table: { title: string; headers: string[]; rows: string[][]; note?: string };
  notes: { title: string; text: string }[];
  faqs?: { question: string; answer: string }[];
  sources?: { label: string; url: string }[];
  checked?: string;
}

export const toolGuides: Record<string, ToolGuide> = {
  '/finance/calculators/fiverr-fee-calculator': {
    title: 'Fiverr Fee Calculator: What Sellers Keep and Buyers Pay',
    description:
      'Work out your Fiverr take-home after the 20% commission and withdrawal fee, plus what the buyer pays with the 5.5% service fee and $3.50 small-order fee.',
    overview: [
      'Fiverr charges both sides of an order. The seller gives up 20% of the order, including extras and tips. The buyer pays a 5.5% service fee on top, plus $3.50 when the order is under $200. This calculator shows both totals, so you can see your take-home and the price your client actually faces.',
      'The buyer fees do not reduce your payout, but they matter for pricing: on small orders the flat $3.50 makes your gig look much more expensive at checkout. To plan around irregular freelance income, use the [Budget Calculator](/finance/calculators/budget-calculator).',
    ],
    steps: [
      'Enter your gig price, or tap one of the preset prices.',
      'Add any gig extras, such as fast delivery or extra revisions. They are charged the same 20%.',
      'Enter what the job costs you, such as stock assets or a subcontractor.',
      'Pick how you withdraw. The fee is charged per withdrawal, not per order, so it matters less if you withdraw several orders together.',
    ],
    example: {
      title: 'Worked example: a $50 order',
      intro: 'A seller completes a $50 gig with no extras and withdraws to a Payoneer account.',
      rows: [
        ['Order price', '$50.00'],
        ['Fiverr commission (20%)', '−$10.00'],
        ['Payoneer account withdrawal', '−$3.00'],
        ['Seller receives', '$37.00'],
        ['Buyer pays ($50 + $2.75 + $3.50)', '$56.25'],
      ],
      note: 'Withdrawing to PayPal instead leaves the full $40.00, because Fiverr charges nothing for that route.',
    },
    table: {
      title: 'Seller take-home and buyer total by order size',
      headers: ['Order', 'Seller keeps (80%)', 'Buyer pays', 'Seller share of buyer total'],
      rows: [
        ['$10', '$8.00', '$14.05', '56.9%'],
        ['$25', '$20.00', '$29.88', '66.9%'],
        ['$50', '$40.00', '$56.25', '71.1%'],
        ['$100', '$80.00', '$109.00', '73.4%'],
        ['$200', '$160.00', '$211.00', '75.8%'],
        ['$500', '$400.00', '$527.50', '75.8%'],
      ],
      note: 'Before withdrawal fees, tax and currency conversion.',
    },
    notes: [
      { title: 'To net a target amount', text: 'Divide by 0.8. To keep $100 before withdrawal fees, the order needs to be $125, not $120.' },
      { title: 'Small gigs cost buyers more', text: 'On a $10 order the buyer pays about 40% extra. Bundling small jobs into one order means the $3.50 is paid once.' },
      { title: 'Fees change', text: 'Fiverr’s own pages do not always agree on bank transfer fees. Check the amount shown on your withdrawal screen before you confirm.' },
    ],
    faqs: [
      { question: 'Does Fiverr take 20% of tips?', answer: 'Yes. Sellers earn 80% of the purchase amount, and that includes gig extras and tips.' },
      { question: 'Does the buyer’s service fee come out of my earnings?', answer: 'No. The 5.5% fee and the $3.50 small-order fee are added to the buyer’s bill. Your 80% is worked out on the order price.' },
      { question: 'How long before I can withdraw?', answer: 'The standard clearing period is 14 days after the order is completed. Some seller levels and programs clear sooner.' },
      { question: 'Which withdrawal method is cheapest?', answer: 'Fiverr lists PayPal at $0. A Payoneer account is $3, and a bank transfer through Payoneer is $1 to $3 depending on the currency. PayPal and Payoneer may add their own conversion fees.' },
    ],
    sources: [
      { label: 'Fiverr Payment Terms', url: 'https://www.fiverr.com/legal-portal/legal-terms/payment-terms-of-service' },
      { label: 'Fiverr Help: withdrawing your earnings', url: 'https://help.fiverr.com/hc/en-us/articles/360010530058-Withdrawing-your-earnings-managing-payout-methods' },
    ],
    checked: '24 December 2026',
  },

  '/finance/calculators/etsy-fee-calculator': {
    title: 'Etsy Fee Calculator: Profit After Every Seller Fee',
    description:
      'Calculate Etsy profit after the $0.20 listing fee, 6.5% transaction fee, 3% + $0.25 US payment processing and the 12% or 15% Offsite Ads fee.',
    overview: [
      'Most Etsy sales carry three fees: $0.20 for the listing, 6.5% of the price plus shipping, and payment processing of 3% + $0.25 for US shops. A fourth, the Offsite Ads fee, applies only when a buyer arrives through an ad Etsy ran on another site.',
      'Enter your price and costs to see what is left. The processing rate here is the US one, so shops in other countries should expect a slightly different figure. To add tax for your customers, use the [Sales Tax Calculator](/finance/calculators/sales-tax-calculator).',
    ],
    steps: [
      'Enter the sale price and any shipping you charge. Etsy takes its percentage from both.',
      'Enter what the item costs to make and what postage costs you.',
      'Leave Offsite Ads off for a normal sale. For an ad sale, choose 15% if your shop makes under $10,000 a year, or 12% if it makes more.',
      'Compare the profit with and without the ad fee before you settle on a price.',
    ],
    example: {
      title: 'Worked example: a $35 item with $5 shipping',
      intro: 'The item costs $10 to make and $5 to post.',
      rows: [
        ['Buyer pays you', '$40.00'],
        ['Transaction fee (6.5% of $40)', '−$2.60'],
        ['Listing fee', '−$0.20'],
        ['Payment processing (3% + $0.25)', '−$1.45'],
        ['Item and postage', '−$15.00'],
        ['Profit', '$20.75 (51.9%)'],
      ],
      note: 'If the same order came through an Offsite Ad at 15%, a further $6.00 goes to Etsy and profit falls to $14.75 (36.9%).',
    },
    table: {
      title: 'Etsy fees on a normal US sale with free shipping',
      headers: ['Price', 'Total fees', 'Fees as % of price'],
      rows: [
        ['$10', '$1.40', '14.0%'],
        ['$20', '$2.35', '11.8%'],
        ['$35', '$3.78', '10.8%'],
        ['$50', '$5.20', '10.4%'],
        ['$100', '$9.95', '10.0%'],
      ],
      note: 'The two flat charges add up to $0.45, which is why cheap items lose a larger share.',
    },
    notes: [
      { title: 'Smaller shops pay the higher ad rate', text: 'It is 15% under $10,000 in a year and 12% from $10,000 up. Smaller shops can opt out; larger ones cannot.' },
      { title: 'The ad fee has a ceiling', text: 'Etsy caps the Offsite Ads fee at $100 per order. The calculator applies that cap.' },
      { title: 'Sales tax affects processing', text: 'Processing is charged on the full payment, including any sales tax Etsy collects, so the real fee can be a few cents higher than shown.' },
    ],
    faqs: [
      { question: 'Does Etsy charge fees on shipping?', answer: 'Yes. The 6.5% transaction fee covers the item price plus shipping and gift wrap, so moving part of the price into shipping does not avoid it.' },
      { question: 'Does the Offsite Ads fee replace the transaction fee?', answer: 'No, it is added on top. An ad sale still pays the listing, transaction and processing fees.' },
      { question: 'How often is the $0.20 listing fee charged?', answer: 'When you publish, when the listing renews after four months, and again when a multi-quantity listing sells a unit.' },
      { question: 'Can I use this outside the US?', answer: 'Yes, as an estimate. Payment processing rates differ by country and some countries have an extra regulatory fee, so check Etsy’s fee page for yours.' },
    ],
    sources: [{ label: 'Etsy Fees & Payments Policy', url: 'https://www.etsy.com/legal/fees/' }],
    checked: '24 December 2026',
  },

  '/science/calculators/dbm-watts-calculator': {
    title: 'dBm to Watts Calculator with Conversion Table',
    description:
      'Convert dBm to watts and watts to dBm with the formula, a worked example and a quick table from 0 to 60 dBm. Also gives RMS voltage at 50 or 75 ohms.',
    overview: [
      'dBm states power on a logarithmic scale relative to one milliwatt, so 0 dBm is 1 mW and 30 dBm is 1 W. RF datasheets use it because gains and losses can then be added and subtracted instead of multiplied.',
      'This converter goes both ways, accepts dBW, and works out the voltage and current for the impedance you enter. For signal levels well below a watt, the [dBm to milliwatts calculator](/science/calculators/dbm-milliwatts-calculator) gives easier numbers to read.',
    ],
    steps: [
      'Choose the direction: dBm to watts, or watts to dBm.',
      'Enter the power. Negative dBm values are fine; a linear power must be greater than zero.',
      'Set the impedance, usually 50 Ω for radio equipment and 75 Ω for TV and video cable. It affects only voltage and current.',
      'Press calculate to see each step of the conversion.',
    ],
    example: {
      title: 'Worked example: 43 dBm in watts',
      intro: '43 dBm is a common output rating for a cellular base station.',
      rows: [
        ['Subtract 30 to get dBW', '43 − 30 = 13 dBW'],
        ['Divide by 10', '1.3'],
        ['Raise 10 to that power', '10^1.3 = 19.95 W'],
        ['RMS voltage into 50 Ω', '√(19.95 × 50) = 31.6 V'],
      ],
      note: 'In your head: 40 dBm is 10 W, and 3 dB more doubles it, so 43 dBm is about 20 W.',
    },
    table: {
      title: 'dBm to watts table',
      headers: ['dBm', 'Watts', 'RMS voltage at 50 Ω'],
      rows: [
        ['0', '0.001 W', '0.224 V'],
        ['10', '0.01 W', '0.707 V'],
        ['20', '0.1 W', '2.24 V'],
        ['27', '0.501 W', '5.01 V'],
        ['30', '1 W', '7.07 V'],
        ['33', '2.00 W', '9.99 V'],
        ['37', '5.01 W', '15.8 V'],
        ['40', '10 W', '22.4 V'],
        ['50', '100 W', '70.7 V'],
        ['60', '1,000 W', '224 V'],
      ],
    },
    notes: [
      { title: 'Add dB to dBm, never dBm to dBm', text: 'A 30 dBm transmitter with a 6 dB antenna gain gives 36 dBm. Two 30 dBm transmitters combined give about 33 dBm, not 60.' },
      { title: 'Rules of thumb', text: '+3 dB is about double the power and +10 dB is exactly ten times. Most conversions can be estimated from those two.' },
      { title: 'dBm is not dBW', text: 'They differ by exactly 30. Mixing them up is a thousandfold error.' },
    ],
    faqs: [
      { question: 'How many watts is 30 dBm?', answer: 'Exactly 1 watt, which is 1,000 milliwatts.' },
      { question: 'Can dBm be negative?', answer: 'Yes. A negative value means less than one milliwatt. Received Wi-Fi and phone signals are usually between −30 and −100 dBm.' },
      { question: 'Does impedance change the watts?', answer: 'No. The dBm to watts conversion does not depend on impedance. You need it only to turn power into voltage or current.' },
    ],
  },

  '/science/calculators/dbm-milliwatts-calculator': {
    title: 'dBm to mW Calculator with Conversion Table',
    description:
      'Convert dBm to milliwatts and mW to dBm. Includes the formula, a worked example and a table covering Wi-Fi and Bluetooth power levels.',
    overview: [
      'Wi-Fi routers, Bluetooth chips and receivers all quote power in dBm, but regulations and battery budgets are often written in milliwatts. The two are linked by a base-10 logarithm: every 10 dB is a factor of ten.',
      'Enter either value to convert it. The results also show microwatts, nanowatts and the voltage at your chosen impedance, which helps with weak received signals. For transmitters of a watt or more, use the [dBm to watts calculator](/science/calculators/dbm-watts-calculator).',
    ],
    steps: [
      'Choose dBm to mW or mW to dBm.',
      'Type the value. Use a minus sign for signals below 1 mW.',
      'Leave impedance at 50 Ω unless your system uses something else. It does not affect the milliwatt result.',
      'Press calculate to see the conversion and the related units.',
    ],
    example: {
      title: 'Worked example: 17 dBm in milliwatts',
      intro: 'A Wi-Fi card is rated at 17 dBm transmit power.',
      rows: [
        ['Divide by 10', '17 ÷ 10 = 1.7'],
        ['Raise 10 to that power', '10^1.7 = 50.1 mW'],
        ['Check in reverse', '10 × log10(50.1) = 17.0 dBm'],
      ],
      note: '17 dBm is 3 dB below 20 dBm, so it should be about half of 100 mW, and it is.',
    },
    table: {
      title: 'dBm to milliwatts table',
      headers: ['dBm', 'Milliwatts', 'Same power as'],
      rows: [
        ['20', '100 mW', '0.1 W'],
        ['17', '50.1 mW', '0.0501 W'],
        ['14', '25.1 mW', '0.0251 W'],
        ['10', '10 mW', '0.01 W'],
        ['3', '2.00 mW', '0.002 W'],
        ['0', '1 mW', '0.001 W'],
        ['−10', '0.1 mW', '100 µW'],
        ['−30', '0.001 mW', '1 µW'],
        ['−60', '0.000001 mW', '1 nW'],
        ['−70', '0.0000001 mW', '100 pW'],
      ],
    },
    notes: [
      { title: 'Zero milliwatts has no dBm value', text: 'The logarithm of zero is undefined, so the calculator needs a power greater than zero.' },
      { title: 'Closer to zero is stronger', text: 'For received signals, −50 dBm is stronger than −70 dBm. The gap of 20 dB is a hundredfold difference in power.' },
      { title: 'Radiated power includes the antenna', text: 'Legal limits are often given as EIRP. Add antenna gain in dBi and subtract cable loss before you compare.' },
    ],
    faqs: [
      { question: 'What is 0 dBm in mW?', answer: 'Exactly 1 milliwatt. That is how the unit is defined.' },
      { question: 'What is 20 dBm in mW?', answer: '100 milliwatts, a common Wi-Fi transmit power.' },
      { question: 'Is −70 dBm a good Wi-Fi signal?', answer: 'It is usually workable for browsing. Video calls and fast transfers are more reliable at around −67 dBm or stronger.' },
    ],
  },

  '/health/calculators/bri-calculator': {
    title: 'BRI Calculator: Body Roundness Index from Waist and Height',
    description:
      'Calculate your Body Roundness Index from waist and height, and see where it falls among US adults in a 2024 JAMA Network Open study of 32,995 people.',
    overview: [
      'Body Roundness Index estimates how round your torso is from two measurements: waist and height. Unlike BMI it does not use weight, so it responds to where you carry size rather than how heavy you are.',
      'The result is compared with groups from a study of 32,995 US adults. It is a screening number, not a diagnosis: a clinician would also look at blood pressure, blood tests and medical history. You can compare it with your [BMI](/health/calculators/bmi-calculator).',
    ],
    steps: [
      'Measure your waist against bare skin after breathing out, level with the top of your hip bones.',
      'Enter waist and height. These two alone set your BRI.',
      'Weight and hip size are used for the BMI and waist-to-hip results shown beside it.',
      'If you are tracking change, measure at the same time of day each time.',
    ],
    example: {
      title: 'Worked example: 80 cm waist, 165 cm height',
      intro: 'BRI treats the body as an ellipse, using the waist radius and half the height.',
      rows: [
        ['Waist radius', '80 ÷ 2π = 12.73 cm'],
        ['Half of height', '82.5 cm'],
        ['Ratio squared', '(12.73 ÷ 82.5)² = 0.0238'],
        ['Square root of 1 − 0.0238', '0.9880'],
        ['BRI', '364.2 − 365.5 × 0.9880 = 3.08'],
      ],
      note: 'The last line uses unrounded values. Because the formula subtracts two large numbers, rounding early changes the answer noticeably.',
    },
    table: {
      title: 'BRI groups in the 2024 US study',
      headers: ['BRI', 'Group', 'Risk of death vs middle group'],
      rows: [
        ['Below 3.41', 'Lowest fifth', '25% higher'],
        ['3.41 to 4.45', 'Second fifth', 'See study'],
        ['4.45 to 5.46', 'Middle fifth', 'Reference'],
        ['5.46 to 6.91', 'Fourth fifth', 'See study'],
        ['6.91 and above', 'Highest fifth', '49% higher'],
      ],
      note: 'Average risk over about 10 years of follow-up, after adjustment. It describes groups, not any one person.',
    },
    notes: [
      { title: 'Lower is not always better', text: 'The study found a U-shape: both the lowest and highest groups had higher mortality than the middle.' },
      { title: 'No official cut-offs', text: 'The bands split one US sample into fifths. They are not clinical limits and may not fit every ethnic group equally.' },
      { title: 'Not for pregnancy or children', text: 'Waist size means something different in both cases, and the study covered adults aged 20 and over.' },
    ],
    faqs: [
      { question: 'What is an average BRI?', answer: 'In the US study the average rose from 4.80 in 1999–2000 to 5.62 in 2017–2018.' },
      { question: 'Is BRI better than BMI?', answer: 'It answers a different question. BRI reflects waist size, which BMI cannot see, but BMI has far more research and agreed cut-offs behind it. Using both tells you more than either alone.' },
      { question: 'Should I act on a high BRI?', answer: 'Treat it as a reason to talk to a doctor, not as a diagnosis. They can check blood pressure, cholesterol and blood sugar, which say more about your own risk.' },
    ],
    sources: [
      { label: 'Zhang et al. 2024, JAMA Network Open', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11154161/' },
      { label: 'Published correction to the formula', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11240183/' },
    ],
    checked: '24 December 2026',
  },

  '/utility-tools/converter-tools/gold-precious-metal-weight-converter': {
    title: 'Gold Weight Converter: Tola, Gram, Troy Ounce, Pennyweight',
    description:
      'Convert gold weight between tola, grams, troy ounces, pennyweight, grains, carats and kilograms, with a tola table and a worked example.',
    overview: [
      'Gold is priced in troy ounces on world markets, sold in tola across South Asia and the Gulf, and weighed in grams or pennyweight at the jeweller’s bench. This converter shows one weight in all eight units at once.',
      'One relationship is worth remembering: a tola is three-eighths of a troy ounce. Eight tola make three troy ounces, so you can check a tola price against the world price without a calculator. To convert the price itself, use the [Currency Calculator](/finance/calculators/currency-calculator).',
    ],
    steps: [
      'Type the weight exactly as it appears on the receipt or scale.',
      'Choose the unit you have, then the unit you want.',
      'Read the main result, or use the grid to see every unit together.',
      'Use the swap button to reverse the conversion.',
    ],
    example: {
      title: 'Worked example: 5 tola in troy ounces',
      intro: 'You are offered 5 tola of gold and want to compare it with a price per ounce.',
      rows: [
        ['Tola to grams', '5 × 11.6638 = 58.319 g'],
        ['Grams to troy ounces', '58.319 ÷ 31.1035 = 1.875 oz t'],
        ['Quick check', '5 × 3 ÷ 8 = 1.875'],
      ],
      note: 'Multiply 1.875 by the spot price per ounce for the value of pure gold. For 22K, multiply again by 22/24.',
    },
    table: {
      title: 'Common gold weights',
      headers: ['Weight', 'Grams', 'Troy ounces', 'Tola'],
      rows: [
        ['1 tola', '11.664', '0.375', '1'],
        ['10 tola bar', '116.638', '3.750', '10'],
        ['1 troy ounce', '31.104', '1', '2.667'],
        ['100 g bar', '100', '3.215', '8.574'],
        ['1 kg bar', '1,000', '32.151', '85.735'],
      ],
    },
    notes: [
      { title: 'Troy ounces are heavier', text: 'A troy ounce is 31.1 g and a kitchen ounce is 28.35 g. Using the wrong one is an error of almost 10%.' },
      { title: 'Carat has two meanings', text: 'Here, carat is a gemstone weight of 0.2 g. The karat stamped on gold, such as 22K, is purity and not weight.' },
      { title: 'Ask which tola', text: 'Some sellers round a tola to 12 g or 10 g. The standard is 11.6638 g, so confirm the figure in grams before you pay.' },
    ],
  },

  '/math/calculators/sse-calculator': {
    title: 'SSE Calculator: Sum of Squared Errors, MSE and RMSE',
    description:
      'Calculate the sum of squared errors from actual and predicted values. Shows each residual, plus MSE and RMSE, with a worked example.',
    overview: [
      'The sum of squared errors measures how far a set of predictions sits from what actually happened. Each miss is squared, so errors above and below the true value cannot cancel out, and large misses count far more than small ones.',
      'Paste both lists to get the SSE, a table of every residual, and a plot of actual against predicted values. The MSE and RMSE are shown too, and are easier to compare between datasets of different sizes. For one measurement against a known value, use the [Percent Error Calculator](/math/calculators/percent-error-calculator).',
    ],
    steps: [
      'Paste the actual values, separated by commas, spaces or new lines.',
      'Paste the predicted values in the same order. Both lists must be the same length.',
      'Calculate, then look at the residual table for the points that contribute most.',
      'Use RMSE when you want the typical error in the original units.',
    ],
    example: {
      title: 'Worked example with four points',
      intro: 'Actual values are 10, 12, 15, 18. A model predicted 11, 12, 14, 20.',
      rows: [
        ['Errors (actual − predicted)', '−1, 0, 1, −2'],
        ['Squared errors', '1, 0, 1, 4'],
        ['SSE', '1 + 0 + 1 + 4 = 6'],
        ['MSE', '6 ÷ 4 = 1.5'],
        ['RMSE', '√1.5 = 1.2247'],
      ],
      note: 'The last point supplies 4 of the 6 even though its error is only twice as big. That is the effect of squaring.',
    },
    table: {
      title: 'Which error measure to report',
      headers: ['Measure', 'Formula', 'Best for'],
      rows: [
        ['SSE', 'Sum of squared errors', 'Comparing models on the same data'],
        ['MSE', 'SSE ÷ n', 'Comparing datasets of different sizes'],
        ['RMSE', '√MSE', 'Explaining the error in original units'],
      ],
    },
    notes: [
      { title: 'More data means a bigger SSE', text: 'SSE grows with every point, so a larger value does not mean a worse model unless the data is the same.' },
      { title: 'One outlier can dominate', text: 'Check the residual table first. A single typing mistake can account for most of the total.' },
      { title: 'Textbook MSE may differ', text: 'Regression courses often divide by n − 2, or n minus the number of parameters. This tool divides by n.' },
    ],
    faqs: [
      { question: 'What is a good SSE?', answer: 'There is no universal number, because it depends on your units and how many points you have. Compare it with another model on the same data. Zero means a perfect fit.' },
      { question: 'Can SSE be negative?', answer: 'No. It is a sum of squares, so the smallest possible value is zero.' },
      { question: 'Is SSE the same as SSR?', answer: 'It depends on the book. SSR can mean the sum of squared residuals, which is SSE, or the regression sum of squares, which is different. Check your course’s definition.' },
    ],
  },

  '/science/calculators/average-atomic-mass-calculator': {
    title: 'Average Atomic Mass Calculator with Isotope Abundance',
    description:
      'Find average atomic mass from isotope masses and percent abundance, or solve for the abundance of two isotopes. Worked chlorine and copper examples.',
    overview: [
      'The atomic mass on the periodic table is a weighted average of an element’s natural isotopes, with common isotopes counting for more. That is why chlorine is listed as 35.45 even though no single chlorine atom has that mass.',
      'Use the first mode to calculate the average for up to 8 isotopes. Use the second when a question gives you the average and asks for the abundance of two isotopes. For lab work with solutions, see the [Dilution Calculator](/science/calculators/dilution-calculator).',
    ],
    steps: [
      'Pick a mode: average mass, or isotope abundance.',
      'For average mass, enter each isotope’s mass in u and its abundance in percent, or load a preset element.',
      'Check that the abundances total 100%. If they are slightly off from rounding, use normalize.',
      'For abundance, enter the average mass and the two isotope masses.',
    ],
    example: {
      title: 'Worked example: chlorine',
      intro: 'Chlorine is 75.78% Cl-35 (34.96885 u) and 24.22% Cl-37 (36.96590 u).',
      rows: [
        ['Cl-35 share', '34.96885 × 0.7578 = 26.4994'],
        ['Cl-37 share', '36.96590 × 0.2422 = 8.9531'],
        ['Average atomic mass', '35.4525 u'],
      ],
      note: 'Sense check: the answer must lie between the two isotope masses, and closer to the more common one.',
    },
    table: {
      title: 'Results for the built-in elements',
      headers: ['Element', 'Isotopes used', 'Average mass'],
      rows: [
        ['Hydrogen', 'H-1, H-2', '1.0079 u'],
        ['Carbon', 'C-12, C-13', '12.0107 u'],
        ['Silicon', 'Si-28, Si-29, Si-30', '28.0855 u'],
        ['Chlorine', 'Cl-35, Cl-37', '35.4525 u'],
        ['Copper', 'Cu-63, Cu-65', '63.5456 u'],
      ],
    },
    notes: [
      { title: 'Working backwards', text: 'For copper with an average of 63.546: (64.9278 − 63.546) ÷ (64.9278 − 62.9296) = 0.6915, so Cu-63 makes up about 69.15%.' },
      { title: 'Mass number is not mass', text: 'Using 35 and 37 for chlorine gives 35.48, not 35.45. Use the isotopic masses when your question provides them.' },
      { title: 'Convert percent to decimal', text: 'If you check by hand, divide each abundance by 100 first. Forgetting this gives an answer 100 times too big.' },
    ],
    faqs: [
      { question: 'What if my abundances do not add up to 100%?', answer: 'A total like 99.9% is normally rounding, and normalizing fixes it. A bigger gap usually means an isotope is missing.' },
      { question: 'Is atomic mass the same as mass number?', answer: 'No. Mass number counts protons and neutrons in one atom and is always whole. Atomic mass is measured in u and is averaged across isotopes.' },
      { question: 'Why does my textbook give a slightly different value?', answer: 'Books use abundance data from different years and round differently. Differences in the third or fourth decimal are normal.' },
    ],
  },

  '/science/calculators/dilution-calculator': {
    title: 'Dilution Calculator (C1V1 = C2V2) with Worked Example',
    description:
      'Solve C1V1 = C2V2 for stock volume, stock concentration, final volume or final concentration. Mixed units, a worked example and a dilution table.',
    overview: [
      'Diluting a solution adds solvent but keeps the same amount of solute, which is why $C_1V_1 = C_2V_2$ works. If you know any three of the four values, the fourth follows.',
      'You can mix units, such as a molar stock and a millimolar target. The result includes the dilution factor. The formula gives the amount of stock to take; you then add solvent until you reach the final volume. For acid and base solutions, check the result with the [pH Calculator](/science/calculators/ph-calculator).',
    ],
    steps: [
      'Choose what to solve for. Most bench work needs V₁, the volume of stock.',
      'Enter the other three values and pick a unit for each.',
      'Calculate, then measure out V₁ of stock.',
      'Add solvent up to V₂. The solvent needed is V₂ minus V₁.',
    ],
    example: {
      title: 'Worked example: 50 mL of 10 mM from a 1 M stock',
      intro: 'First put both concentrations in the same unit: 10 mM is 0.01 M.',
      rows: [
        ['Rearrange', 'V₁ = C₂ × V₂ ÷ C₁'],
        ['Substitute', '0.01 × 50 ÷ 1'],
        ['Stock needed', '0.5 mL (500 µL)'],
        ['Solvent to add', '50 − 0.5 = 49.5 mL'],
        ['Dilution factor', '50 ÷ 0.5 = 100×'],
      ],
      note: 'In the lab, put 0.5 mL of stock in a volumetric flask and fill to the 50 mL mark.',
    },
    table: {
      title: 'Stock and solvent for 100 mL',
      headers: ['Dilution factor', 'Stock', 'Solvent'],
      rows: [
        ['2×', '50 mL', '50 mL'],
        ['5×', '20 mL', '80 mL'],
        ['10×', '10 mL', '90 mL'],
        ['100×', '1 mL', '99 mL'],
        ['1000×', '0.1 mL', '99.9 mL'],
      ],
    },
    notes: [
      { title: '1:10 is ambiguous', text: 'It usually means 1 part in 10 total, but some protocols mean 1 part plus 10 parts. Check before you mix.' },
      { title: 'Tiny volumes are inaccurate', text: 'If V₁ is under about 1 µL, dilute in two steps. Two 100× steps are more reliable than one 10,000× step.' },
      { title: 'Acids: add acid to water', text: 'Diluting concentrated acid gives off heat and can spit. Add the acid slowly to most of the water, never the other way round.' },
    ],
    faqs: [
      { question: 'Can I use C1V1 = C2V2 for percentages or mg/mL?', answer: 'Yes, as long as both concentrations use the same unit. For values such as 10× and 1× buffer, enter 10 and 1 with the same unit selected.' },
      { question: 'Can the final concentration be higher than the stock?', answer: 'Not by dilution. If V₁ comes out larger than V₂, the stock is too weak and you need a stronger one.' },
      { question: 'Does it work for making a solution from powder?', answer: 'No. For a solid you need mass = concentration × volume × molar mass.' },
    ],
  },

  '/science/calculators/electric-flux-calculator': {
    title: 'Electric Flux Calculator: E·A·cos θ and Gauss’s Law',
    description:
      'Calculate electric flux through a flat surface with Φ = EA cos θ, or through a closed surface with Gauss’s law. Includes a worked example and angle table.',
    overview: [
      'Electric flux measures how much electric field passes through a surface. For a flat surface in a uniform field it is $\\Phi = EA\\cos\\theta$. For a closed surface around a charge it is $\\Phi = Q/\\varepsilon$, whatever the shape.',
      'The calculator works out both from the values you enter. They describe two different situations, so they match only when your field, surface and charge belong to the same closed-surface problem. For charge stored between plates, use the [Capacitance Calculator](/science/calculators/capacitance-calculator).',
    ],
    steps: [
      'Enter the field strength and the surface area with their units.',
      'Enter the angle between the field and the line perpendicular to the surface.',
      'For Gauss’s law, enter the enclosed charge and choose the material.',
      'Read the result for your type of problem: open surface or closed surface.',
    ],
    example: {
      title: 'Worked example: flat surface at 5°',
      intro: 'A 10 V/m field passes through a 15 m² surface whose normal is tilted 5° from the field.',
      rows: [
        ['Cosine of the angle', 'cos 5° = 0.9962'],
        ['Flux', '10 × 15 × 0.9962 = 149.43 V·m'],
        ['Closed surface around 4.36 nC in vacuum', '4.36 × 10⁻⁹ ÷ 8.854 × 10⁻¹² = 492.4 V·m'],
      ],
      note: 'The two answers differ because they are two separate problems. One V·m is the same as one N·m²/C.',
    },
    table: {
      title: 'How the angle changes flux (10 V/m, 15 m²)',
      headers: ['Angle to the normal', 'cos θ', 'Flux'],
      rows: [
        ['0°', '1', '150 V·m'],
        ['30°', '0.866', '129.9 V·m'],
        ['60°', '0.5', '75 V·m'],
        ['90°', '0', '0'],
        ['120°', '−0.5', '−75 V·m'],
      ],
    },
    notes: [
      { title: 'Check which angle you were given', text: 'If the question gives the angle to the surface itself, subtract it from 90° first. This is the most common mistake in flux problems.' },
      { title: 'Charges outside do not count', text: 'In Gauss’s law only the charge inside the closed surface affects the total flux.' },
      { title: 'Convert areas carefully', text: '1 cm² is 0.0001 m², not 0.01 m². The unit menu does this for you.' },
    ],
    faqs: [
      { question: 'Can electric flux be negative?', answer: 'Yes. A negative value means the field passes through against the direction chosen for the surface normal. For a closed surface it means net negative charge inside.' },
      { question: 'What is the unit of electric flux?', answer: 'The volt metre (V·m), which equals N·m²/C.' },
      { question: 'Does the size of the closed surface matter?', answer: 'No. A small sphere and a large box around the same charge have the same total flux. The larger surface has a weaker field spread over more area.' },
    ],
  },
};
