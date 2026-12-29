// Store photos shown on each landing page in seoLandingPages.ts.
// Files are 4:5 crops in src/assets/shop/<key>.jpg. Keep price tags out of frame.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shop/*.jpg', { eager: true });

/** key: [alt text, visible caption] */
const library: Record<string, [string, string]> = {
  'julie-vos-case': ['Glass case of gold Julie Vos necklaces, bracelets and rings', 'The Julie Vos case'],
  'julie-vos-necklaces': ['Three gold Julie Vos necklaces on a gray display, one with a dragonfly', 'Julie Vos necklaces'],
  'rain-necklace-wall': ['Rows of Rain necklace and earring sets hanging on a dark wall', 'Rain necklace and earring sets'],
  'rain-display': ['Rain necklaces and beaded bracelets on wall hooks', 'Rain necklaces and bracelets'],
  'kaweco-pens': ['Kaweco Sport pens in navy, blush, green, red, pink and yellow on a stand', 'Kaweco Sport pens'],
  'greeting-cards': ['Wall of birthday and photo greeting cards', 'The greeting card wall'],
  'pusheen-pens': ['Hand holding a box of three Pusheen gel pens', 'Pusheen gel pens'],
  'splendid-iris-initials': ['Splendid Iris initial necklaces and silver-tone hoops on cards', 'Splendid Iris initial necklaces'],
  'splendid-iris-earrings': ['Splendid Iris beaded bracelets, teardrop earrings and stone drops', 'Splendid Iris bracelets and earrings'],
  'splendid-iris-hoops': ['Gold-tone bead bracelets above Splendid Iris hoop earrings', 'Splendid Iris stretch bracelets and hoops'],
  'layered-necklaces': ['Four gold-tone necklaces layered on a gray bust, one with the letter A', 'Necklaces for layering'],
  'pendant-necklaces': ['Gold-tone necklaces with a clover, a cross and a square stone', 'Clover, cross and stone pendants'],
  'blue-bead-necklaces': ['Two chunky blue and green bead necklaces on a woven bust', 'Colorful bead necklaces'],
  'voluspa-shelf': ['Voluspa candles, tins and a reed diffuser on a wooden shelf', 'The Voluspa shelf'],
  'voluspa-colors': ['Voluspa candles in blue, pink and white glass on a wooden shelf', 'Voluspa candles in colored glass'],
  'voluspa-four-candle-box': ['Open Voluspa gift box with small candles in amber, red and pale green glass', 'A Voluspa boxed candle set'],
  'voluspa-baltic-amber': ['Hand holding a Voluspa Baltic Amber candle in embossed amber glass', 'Voluspa Baltic Amber'],
  'greenleaf-diffusers': ['Two boxed Greenleaf flower diffusers, Rhubarb and Oak and Orange and Honey', 'Greenleaf flower diffusers'],
  'greenleaf-soaps-candles': ['Greenleaf Cashmere Kiss hand soap beside petite candles', 'Greenleaf hand soap and petite candles'],
  'greenleaf-shelf': ['Shelves of Greenleaf hand soaps, room sprays and flower diffusers', 'The home fragrance shelves'],
  'pampa-bay-serveware': ['Gold and white Pampa Bay bowls and trays', 'Pampa Bay serveware'],
  'tissue-holder': ['Round white tissue holder painted with green birds and peonies', 'A tissue holder worth leaving out'],
  'tableware-wall': ['Colorful mugs, cups and platters on wooden wall shelves', 'Mugs and platters'],
  'honey-valley-orchid': ['Bottle of Valley Orchid Farms honey from Canton, Texas', 'Valley Orchid Farms honey from Canton'],
  'honey-pot': ['Glossy amber honey pot shaped like a beehive', 'The beehive honey pot'],
  'honey-display': ['Three bottles of Valley Orchid Farms honey above boxed handmade soaps', 'Local honey and boxed soaps'],
  'box-gorky-voluspa': ['Gift box with a hand-painted plate, pottery shakers and a Voluspa candle tin', 'Pottery and a Voluspa candle'],
  'box-swig-voluspa': ['Gift box with a hydrangea Swig mug, a manicure set and a Voluspa candle tin', 'A Swig mug, manicure set and candle'],
  'box-ribbon': ['Kraft gift box tied with a burgundy velvet ribbon', 'Boxed and tied, ready to give'],
  'ty-stitch-bouncers': ['Round Ty plush characters, with Stitch in front', 'Ty character plush'],
  'ty-capybaras': ['Round Ty capybara plush in white, pink and tan', 'Ty capybaras'],
  'ty-hippo-bunny': ['Purple Ty hippo beside a rainbow bunny with sparkly blue ears', 'Ty Beanie Bellies'],
  'mon-ami-plush': ['Soft Mon Ami lion and pink bunny plush in a fabric bin', 'Mon Ami plush'],
  'swig-stand': ['Swig Life stand with mugs, tumblers and bottles', 'The Swig stand'],
  'swig-bottles': ['Swig bottles in baseball, rainbow and shark camo patterns', 'Swig bottles'],
  'swig-smiley-mug': ['Pink Swig travel mug with yellow smiley faces', 'Swig smiley mug'],
  'swig-lunch-bags': ['Swig insulated lunch bags on a shelf, two with a nurse print', 'Swig lunch bags'],
  'gorky-table': ['Round table of hand-painted Gorky González pottery with a longhorn platter', 'Gorky González pottery'],
  'gorky-longhorn': ['Hand-painted Gorky González platter with a longhorn, and small ceramic birds', 'A Gorky González longhorn platter'],
  'bags-cream-pink': ['Cream shoulder bag and pink Jen & Co. hobo bag on a stand', 'Shoulder bag and hobo'],
  'bag-cow-print': ['Cow print and brown crossbody bag with tassels', 'Cow print crossbody'],
  'bag-belt': ['Cream belt bag with a wide woven strap', 'Belt bag with a woven strap'],
  'wine-decanter-glasses': ['Boxed Final Touch Conundrum decanter and crystal champagne glasses', 'Final Touch decanter and crystal'],
  'wine-govino': ['Box of two Govino shatterproof champagne flutes', 'Govino shatterproof flutes'],
  'wine-chiller-aerator': ['Final Touch double-wall wine chiller and Conundrum aerator in their boxes', 'Wine chiller and aerator'],
  'kitchen-pepper-mills': ['Fletchers’ Mill pepper mills in wood tones, white and black', 'Fletchers’ Mill pepper mills'],
  'kitchen-cheese-board': ['Star-shaped wooden cheese board with two cheese tools', 'Star cheese board from tag'],
  'kitchen-towels': ['Kitchen towel printed with tea tins and honey jars', 'Tea and honey towel'],
  'store-gift-table': ['Gift table at Gugu Gifts with serveware, candles, pepper mills and Govino glasses', 'The gift table'],
  'store-front-table': ['Front table at Gugu Gifts with tulips, candles, hand soap and small gifts', 'The front table'],
  'store-shelves': ['Shelves with picture frames, jewelry, travel pouches and Swig lunch bags', 'Jewelry, frames and Swig bags'],
};

const bySlug: Record<string, string[]> = {
  'gift-shop-terrell': ['store-front-table', 'store-shelves', 'store-gift-table'],
  'gift-shop-forney': ['voluspa-colors', 'rain-necklace-wall', 'swig-stand'],
  'gift-shop-kaufman': ['gorky-table', 'honey-display', 'ty-capybaras'],
  'gift-shop-rockwall': ['julie-vos-case', 'pampa-bay-serveware', 'bags-cream-pink'],
  'gift-shop-mesquite': ['store-gift-table', 'swig-bottles', 'ty-stitch-bouncers'],
  'gift-shop-canton': ['honey-valley-orchid', 'gorky-longhorn', 'bag-cow-print'],
  'candles-forney': ['voluspa-shelf', 'voluspa-four-candle-box', 'greenleaf-diffusers'],
  'jewelry-forney': ['julie-vos-necklaces', 'splendid-iris-initials', 'rain-display'],
  'jewelry-rockwall': ['julie-vos-case', 'layered-necklaces', 'blue-bead-necklaces'],
  'jewelry-terrell': ['julie-vos-necklaces', 'rain-necklace-wall', 'splendid-iris-earrings'],
  'candles-terrell': ['voluspa-colors', 'voluspa-baltic-amber', 'greenleaf-soaps-candles'],
  'home-decor-terrell': ['pampa-bay-serveware', 'tableware-wall', 'tissue-holder'],
  'handbags-terrell': ['bags-cream-pink', 'bag-cow-print', 'bag-belt'],
  'wine-bar-gifts-terrell': ['wine-decanter-glasses', 'wine-govino', 'wine-chiller-aerator'],
  'kitchen-gifts-terrell': ['kitchen-pepper-mills', 'kitchen-cheese-board', 'kitchen-towels'],
  'fine-stationery-terrell': ['kaweco-pens', 'greeting-cards', 'pusheen-pens'],
  'local-honey-terrell': ['honey-display', 'honey-valley-orchid', 'honey-pot'],
  'gift-baskets-terrell': ['box-gorky-voluspa', 'box-swig-voluspa', 'box-ribbon'],
  'kids-gifts-terrell': ['ty-stitch-bouncers', 'mon-ami-plush', 'ty-hippo-bunny'],
  'voluspa-candles-terrell': ['voluspa-shelf', 'voluspa-baltic-amber', 'voluspa-four-candle-box'],
  'julie-vos-jewelry-terrell': ['julie-vos-case', 'julie-vos-necklaces'],
  'rain-jewelry-terrell': ['rain-necklace-wall', 'rain-display'],
  // No Lucky Feather photo yet, so these show the wider jewelry selection.
  'lucky-feather-jewelry-terrell': ['layered-necklaces', 'pendant-necklaces', 'store-shelves'],
  'greenleaf-terrell': ['greenleaf-diffusers', 'greenleaf-soaps-candles', 'greenleaf-shelf'],
  'splendid-iris-terrell': ['splendid-iris-initials', 'splendid-iris-earrings', 'splendid-iris-hoops'],
  'swig-drinkware-terrell': ['swig-stand', 'swig-smiley-mug', 'swig-lunch-bags'],
  'kaweco-pens-terrell': ['kaweco-pens', 'greeting-cards'],
  'ty-beanie-babies-terrell': ['ty-stitch-bouncers', 'ty-capybaras', 'ty-hippo-bunny'],
};

export function photosFor(slug: string) {
  return (bySlug[slug] ?? []).map((key) => {
    const file = files[`../assets/shop/${key}.jpg`];
    if (!file || !library[key]) throw new Error(`Missing shop photo: ${key}`);
    const [alt, caption] = library[key];
    return { image: file.default, alt, caption };
  });
}
