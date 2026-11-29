// SEO copy for category pages. EDIT THIS FILE to change any category text -- no
// component needs to be touched.
//
// Keys are category slugs (the last part of /product-category/.../<slug>/).
// Categories that are not listed here still get a keyword title + description
// from the generic helpers at the bottom, plus the admin "description" field.
//
// For each category you can set:
//   title        <title> without the brand (" | Suti Saree" is added automatically)
//   description  meta description, aim for <= 155 characters
//   h1           the visible page heading (defaults to the category name)
//   intro        2-3 line paragraph shown ABOVE the product grid (page 1 only)
//   sections     buying-guide blocks shown BELOW the grid (page 1 only)
//   faqs         visible FAQ + FAQPage JSON-LD (page 1 only). Keep answers in
//                plain text: what you write here is exactly what Google reads.
//   links        "Explore more" links below the FAQ. kind "category" = a category
//                slug, kind "tag" = a /product-tag/ slug. A link whose slug does
//                not exist in the store is skipped automatically (never a 404 link).
//
// The copy sticks to what the store already tells shoppers elsewhere: handloom
// pieces sourced directly from weavers across India, free delivery, easy returns.

import { BRAND_NAME } from '@/lib/seo-site';

export interface CategorySeoSection {
  heading: string;
  body: string;
}

export interface CategorySeoFaq {
  question: string;
  answer: string;
}

export interface CategorySeoLink {
  label: string;
  kind: 'category' | 'tag';
  slug: string;
}

export interface CategorySeo {
  /** <title> without the brand: " | Suti Saree" is added by categorySeoTitle(). */
  title: string;
  /** Meta description, aim for <= 155 characters. */
  description: string;
  /** Visible <h1>. Falls back to the category name. */
  h1?: string;
  /** Short intro shown above the product grid on page 1. */
  intro?: string;
  /** Buying-guide blocks shown below the grid on page 1. */
  sections: CategorySeoSection[];
  /** FAQ shown below the guide (and emitted as FAQPage JSON-LD). */
  faqs?: CategorySeoFaq[];
  /** Internal links shown at the bottom ("Explore more"). */
  links?: CategorySeoLink[];
}

/**
 * Some categories were imported from WooCommerce with a longer slug. Both slugs
 * read the same copy. (Redirects in next.config.js point at ...silk-sarees-saree/.)
 */
export const CATEGORY_SLUG_ALIASES: Record<string, string> = {
  'silk-sarees-saree': 'silk-sarees',
};

export const CATEGORY_SEO: Record<string, CategorySeo> = {
  'cotton-saree': {
    title: 'Buy Cotton Sarees for Women Online – Pure Cotton',
    description:
      'Shop pure cotton sarees for women: soft handloom and mulmul cotton for office, daily wear and pujas. Direct from weavers. Free delivery, easy returns.',
    h1: 'Cotton Sarees for Women',
    intro:
      'Shop pure cotton sarees for women, from crisp handloom cotton to soft mulmul, in plain, bordered and printed styles. They are light, breathable and easy to drape, which makes them a natural pick for office wear, college and long summer days. Every saree is sourced directly from weaver families across India.',
    sections: [
      {
        heading: 'How to choose a cotton saree',
        body:
          'Start with the occasion. For office and daily wear, a plain or lightly woven cotton saree in a mid-weight weave drapes neatly and stays comfortable through a long day. For pujas and family functions, look for a contrast border, woven buti or a richer shade such as maroon, wine, rama green or navy. Then check the product page for fabric, length and whether a blouse piece is included, so there are no surprises when the saree arrives.',
      },
      {
        heading: 'Handloom cotton, mulmul and other cotton weaves',
        body:
          'Handloom cotton is woven by hand, so it has a slightly textured, natural feel and small variations that machine-made fabric does not. Mulmul (also written malmal) is a very fine, airy cotton that suits hot weather. Tant and begampuri are traditional Bengal cottons with a crisp, comfortable fall. Cotton silk blends add a soft sheen for festive days while staying lighter than pure silk.',
      },
      {
        heading: 'Popular colours and styles in cotton sarees',
        body:
          'Plain cotton sarees in maroon, wine, navy, bottle green and rama green are our most browsed shades, and they pair easily with a contrast blouse. If you prefer a simple everyday look, choose a single-colour saree with a small border. For a festive feel, pick a cotton silk saree with a woven border or sequin work. You can also shop by budget, for example cotton sarees under 500 or under 1000.',
      },
      {
        heading: 'Caring for your cotton saree',
        body:
          'Wash a new cotton saree separately the first time, in cold water with a mild detergent, and dry it in the shade so the colour stays fresh. Iron it on the cotton setting while it is slightly damp. With this simple routine a handloom cotton saree gets softer with every wash.',
      },
    ],
    faqs: [
      {
        question: 'Which cotton saree is best for office wear?',
        answer:
          'A plain or small-border cotton saree in a mid-weight weave works best for office. It drapes neatly, does not cling and stays comfortable for long hours. Solid colours such as navy, grey, maroon and bottle green are easy to pair with a simple blouse.',
      },
      {
        question: 'How can I tell if a cotton saree is pure handloom cotton?',
        answer:
          'Handloom cotton feels soft and slightly textured, and you may notice tiny natural variations in the weave. The reliable way is to buy from a seller that names the fabric clearly. Each saree on our site lists its fabric on the product page, and our sarees come directly from weavers.',
      },
      {
        question: 'How do I wash a cotton saree for the first time?',
        answer:
          'Wash it separately in cold water with a mild detergent, do not soak it for long, and dry it in the shade. This helps the colour settle and avoids it running onto other clothes.',
      },
      {
        question: 'Do cotton sarees shrink or fade?',
        answer:
          'Good cotton can shrink slightly in the first wash, which is why we suggest cold water and shade drying. Deep shades may release a little colour in the first wash, so wash them alone. After that the saree usually stays stable and gets softer.',
      },
      {
        question: 'Does a cotton saree come with a blouse piece?',
        answer:
          'It depends on the saree. The product page tells you whether a blouse piece is included, along with the length and fabric, so please check it before you order.',
      },
      {
        question: 'What is the difference between cotton and cotton silk sarees?',
        answer:
          'A cotton saree is made fully of cotton and is the most breathable choice for daily wear. A cotton silk saree blends cotton with silk threads, so it has a soft sheen and a richer fall for festivals and functions while staying lighter than pure silk.',
      },
      {
        question: 'Which cotton saree colours are best for daily wear?',
        answer:
          'Darker shades such as navy, maroon, wine and bottle green are practical for daily wear because they are easy to repeat and do not show marks easily. Lighter shades suit summer days.',
      },
      {
        question: 'What is a suti (সুতি / सूती) saree?',
        answer:
          'Suti is the Bengali word for cotton, and सूती is the Hindi word. A suti saree is simply a cotton saree: light, breathable and easy to wear every day. Our suti collection includes plain, handloom, mulmul and cotton silk styles.',
      },
      {
        question: 'সুতি শাড়ি কী?',
        answer:
          'সুতি শাড়ি হলো সুতির কাপড়ে তৈরি হালকা ও আরামদায়ক শাড়ি, যা প্রতিদিন পরার জন্য এবং গরমের জন্য উপযুক্ত। আমাদের সংগ্রহে প্লেন, তাঁতের, মলমল ও কটন সিল্ক সুতি শাড়ি পাওয়া যায়।',
      },
      {
        question: 'सूती साड़ी क्या होती है?',
        answer:
          'सूती साड़ी कपास (कॉटन) के धागों से बनी हल्की और आरामदायक साड़ी होती है, जो रोज़ पहनने और गर्मियों के लिए अच्छी रहती है। हमारे कलेक्शन में प्लेन, हैंडलूम, मलमल और कॉटन सिल्क सूती साड़ियाँ मिलती हैं।',
      },
      {
        question: 'Do you offer free delivery and returns on cotton sarees?',
        answer:
          'Yes, we offer free delivery across India and easy returns. The full terms are listed on our Returns & Exchange page.',
      },
    ],
    links: [
      { label: 'Mulmul sarees', kind: 'category', slug: 'mulmul-saree' },
      { label: 'Cotton sarees under 500', kind: 'category', slug: 'under-499-saree' },
      { label: 'Handloom sarees', kind: 'category', slug: 'handloom-saree' },
      { label: 'Tant sarees', kind: 'category', slug: 'tant-saree' },
      { label: 'Begampuri sarees', kind: 'category', slug: 'begampuri-saree' },
      { label: 'Plain sarees', kind: 'category', slug: 'plain-saree' },
      { label: 'Summer sarees', kind: 'category', slug: 'summer-sarees' },
      { label: 'Sarees under 1000', kind: 'tag', slug: 'saree-under-1000' },
    ],
  },

  sarees: {
    title: 'Buy Sarees Online – Cotton, Mulmul & Silk',
    description:
      'Buy sarees online: handloom cotton, mulmul, cotton silk and jamdani sarees from weavers across India. Free delivery and easy returns.',
    h1: 'Sarees Online',
    intro:
      'Browse our full range of handloom sarees: cotton for every day, soft mulmul for warm weather, cotton silk for festivals and traditional weaves such as tant, begampuri and jamdani. Each piece comes straight from the weavers who make it, so you can shop by fabric, colour or budget in one place.',
    sections: [
      {
        heading: 'How to find the right saree',
        body:
          'Use the category bar at the top of the page to jump to a fabric or style, or sort by price to stay within your budget. If you are buying for daily wear or work, choose cotton or mulmul. For weddings, festivals and gifting, cotton silk and silk sarees with richer borders are the usual choice.',
      },
      {
        heading: 'What to check before you order',
        body:
          'Every product page shows the fabric, length, colour and care instructions, and tells you whether a blouse piece is included. Because handloom sarees are woven by hand, small differences in weave and shade are natural and part of their charm. Colours can also look slightly different on different phone screens.',
      },
    ],
    faqs: [
      {
        question: 'Which saree fabric is best for everyday wear?',
        answer:
          'Cotton and mulmul are the most comfortable for daily wear. They are light, breathable and easy to wash and iron at home.',
      },
      {
        question: 'What is the difference between cotton and cotton silk sarees?',
        answer:
          'Cotton silk blends cotton with silk threads. It has a soft sheen like silk but is lighter and easier to wear for long hours, which is why it is popular for festivals and functions.',
      },
      {
        question: 'Are handloom sarees different from machine-made sarees?',
        answer:
          'A handloom saree is woven by hand on a loom, so the weave has a natural texture and tiny variations. Machine-made sarees look more uniform. Buying handloom also supports weaver families directly.',
      },
      {
        question: 'Will the saree look exactly like the photo?',
        answer:
          'We show each saree as accurately as we can, but screen settings and lighting can change how a colour looks. Small variations in weave are normal in handloom pieces.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Mulmul sarees', kind: 'category', slug: 'mulmul-saree' },
      { label: 'Handloom sarees', kind: 'category', slug: 'handloom-saree' },
      { label: 'Silk sarees', kind: 'category', slug: 'silk-sarees-saree' },
      { label: 'Plain sarees', kind: 'category', slug: 'plain-saree' },
      { label: 'Sarees under 500', kind: 'category', slug: 'under-499-saree' },
      { label: 'Sarees under 1000', kind: 'tag', slug: 'saree-under-1000' },
      { label: 'Wedding sarees', kind: 'category', slug: 'wedding-sarees' },
    ],
  },

  'plain-saree': {
    title: 'Buy Plain Sarees Online – Plain Cotton for Women',
    description:
      'Shop plain cotton sarees for women: single-colour cotton and cotton silk sarees in maroon, navy, green, white and more. Direct from weavers. Free delivery.',
    h1: 'Plain Sarees for Women',
    intro:
      'A good plain saree is the most useful piece in a wardrobe. These single-colour cotton and cotton silk sarees look elegant on their own and let you play with blouses, jewellery and dupattas. Pick a classic shade for office, or a bold one with a contrast blouse for a festive look.',
    sections: [
      {
        heading: 'How to style a plain saree',
        body:
          'For a festive look, pair a plain saree with a contrast blouse, for example a maroon saree with a gold or mustard blouse. For office and daily wear, a tone-on-tone blouse keeps things simple and neat. A plain saree also works well with statement jewellery, since the fabric does not compete with it.',
      },
      {
        heading: 'Choosing the colour and fabric',
        body:
          'Dark shades such as navy, wine, bottle green and black are easy to wear again and again. Lighter shades suit summer days. Plain cotton is best for daily use, while plain cotton silk gives a richer fall for functions. A simple woven border adds just enough detail without taking over.',
      },
      {
        heading: 'Care for plain sarees',
        body:
          'Wash solid colours separately the first time, in cold water with a mild detergent, and dry them in the shade. Plain sarees show crease lines clearly, so iron them while slightly damp for a clean finish.',
      },
    ],
    faqs: [
      {
        question: 'Which colour plain saree is best for office?',
        answer:
          'Navy, grey, maroon, bottle green and black are safe, polished choices for office. They are easy to repeat with different blouses.',
      },
      {
        question: 'Can I wear a plain saree to a festival or puja?',
        answer:
          'Yes. Choose a rich colour such as red, maroon, yellow or green and pair it with a contrast or embroidered blouse. A plain cotton silk saree looks especially good for festive days.',
      },
      {
        question: 'Does a plain saree come with a blouse piece?',
        answer:
          'It depends on the saree. The product page tells you if a blouse piece is included, so please check it before ordering.',
      },
      {
        question: 'Are plain sarees only in cotton?',
        answer:
          'No. This collection has plain cotton and plain cotton silk sarees. The fabric is mentioned on every product page.',
      },
      {
        question: 'How do I stop a plain saree from looking flat?',
        answer:
          'Use a contrast blouse, add a border or dupatta, or style it with jewellery. Pleating neatly and using a light starch on cotton also gives a crisp, polished drape.',
      },
    ],
    links: [
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Silk sarees', kind: 'category', slug: 'silk-sarees-saree' },
      { label: 'Mulmul sarees', kind: 'category', slug: 'mulmul-saree' },
      { label: 'Printed sarees', kind: 'category', slug: 'printed-saree' },
      { label: 'Sarees under 500', kind: 'category', slug: 'under-499-saree' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'mulmul-saree': {
    title: 'Mul Cotton Sarees Online – Soft Mulmul Cotton',
    description:
      'Buy soft mul cotton sarees online. Lightweight, breathable handloom mulmul (malmal) for summer, office and daily wear, direct from weavers. Free delivery.',
    h1: 'Mul Cotton Sarees (Mulmul)',
    intro:
      'Mul cotton, also written mulmul or malmal, is a very fine, soft cotton that feels almost weightless on the skin. These handloom mul cotton sarees drape easily, stay cool in hot and humid weather and are gentle for all-day wear, whether you are heading to office, a puja or a family function.',
    sections: [
      {
        heading: 'Why women love mulmul sarees',
        body:
          'Mulmul (also spelled malmal) is woven from fine cotton yarn, so it is airy and soft with a gentle, almost silky hand-feel. It absorbs sweat, lets air through and does not irritate sensitive skin. That is why it is a favourite for long summer days and for anyone who finds heavier cotton warm.',
      },
      {
        heading: 'How to choose and wear mulmul',
        body:
          'Pick a solid or lightly printed mulmul for daily wear and office, and one with a woven or printed border for occasions. Because the fabric is fine, wear a petticoat close to the saree colour and pleat it neatly. A little starch makes the drape crisper if you prefer that look.',
      },
      {
        heading: 'Mulmul, cotton and mul-modal: what is the difference?',
        body:
          'Mulmul is woven from finer yarn than regular handloom cotton, so it is lighter, softer and more fluid. Regular handloom cotton is a little thicker and crisper. You may also see mul-modal, which blends mulmul with modal for a slightly silkier fall. The product page always lists the exact fabric, so check it before you order.',
      },
      {
        heading: 'Plain, printed and block-print mulmul',
        body:
          'Plain mulmul in shades such as maroon, black, green and mustard is the easiest to style and repeat, and it looks lovely with a contrast blouse. Printed and Bagru block-print mulmul adds pattern without adding weight. Some of our mulmul sarees come with a blouse piece and some do not, and the product title and page make this clear.',
      },
      {
        heading: 'Caring for mulmul',
        body:
          'Mulmul is delicate, so wash it gently by hand or on a soft cycle in cold water with a mild detergent. Dry it in the shade and iron on a low to medium setting. Treated well, it keeps its softness for years.',
      },
    ],
    faqs: [
      {
        question: 'What is a mul cotton saree?',
        answer:
          'A mul cotton saree is the same as a mulmul or malmal saree: a saree made from very fine, soft cotton that is light, airy and comfortable in warm weather.',
      },
      {
        question: 'What does 120 count mean in a mul cotton saree?',
        answer:
          'Count describes how fine the cotton yarn is. A higher count such as 120 generally means finer yarn and a softer, lighter cloth. Please check the fabric details on the product page for the exact count of each saree.',
      },
      {
        question: 'मलमल कॉटन साड़ी क्या होती है?',
        answer:
          'मलमल कॉटन साड़ी बहुत बारीक और मुलायम सूती धागों से बनी हल्की साड़ी होती है। यह गर्मी और रोज़ के पहनावे के लिए आरामदायक रहती है। इसे मल कॉटन या मलमल साड़ी भी कहते हैं।',
      },
      {
        question: 'What is a mulmul saree?',
        answer:
          'A mulmul saree is made from very fine, soft cotton. It is light, breathable and comfortable in warm weather. You will also see the same fabric spelled malmal.',
      },
      {
        question: 'Is mulmul see-through?',
        answer:
          'Mulmul is a fine, light fabric, so lighter colours can be slightly sheer. Wearing a petticoat that matches the saree colour solves this. Darker and printed mulmul sarees look more opaque.',
      },
      {
        question: 'Is mulmul good for summer and office wear?',
        answer:
          'Yes. It stays cool and does not feel heavy, so it works well for hot days and long office hours.',
      },
      {
        question: 'How do I wash and iron a mulmul saree?',
        answer:
          'Wash gently by hand or on a soft cycle in cold water, dry in the shade, and iron on a low to medium setting while slightly damp.',
      },
      {
        question: 'Does a mulmul saree come with a blouse piece?',
        answer:
          'It depends on the saree. Some include a blouse piece and some do not. The product title and the product page say clearly whether a blouse piece is included.',
      },
      {
        question: 'Will a mulmul saree shrink or fade in the wash?',
        answer:
          'Cotton can soften and shrink a little on the first wash, and deep colours may release some dye. Wash a new mulmul saree separately in cold water with a mild detergent and dry it in the shade.',
      },
      {
        question: 'What is the difference between mulmul and regular cotton sarees?',
        answer:
          'Mulmul uses finer yarn, so it is lighter, softer and more fluid. Regular handloom cotton is slightly thicker and crisper, and holds pleats more firmly.',
      },
    ],
    links: [
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Malmal cotton sarees', kind: 'category', slug: 'malmal-cotton' },
      { label: 'Summer sarees', kind: 'category', slug: 'summer-sarees' },
      { label: 'Plain sarees', kind: 'category', slug: 'plain-saree' },
      { label: 'Handloom sarees', kind: 'category', slug: 'handloom-saree' },
      { label: 'Sarees under 500', kind: 'category', slug: 'under-499-saree' },
    ],
  },

  'silk-sarees': {
    title: 'Silk Sarees Online – Handloom Silk & Cotton Silk',
    description:
      'Buy silk and cotton silk sarees online. Handloom pieces for weddings, festivals and gifting, sourced directly from weavers across India. Free delivery.',
    h1: 'Silk & Cotton Silk Sarees',
    intro:
      'When the occasion calls for a little more shine, a silk or cotton silk saree is the natural choice. These handloom sarees have a graceful fall, a soft sheen and rich borders for weddings, festivals and gifting, and come directly from weavers across India.',
    sections: [
      {
        heading: 'Silk or cotton silk: which one to pick',
        body:
          'Pure silk has the richest sheen and fall, and is the traditional choice for weddings. Cotton silk blends give you the look of silk with the comfort of cotton, so they are lighter, easier to wear for long hours and a good fit for festivals and family functions. The product page names the exact fabric of each saree.',
      },
      {
        heading: 'Choosing colour and border',
        body:
          'Deep shades such as maroon, wine, rama green, royal blue and mustard suit festive and wedding occasions. A broad woven or zari-style border makes the saree look special even with a simple blouse. For gifting, a soft neutral with a contrast border is a safe pick.',
      },
      {
        heading: 'Taking care of silk',
        body:
          'Dry clean or gently hand wash silk sarees, store them folded in a soft cotton cloth and keep them away from direct sunlight. Change the folds every few months so creases do not set. Avoid spraying perfume directly on the fabric.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between silk and cotton silk sarees?',
        answer:
          'Cotton silk is a blend of cotton and silk threads. It looks rich like silk but is lighter, more breathable and usually easier to maintain.',
      },
      {
        question: 'Which silk saree is good for a wedding?',
        answer:
          'Choose a deep, rich colour with a woven border. Silk and heavier cotton silk sarees photograph well and have a graceful fall for long ceremonies.',
      },
      {
        question: 'How should I store a silk saree?',
        answer:
          'Fold it in a soft cotton or muslin cloth, keep it in a cool, dry place away from sunlight, and refold it every few months to avoid permanent creases.',
      },
      {
        question: 'Can I wash a silk saree at home?',
        answer:
          'Gentle hand washing in cold water with a mild detergent works for many silk and cotton silk sarees, but dry cleaning is the safest choice for heavily woven or dark-coloured pieces. Never wring or twist the fabric.',
      },
      {
        question: 'Is a blouse piece included with silk sarees?',
        answer:
          'It depends on the saree. The product page tells you whether a blouse piece is included, along with the length and fabric.',
      },
    ],
    links: [
      { label: 'Wedding sarees', kind: 'category', slug: 'wedding-sarees' },
      { label: 'Pooja sarees', kind: 'category', slug: 'pooja-sarees' },
      { label: 'Jamdani sarees', kind: 'category', slug: 'jamdani-saree' },
      { label: 'Plain sarees', kind: 'category', slug: 'plain-saree' },
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'malmal-cotton': {
    title: 'Malmal Cotton Sarees Online – Soft Handloom Malmal',
    description:
      'Shop malmal cotton sarees online: soft, light and breathable handloom sarees from weavers across India. Free delivery and easy returns.',
    h1: 'Malmal Cotton Sarees for Women',
    intro:
      'Malmal cotton is one of the softest, most breathable fabrics you can drape. These malmal cotton sarees are light on the skin, easy to carry through a warm day and gentle enough for all-day wear. Choose a plain piece for daily use or one with a woven border for pujas and family gatherings.',
    sections: [
      {
        heading: 'Malmal cotton sarees',
        body:
          'Malmal, also spelled mulmul, is a fine, airy cotton with a gentle, silky feel. These sarees are light to carry and comfortable in warm weather, which makes them ideal for daily wear as well as festive days.',
      },
      {
        heading: 'Choosing and caring for malmal',
        body:
          'Pick a plain malmal saree for everyday use or one with a woven border for occasions. Wash it separately in cold water with a mild detergent and dry it in the shade to keep the colours bright.',
      },
    ],
    faqs: [
      {
        question: 'What is malmal cotton?',
        answer:
          'Malmal, also spelled mulmul, is a very fine, airy cotton with a soft, slightly silky feel. It is woven loosely, so it lets air through and stays comfortable in hot weather.',
      },
      {
        question: 'Is malmal cotton good for summer?',
        answer:
          'Yes. It is light, absorbs sweat and dries quickly, which makes it one of the most comfortable sarees for hot and humid days.',
      },
      {
        question: 'How do I wash a malmal saree?',
        answer:
          'Wash it separately in cold water with a mild detergent, do not wring it hard, and dry it in the shade. Iron on a low cotton setting while slightly damp.',
      },
      {
        question: 'Will the saree look exactly like the photo?',
        answer:
          'We show each saree as accurately as we can, but screen settings and lighting can change how a colour looks. Small variations in weave are normal in handloom pieces.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Mulmul sarees', kind: 'category', slug: 'mulmul-saree' },
      { label: 'Summer sarees', kind: 'category', slug: 'summer-sarees' },
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Plain sarees', kind: 'category', slug: 'plain-saree' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'handloom-saree': {
    title: 'Handloom Sarees for Women Online – Direct from Weavers',
    description:
      'Shop authentic handloom sarees for women: handwoven cotton, begampuri, jamdani and tant sarees from weavers across India. Free delivery.',
    h1: 'Handloom Sarees for Women',
    intro:
      'Every saree in this collection is woven by hand on a loom, not made on a power machine. You will find handloom cotton, begampuri, tant, jamdani and cotton silk sarees, sourced directly from weavers across India. Small variations in weave and shade are a sign of real handwork.',
    sections: [
      {
        heading: 'What makes a saree handloom',
        body:
          'A handloom saree is woven by hand on a loom, not produced on a power machine. Each piece takes time and skill, and small variations in the weave or colour are a sign of that handwork. Buying handloom also supports weaver families directly.',
      },
      {
        heading: 'Our handloom collection',
        body:
          'This collection brings together handwoven cotton sarees, begampuri, tant, jamdani and cotton silk sarees. Every product page lists the fabric, length and care so you can choose with confidence.',
      },
    ],
    faqs: [
      {
        question: 'How can I tell a handloom saree from a machine-made one?',
        answer:
          'Handloom sarees have a slightly irregular, natural texture and tiny variations in the weave and border. Machine-made sarees look perfectly uniform. Each product page lists the fabric so you know what you are buying.',
      },
      {
        question: 'Are handloom sarees comfortable for daily wear?',
        answer:
          'Yes, handloom cotton sarees are breathable and soften with every wash, which makes them a good choice for daily wear and office.',
      },
      {
        question: 'How should I care for a handloom saree?',
        answer:
          'Wash gently in cold water with a mild detergent, dry in the shade and iron on the cotton setting. Wash dark colours separately the first few times.',
      },
      {
        question: 'Why does a handloom saree cost more than a printed one?',
        answer:
          'A handloom saree takes hours of skilled work on the loom. You are paying for the craft and the fabric, and your purchase supports weaver families directly.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Begampuri sarees', kind: 'category', slug: 'begampuri-saree' },
      { label: 'Tant sarees', kind: 'category', slug: 'tant-saree' },
      { label: 'Jamdani sarees', kind: 'category', slug: 'jamdani-saree' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'begampuri-saree': {
    title: 'Begumpuri Sarees Online – Handloom Begampuri Cotton',
    description:
      'Shop handloom begumpuri (begampuri) cotton sarees online. Soft Bengal weave with contrast borders, direct from weavers. Free delivery and easy returns.',
    h1: 'Begumpuri Sarees (Begampuri Cotton)',
    intro:
      'Begumpuri, also written begampuri, is a traditional Bengal handloom cotton saree known for its light, soft feel and simple woven borders. It is easy to drape, comfortable through a long day and gentle on warm weather, which is why it suits office, travel, daily wear and small gatherings. Browse our begumpuri collection, sourced directly from weavers, and check each product page for the fabric, length and blouse details.',
    sections: [
      {
        heading: 'What is a begumpuri saree?',
        body:
          'The begumpuri saree takes its name from Begumpur in the Hooghly district of West Bengal, a handloom weaving area. It is a cotton saree with a light, softly woven body, usually finished with a contrast border and pallu. Simple stripes, checks and small temple-style motifs are common, and the overall look is understated rather than heavy.',
      },
      {
        heading: 'How a begumpuri saree is woven',
        body:
          'Traditionally the saree is woven by hand on a pit loom or frame loom, using fine cotton yarn. The border and pallu are woven into the cloth rather than printed on it, so the pattern looks the same on both sides. Because every piece is made by hand, tiny differences in weave and shade from one saree to the next are natural and are part of what makes handloom special.',
      },
      {
        heading: 'How to tell an original begumpuri from a look-alike',
        body:
          'A real handloom begumpuri feels soft and light, with a slightly crisp hand that relaxes after the first wash. Look for borders and stripes that are woven into the fabric, and expect small, natural irregularities. Be careful with a very sheer, shiny or perfectly uniform saree sold at a very low price, since it is likely to be machine-made. Always read the fabric details on the product page so you know exactly what you are buying.',
      },
      {
        heading: 'Begumpuri vs tant: what is the difference?',
        body:
          'Both are Bengal cotton sarees. Tant is usually crisper and a little heavier, with a firm fall, while begumpuri is softer and lighter and drapes more fluidly. If you want a saree that feels airy and easy to wear for long hours, begumpuri is a good choice. If you like a crisp, starched look, tant is worth a look too.',
      },
      {
        heading: 'Styling a begumpuri saree',
        body:
          'For office, pair a plain or striped begumpuri with a simple matching blouse and minimal jewellery. For a puja or family gathering, choose a contrast blouse and add oxidised or silver jewellery. If you like sharper pleats, a light starch helps the pleats hold, and a belt keeps the drape neat during travel.',
      },
      {
        heading: 'Caring for your begumpuri saree',
        body:
          'Wash a new begumpuri separately the first time in cold water with a mild detergent, and dry it in the shade. Iron it on the cotton setting while slightly damp. Store it folded in a clean cotton cloth, away from damp corners, and the saree will keep getting softer with every wash.',
      },
    ],
    faqs: [
      {
        question: 'What is a begumpuri saree?',
        answer:
          'Begumpuri (also spelled begampuri) is a Bengal handloom cotton saree from the Begumpur area of Hooghly. It is light and soft, usually with a contrast border and simple woven stripes or motifs.',
      },
      {
        question: 'What is the difference between begumpuri and tant sarees?',
        answer:
          'Tant is typically crisper and slightly heavier, while begumpuri is softer, lighter and more fluid. Both are Bengal cotton sarees and both are comfortable for daily wear.',
      },
      {
        question: 'How can I identify an original handloom begumpuri saree?',
        answer:
          'Check that the borders and stripes are woven in, not printed, and that the cloth feels soft and light with small natural irregularities. Very sheer, shiny or perfectly uniform sarees at a very low price are usually machine-made. Read the fabric details on the product page before you order.',
      },
      {
        question: 'Is a begumpuri saree good for daily wear and office?',
        answer:
          'Yes. It is breathable, light and easy to wash, so it works well for daily wear, office and travel.',
      },
      {
        question: 'Does a begumpuri saree need starching?',
        answer:
          'It is not necessary. Begumpuri is soft by nature. A light starch is optional if you prefer crisper pleats.',
      },
      {
        question: 'How do I wash a begumpuri saree?',
        answer:
          'Wash it separately the first time in cold water with a mild detergent, dry it in the shade and iron it on the cotton setting while slightly damp.',
      },
      {
        question: 'Will the saree look exactly like the photo?',
        answer:
          'We show each saree as accurately as we can, but screen settings and lighting can change how a colour looks. Small variations in weave are normal in handloom pieces.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Handloom sarees', kind: 'category', slug: 'handloom-saree' },
      { label: 'Tant sarees', kind: 'category', slug: 'tant-saree' },
      { label: 'Jamdani sarees', kind: 'category', slug: 'jamdani-saree' },
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Mulmul sarees', kind: 'category', slug: 'mulmul-saree' },
      { label: 'Plain sarees', kind: 'category', slug: 'plain-saree' },
      { label: 'Sarees under 1000', kind: 'tag', slug: 'saree-under-1000' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'jamdani-saree': {
    title: 'Jamdani Sarees Online – Handloom Dhakai Jamdani',
    description:
      'Shop handloom jamdani sarees online: fine woven motifs and light, graceful drape. Direct from weavers across India. Free delivery and easy returns.',
    h1: 'Jamdani Sarees',
    intro:
      'In a jamdani saree the motifs are woven into the fabric itself, giving it a fine, textured look and a light, graceful fall. These handloom jamdani sarees come directly from weavers and suit weddings, pujas and festive evenings.',
    sections: [
      {
        heading: 'The art of the jamdani saree',
        body:
          'Jamdani is one of the most admired handloom weaves. The motifs are woven into the fabric itself, which gives the saree a fine, textured look and a light, graceful fall. It suits weddings, pujas and festive evenings.',
      },
      {
        heading: 'Care for jamdani',
        body:
          'Handle jamdani gently. Hand wash in cold water or dry clean, dry in the shade and store folded in a soft cotton cloth.',
      },
    ],
    faqs: [
      {
        question: 'What makes a jamdani saree special?',
        answer:
          'The motifs are woven into the cloth while it is on the loom, not printed or embroidered on top. This gives jamdani its fine, lightly raised pattern.',
      },
      {
        question: 'Is jamdani suitable for weddings and festivals?',
        answer:
          'Yes. Jamdani has a graceful, festive look and is a popular choice for pujas, weddings and family functions.',
      },
      {
        question: 'How should I wash and store a jamdani saree?',
        answer:
          'Hand wash gently in cold water or dry clean, dry in the shade and store folded in a soft cotton cloth. Avoid hanging it for long periods.',
      },
      {
        question: 'Will the saree look exactly like the photo?',
        answer:
          'We show each saree as accurately as we can, but screen settings and lighting can change how a colour looks. Small variations in weave are normal in handloom pieces.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Handloom sarees', kind: 'category', slug: 'handloom-saree' },
      { label: 'Wedding sarees', kind: 'category', slug: 'wedding-sarees' },
      { label: 'Silk sarees', kind: 'category', slug: 'silk-sarees-saree' },
      { label: 'Pooja sarees', kind: 'category', slug: 'pooja-sarees' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'tant-saree': {
    title: 'Tant Sarees Online – Bengal Handloom Cotton Tant',
    description:
      'Buy tant sarees online: crisp, light Bengal handloom cotton sarees with woven borders. Direct from weavers across India. Free delivery.',
    h1: 'Tant Sarees (Bengal Handloom Cotton)',
    intro:
      'Tant is the classic Bengal cotton saree: light, crisp and made for humid weather and long days. These tant sarees come with clean woven borders and are sourced directly from weavers. They are easy to drape and a staple for daily wear, office and festive days.',
    sections: [
      {
        heading: 'Tant, the saree of Bengal',
        body:
          'Tant is a classic Bengal cotton saree, light and crisp with a clean woven border. It is made for humid weather and long days, and it has been a staple in Bengali homes for generations.',
      },
      {
        heading: 'Care for tant',
        body:
          'Wash in cold water with mild detergent and dry in the shade. A light starch before ironing keeps the traditional crisp finish.',
      },
    ],
    faqs: [
      {
        question: 'What is a tant saree?',
        answer:
          'Tant is a traditional Bengal handloom cotton saree, light and crisp with a woven border. It is designed for hot, humid weather.',
      },
      {
        question: 'How do I keep the crisp finish of a tant saree?',
        answer:
          'Wash in cold water with a mild detergent, dry in the shade and use a light starch before ironing.',
      },
      {
        question: 'Is tant good for daily wear?',
        answer:
          'Yes. It is light, breathable and easy to maintain, which makes it a long-time favourite for everyday wear.',
      },
      {
        question: 'Will the saree look exactly like the photo?',
        answer:
          'We show each saree as accurately as we can, but screen settings and lighting can change how a colour looks. Small variations in weave are normal in handloom pieces.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Handloom sarees', kind: 'category', slug: 'handloom-saree' },
      { label: 'Begampuri sarees', kind: 'category', slug: 'begampuri-saree' },
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Summer sarees', kind: 'category', slug: 'summer-sarees' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'pooja-sarees': {
    title: 'Pooja Sarees Online – Sarees for Puja & Festivals',
    description:
      'Shop pooja sarees online: soft cotton and cotton silk sarees in auspicious colours for puja, festivals and family functions. Free delivery.',
    h1: 'Pooja Sarees for Puja & Festivals',
    intro:
      'For puja you want a saree that is comfortable through long rituals and still looks graceful. This collection has soft cotton and cotton silk sarees in festive colours such as red, maroon, yellow, green and wine, with visible borders or woven designs that feel special without being heavy.',
    sections: [
      {
        heading: 'Sarees for puja and festivals',
        body:
          'For puja, you want a saree that feels comfortable through long rituals and still looks graceful. This collection has soft cotton and cotton silk sarees in colours often chosen for festivals, such as red, maroon, yellow, green and wine.',
      },
      {
        heading: 'Choosing a puja saree',
        body:
          'A saree with a visible border or woven design feels festive without being heavy. Check the product page for fabric and whether a blouse piece is included.',
      },
    ],
    faqs: [
      {
        question: 'Which colours are usually chosen for puja?',
        answer:
          'Red, maroon, yellow, green and wine are popular festive colours. Choose whichever suits the occasion and your family custom.',
      },
      {
        question: 'Which fabric is best for a puja saree?',
        answer:
          'Soft cotton or cotton silk is a good choice. Both are comfortable for sitting through long rituals and look festive with a border.',
      },
      {
        question: 'Is a blouse piece included?',
        answer:
          'This varies by product. Each product page states whether a blouse piece is included, so please check before ordering.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Wedding sarees', kind: 'category', slug: 'wedding-sarees' },
      { label: 'Silk sarees', kind: 'category', slug: 'silk-sarees-saree' },
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Jamdani sarees', kind: 'category', slug: 'jamdani-saree' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'wedding-sarees': {
    title: 'Wedding Sarees Online – Handloom Silk & Cotton Silk',
    description:
      'Shop wedding sarees online: handloom cotton silk and silk sarees for brides, guests and family functions. Direct from weavers. Free delivery.',
    h1: 'Wedding Sarees',
    intro:
      'Weddings call for sarees with richness and grace. This collection brings handloom silk and cotton silk sarees with woven borders and festive colours, for the bride, the family and guests. Every saree is sourced directly from weavers across India.',
    sections: [
      {
        heading: 'Sarees for weddings and receptions',
        body:
          'Weddings call for sarees with richness and grace. Our wedding collection brings handloom silk and cotton silk sarees with woven borders and festive colours, for the bride, the family and guests alike.',
      },
      {
        heading: 'Planning ahead',
        body:
          'Order well before the event so you have time to match a blouse and fall. Each product page lists the fabric, length and whether a blouse piece is included.',
      },
    ],
    faqs: [
      {
        question: 'Which sarees are suitable for a wedding guest?',
        answer:
          'Cotton silk and silk sarees with a woven border are a popular choice. They look festive and are comfortable to wear for long hours.',
      },
      {
        question: 'How early should I order for an event?',
        answer:
          'Order well before the date so you have time to match a blouse and fall, and to use our easy returns if the colour is not what you expected.',
      },
      {
        question: 'What is the difference between silk and cotton silk?',
        answer:
          'Silk is made entirely of silk threads. Cotton silk blends cotton with silk, so it keeps a soft sheen but is lighter and easier to wear all day.',
      },
      {
        question: 'Will the saree look exactly like the photo?',
        answer:
          'We show each saree as accurately as we can, but screen settings and lighting can change how a colour looks. Small variations in weave are normal in handloom pieces.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Silk sarees', kind: 'category', slug: 'silk-sarees-saree' },
      { label: 'Jamdani sarees', kind: 'category', slug: 'jamdani-saree' },
      { label: 'Pooja sarees', kind: 'category', slug: 'pooja-sarees' },
      { label: 'Handloom sarees', kind: 'category', slug: 'handloom-saree' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'summer-sarees': {
    title: 'Summer Sarees Online – Light Cotton & Mulmul Sarees',
    description:
      'Shop summer sarees online: light, breathable cotton and mulmul sarees that stay cool in hot weather. Direct from weavers. Free delivery.',
    h1: 'Summer Sarees – Light Cotton & Mulmul',
    intro:
      'In hot, humid weather the fabric makes all the difference. These summer sarees are light cotton and mulmul pieces that let air through, absorb sweat and feel soft against the skin, so you stay comfortable from morning to evening.',
    sections: [
      {
        heading: 'Sarees that stay cool',
        body:
          'In hot, humid weather the right fabric matters. Light cotton and mulmul sarees let air through, absorb sweat and feel soft against the skin, so you can stay comfortable from morning to evening.',
      },
      {
        heading: 'Colours for summer',
        body:
          'Pastels, whites and soft prints reflect heat and look fresh. For a bolder look, pick a rich solid colour with a light border.',
      },
    ],
    faqs: [
      {
        question: 'Which saree fabric is best for summer?',
        answer:
          'Cotton and mulmul are the best choices. They are light and breathable and dry quickly.',
      },
      {
        question: 'Which colours keep you cool?',
        answer:
          'Pastels, whites and soft prints reflect heat and look fresh. A rich solid colour with a light border also works well.',
      },
      {
        question: 'Can I wear these sarees to the office?',
        answer:
          'Yes. Plain or small-border cotton and mulmul sarees look neat and professional, and stay comfortable through a long workday.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Mulmul sarees', kind: 'category', slug: 'mulmul-saree' },
      { label: 'Malmal cotton sarees', kind: 'category', slug: 'malmal-cotton' },
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Tant sarees', kind: 'category', slug: 'tant-saree' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },

  'winter-saree': {
    title: 'Winter Sarees for Women Online – Warm Sarees',
    description:
      'Shop winter sarees for women online: comfortable sarees for the cold season from Suti Saree. Direct from weavers across India. Free delivery and easy returns.',
    h1: 'Winter Sarees for Women',
    intro:
      'Winter is wedding and festival season, and a saree should keep you comfortable as well as look good. This collection brings together sarees that suit cooler weather, in richer shades and fuller weaves, sourced directly from weaver families across India. Browse by colour and fabric, then check the product page for the exact fabric and length.',
    sections: [
      {
        heading: 'How to choose a saree for winter',
        body:
          'In cold weather, look for a firmer, mid-weight weave that feels cosy rather than very sheer. Cotton silk and thicker handloom cotton are easy to wear and drape well, and deeper shades such as maroon, wine, bottle green, navy and mustard suit the season. Always read the fabric details on the product page so you know exactly what you are buying.',
      },
      {
        heading: 'Styling a saree in the cold',
        body:
          'Pair your saree with a full-sleeve or elbow-length blouse, and add a shawl, stole or a light jacket for evenings. A contrast blouse in a rich colour such as gold, mustard or maroon lifts a plain saree for winter weddings and pujas. Dark shades also hide the odd crease from travel, which helps during the busy season.',
      },
      {
        heading: 'Caring for winter sarees',
        body:
          'Wash a new saree separately the first time, in cold water with a mild detergent, and dry it in the shade. Iron it on a low setting while slightly damp. Store sarees folded in a clean cotton cloth, away from damp corners, so they stay fresh through the season.',
      },
    ],
    faqs: [
      {
        question: 'Which saree fabric is best for winter?',
        answer:
          'Cotton silk and thicker handloom cotton are comfortable choices for winter. They have a fuller fall than very light fabrics. The product page lists the exact fabric of each saree, so please check it before you order.',
      },
      {
        question: 'Which colours suit a winter saree?',
        answer:
          'Rich, deeper shades such as maroon, wine, bottle green, navy, mustard and rust are popular for winter weddings and festivals.',
      },
      {
        question: 'How do I stay warm while wearing a saree?',
        answer:
          'Wear a full-sleeve or elbow-length blouse and add a shawl, stole or jacket. Many women also wear a thin thermal layer under the blouse on very cold days.',
      },
      {
        question: 'Do you offer free delivery and returns on winter sarees?',
        answer:
          'Yes, we offer free delivery across India and easy returns. The full terms are listed on our Returns & Exchange page.',
      },
    ],
    links: [
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Silk sarees', kind: 'category', slug: 'silk-sarees-saree' },
      { label: 'Handloom sarees', kind: 'category', slug: 'handloom-saree' },
      { label: 'Wedding sarees', kind: 'category', slug: 'wedding-sarees' },
      { label: 'Pooja sarees', kind: 'category', slug: 'pooja-sarees' },
      { label: 'Festive sarees', kind: 'category', slug: 'festive-sarees' },
      { label: 'Plain sarees', kind: 'category', slug: 'plain-saree' },
    ],
  },

  'under-499-saree': {
    title: 'Sarees Under 500 – Budget Cotton Sarees Online',
    description:
      'Shop sarees under ₹500: soft, everyday cotton sarees direct from weavers across India. Free delivery and easy returns.',
    h1: 'Sarees Under ₹500',
    intro:
      'Looking for a comfortable saree on a small budget? This collection brings together sarees under ₹500, including simple cotton pieces that are easy to wear for daily use, college or a regular workday. Every saree is sourced directly from weavers across India.',
    sections: [
      {
        heading: 'Getting the best value under ₹500',
        body:
          'Plain and small-border cotton sarees give the best value for regular wear, since they wash easily and last long. Check each product page for fabric, length and whether a blouse piece is included before you order.',
      },
    ],
    faqs: [
      {
        question: 'Which fabric is best for a saree under 500?',
        answer:
          'Cotton is the best choice at this price. It is breathable, easy to wash and comfortable for daily wear.',
      },
      {
        question: 'Can I wear a budget saree to the office?',
        answer:
          'Yes. A plain or small-border cotton saree looks neat and professional, and stays comfortable through the day.',
      },
      {
        question: 'Is delivery free and can I return a saree?',
        answer:
          'Yes, we offer free delivery across India and easy returns. Please read the Returns & Exchange page for the full terms.',
      },
    ],
    links: [
      { label: 'Cotton sarees for women', kind: 'category', slug: 'cotton-saree' },
      { label: 'Plain sarees', kind: 'category', slug: 'plain-saree' },
      { label: 'Sarees under 1000', kind: 'tag', slug: 'saree-under-1000' },
      { label: 'All sarees', kind: 'category', slug: 'sarees' },
    ],
  },
};

const BRAND = BRAND_NAME;

/** Keyword-rich <title> including the brand. */
export function categorySeoTitle(name: string, slug: string): string {
  const mapped = getCategorySeo(slug);
  if (mapped) return `${mapped.title} | ${BRAND}`;
  const long = `${name} Online – Direct from Weavers | ${BRAND}`;
  return long.length <= 62 ? long : `${name} | ${BRAND}`;
}

/** Meta description (<= ~160 characters). */
export function categorySeoDescription(name: string, slug: string, adminDescription?: string | null): string {
  const mapped = getCategorySeo(slug);
  if (mapped) return mapped.description;
  const admin = (adminDescription || '').trim();
  if (admin) return admin.length <= 160 ? admin : `${admin.slice(0, 157).replace(/\s+\S*$/, '')}...`;
  return `Shop ${name} online at ${BRAND}. Handloom pieces sourced directly from weavers across India, with free delivery and easy returns.`;
}

export function getCategorySeoSections(slug: string): CategorySeoSection[] {
  return getCategorySeo(slug)?.sections ?? [];
}

/** Maps an aliased slug (e.g. silk-sarees-saree) to the key used in CATEGORY_SEO. */
export function resolveCategorySeoKey(slug: string): string {
  return CATEGORY_SLUG_ALIASES[slug] ?? slug;
}

export function getCategorySeo(slug: string): CategorySeo | undefined {
  return CATEGORY_SEO[resolveCategorySeoKey(slug)];
}

/** True when this category has the full new layout (visible intro, FAQ, links). */
export function hasRichCategoryContent(slug: string): boolean {
  const c = getCategorySeo(slug);
  return !!(c && c.intro && c.faqs && c.faqs.length > 0);
}
