/* Community Crumb recipe list. One line per recipe.
   kind:   drinks | cookies | bread | basics | gifts | neighbor
   season: christmas | valentines | spring | summer | fall | year-round
   diet:   only tags we have checked for every ingredient.
           gluten-free | sugar-free | dairy-free | egg-free | nut-free | no-alcohol | no-coffee | kid-friendly
   url:    leave "" until the recipe page is live (shows "Recipe coming soon"). */
window.CRUMB_RECIPES = [
  {slug:"valley-sips-peppermint-eggnog-latte", title:"Peppermint Eggnog Latte, 3 ways",
   blurb:"Classic 21+, no alcohol, or a no-coffee steamer, so everyone gets a mug.",
   kind:"drinks", series:"Valley Sips", season:["christmas"], diet:["no-alcohol","no-coffee","kid-friendly"],
   img:"img/drink-peppermint-eggnog-latte.png", url:"valley-sips-peppermint-eggnog-latte.html", added:"2026-12-16"},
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
  season:{christmas:"Christmas",valentines:"Valentine's",spring:"Spring & Easter",summer:"Summer & July 4th",fall:"Fall & Halloween","year-round":"Year-round"},
  diet:{"gluten-free":"Gluten-free","sugar-free":"Sugar-free","dairy-free":"Dairy-free","egg-free":"Egg-free","nut-free":"Nut-free","no-alcohol":"No alcohol","no-coffee":"No coffee","kid-friendly":"Kid-friendly"}
};
