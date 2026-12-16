/* Community Crumb recipe list. One line per recipe.
   kind:   drinks | cookies | bread | basics | gifts | neighbor
   season: christmas | new-year | winter | valentines | spring | summer | fall | year-round
   diet:   only tags we have checked for every ingredient.
           gluten-free | sugar-free | dairy-free | egg-free | nut-free | no-alcohol | no-coffee | kid-friendly
   url:    leave "" until the recipe page is live (shows "Recipe coming soon"). */
window.CRUMB_RECIPES = [
  {slug:"valley-sips-peppermint-eggnog-latte", title:"Peppermint Eggnog Latte, 3 ways",
   blurb:"Classic 21+, no alcohol, or a no-coffee steamer, so everyone gets a mug.",
   kind:"drinks", series:"Valley Sips", season:["christmas"], diet:["no-alcohol","no-coffee","kid-friendly"],
   img:"img/drink-peppermint-eggnog-latte.png", url:"valley-sips-peppermint-eggnog-latte.html", added:"2026-12-16"},
  {slug:"valley-sips-gingerbread-hot-cocoa", title:"Gingerbread Hot Cocoa, 3 ways",
   blurb:"Classic 21+, a no-alcohol gingerbread mocha, or the plain cocoa the kids will want seconds of.",
   kind:"drinks", series:"Valley Sips", season:["christmas"], diet:["no-alcohol","no-coffee","kid-friendly"],
   img:"img/drink-gingerbread-hot-cocoa.png", url:"valley-sips-gingerbread-hot-cocoa.html", added:"2026-12-23"},
  {slug:"valley-sips-sparkling-cranberry-punch", title:"Sparkling Cranberry Punch, 3 ways",
   blurb:"Classic 21+, a no-alcohol grown-up fizz, and a kids' cranberry float.",
   kind:"drinks", series:"Valley Sips", season:["new-year", "winter"], diet:["no-alcohol","no-coffee"],
   img:"img/drink-sparkling-cranberry-punch.png", url:"valley-sips-sparkling-cranberry-punch.html", added:"2026-12-30"},
  {slug:"valley-sips-maple-cinnamon-steamer", title:"Maple Cinnamon Steamer, 3 ways",
   blurb:"Classic 21+, a no-alcohol maple latte, or the plain steamer, warm milk and real maple with no coffee at all.",
   kind:"drinks", series:"Valley Sips", season:["winter"], diet:["no-alcohol","no-coffee","kid-friendly"],
   img:"img/drink-maple-cinnamon-steamer.png", url:"valley-sips-maple-cinnamon-steamer.html", added:"2027-01-06"},
  {slug:"valley-sips-hot-spiced-apple-cider", title:"Hot Spiced Apple Cider, 3 ways",
   blurb:"Classic 21+, a no-alcohol cranberry apple cider, or the classic cider that fills the house with the smell of winter.",
   kind:"drinks", series:"Valley Sips", season:["winter"], diet:["no-alcohol","no-coffee","kid-friendly"],
   img:"img/drink-hot-spiced-apple-cider.png", url:"valley-sips-hot-spiced-apple-cider.html", added:"2027-01-13"},
  {slug:"valley-sips-cinnamon-spiced-hot-chocolate", title:"Cinnamon Spiced Hot Chocolate, 3 ways",
   blurb:"Classic 21+, a no-alcohol spiced mocha, or the plain hot chocolate with a little warm kick.",
   kind:"drinks", series:"Valley Sips", season:["winter"], diet:["no-alcohol","no-coffee"],
   img:"img/drink-cinnamon-spiced-hot-chocolate.png", url:"valley-sips-cinnamon-spiced-hot-chocolate.html", added:"2027-01-20"},
  {slug:"valley-sips-honey-lemon-ginger-warm-up", title:"Honey Lemon Ginger Warm-Up, 3 ways",
   blurb:"A classic hot toddy 21+, a no-alcohol version with black tea, or plain hot water with honey, lemon and fresh ginger.",
   kind:"drinks", series:"Valley Sips", season:["winter"], diet:["no-alcohol","no-coffee"],
   img:"img/drink-honey-lemon-ginger-warm-up.png", url:"valley-sips-honey-lemon-ginger-warm-up.html", added:"2027-01-27"},
  {slug:"millionaire-shortbread", title:"Millionaire Shortbread", blurb:"Buttery shortbread, caramel and chocolate in one bite.",
   kind:"cookies", season:["christmas"], diet:[], img:"", url:""},
  {slug:"gingerbread-men", title:"Gingerbread Men", blurb:"Soft, spiced and made for decorating with kids.",
   kind:"cookies", season:["christmas"], diet:["kid-friendly"], img:"", url:""},
  {slug:"thumbprint-cookies", title:"Thumbprint Cookies", blurb:"Vanilla or chocolate, with raspberry, lemon or orange filling.",
   kind:"cookies", season:["year-round"], diet:[], img:"", url:""},
  {slug:"triple-chocolate-chip", title:"Triple Chocolate Chip", blurb:"For when one kind of chocolate isn't enough.",
   kind:"cookies", season:["year-round"], diet:[], img:"", url:""},
  {slug:"oatmeal-chocolate-chip-pecan", title:"Oatmeal Chocolate Chip Pecan", blurb:"Chewy, nutty and a little old-fashioned.",
   kind:"cookies", season:["year-round"], diet:[], img:"", url:""},
  {slug:"organic-artisan-sourdough", title:"Organic Artisan Sourdough", blurb:"The everyday loaf, plus flavors like cheese jalapeño and lemon blueberry.",
   kind:"bread", season:["year-round"], diet:[], img:"img/bread-jalapeno.jpg", url:""}
];
window.CRUMB_LABELS = {
  kind:{drinks:"Drinks · Valley Sips",cookies:"Cookies",bread:"Bread & Sourdough",basics:"Baking Basics",gifts:"Gifts & Treat Boxes",neighbor:"Neighbor Recipes"},
  season:{christmas:"Christmas","new-year":"New Year's",winter:"Winter",valentines:"Valentine's",spring:"Spring & Easter",summer:"Summer & July 4th",fall:"Fall & Halloween","year-round":"Year-round"},
  diet:{"gluten-free":"Gluten-free","sugar-free":"Sugar-free","dairy-free":"Dairy-free","egg-free":"Egg-free","nut-free":"Nut-free","no-alcohol":"No alcohol","no-coffee":"No coffee","kid-friendly":"Kid-friendly"}
};
