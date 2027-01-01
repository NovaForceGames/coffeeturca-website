
var PRODUCTS = [
{"id":1,"name":"Hazelnut Cream","slug":"hazelnut-cream","cat":"Flavored Coffee","groups":["flavored"],"badge":"★ Best Seller","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":["Frangelico-like aroma","Cream","Full-bodied"],"desc":"A best seller, with a Frangelico-like aroma, cream and a full-bodied flavor. This hazelnut cream coffee is rich, smooth and easy to see why it leads the range.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/2eab4a634b36.jpg"},
{"id":2,"name":"Vanilla","slug":"vanilla","cat":"Flavored Coffee","groups":["flavored"],"badge":"Most Popular","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Exceedingly smooth","Sweet","Gentle cup"],"desc":"Exceedingly smooth and sweet, this vanilla is one of the most popular flavors in the range. It is a gentle, crowd-pleasing cup that is easy to enjoy any time.","img":"photos/p/064ced362109.jpg","scene":"photos/p/c8a9122bf5b0.jpg"},
{"id":3,"name":"Hawaiian Hazelnut","slug":"hawaiian-hazelnut","cat":"Flavored Coffee","groups":["flavored"],"badge":"Tropical Twist","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Hazelnut heart","Tropical twist","Smooth"],"desc":"This sensational addition to the lineup takes the most popular flavor — hazelnut — and gives it a tropical twist. It is a smooth cup with a warm nutty heart and a breezy finish.","img":"photos/p/064ced362109.jpg","scene":"photos/p/aaab67db5b88.jpg"},
{"id":4,"name":"Caramel Hazelnut","slug":"caramel-hazelnut","cat":"Flavored Coffee","groups":["flavored"],"badge":"Two Favorites in One","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Sweet caramel","Warm hazelnut","Beautifully blended"],"desc":"Caramel and hazelnut, blended in one cup — sweet caramel up front, warm hazelnut in the finish. It drinks well black, and a splash of milk turns it into a dessert coffee. Whole bean or ground (coarse, autodrip or fine), in a sealed 1 lb bag.","img":"photos/p/064ced362109.jpg","scene":"photos/p/2d6b373fb5e8.jpg"},
{"id":5,"name":"French Vanilla","slug":"french-vanilla-2","cat":"Flavored Coffee","groups":["flavored"],"badge":"Year-Round Classic","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":["Rich & buttery","Soft vanilla","Indulgent finish"],"desc":"A rich and buttery take on French vanilla. This smooth cup is soft and indulgent, with the buttery vanilla flavor carrying through to the finish.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/a1eb164bdc61.jpg"},
{"id":6,"name":"Peanut Butter Cup","slug":"peanut-butter-cup","cat":"Flavored Coffee","groups":["flavored"],"badge":"Gift Favorite","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Smooth chocolate","Creamy peanut butter","Rich & satisfying"],"desc":"Smooth chocolate and creamy peanut butter come together in this indulgent cup. The two flavors melt into each other for a rich, satisfying sip.","img":"photos/p/064ced362109.jpg","scene":"photos/p/95297126ebe3.jpg"},
{"id":7,"name":"Birthday Cake","slug":"birthday-cake","cat":"Flavored Coffee","groups":["flavored"],"badge":"Celebration Pick","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Birthday cake flavor","Festive","Fun in a cup"],"desc":"This coffee tastes so much like the real thing, it should have a candle. Every cup is a small celebration of that familiar birthday cake flavor.","img":"photos/p/064ced362109.jpg","scene":"photos/p/dc0635a6acb0.jpg"},
{"id":8,"name":"Chocolate Hazelnut","slug":"chocolate-hazelnut","cat":"Flavored Coffee","groups":["flavored"],"badge":"Classic Duo","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Warm chocolate","Rich hazelnut","Smooth"],"desc":"A wonderful blend of warm chocolate and rich hazelnut. The chocolate depth and nutty richness make for a smooth, satisfying cup.","img":"photos/p/064ced362109.jpg","scene":"photos/p/1d81279bce87.jpg"},
{"id":9,"name":"Blueberry","slug":"blueberry","cat":"Flavored Coffee","groups":["flavored"],"badge":"Bright & Fruity","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":["Bright blueberry","Crisp","Intense berry"],"desc":"A bright, crisp and intense blueberry flavor fills this cup. It is lively and refreshing, with the berry character front and center.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/6ac345df3e4e.jpg"},
{"id":10,"name":"Banana Nut Creme","slug":"banana-nut-creme","cat":"Flavored Coffee","groups":["flavored"],"badge":"Creamy & Smooth","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Rich banana","Vanilla","Hazelnut notes"],"desc":"A rich banana flavor is embellished with vanilla and hazelnut notes. The result is a smooth, creamy cup where the fruit, vanilla and nut flavors blend beautifully.","img":"photos/p/064ced362109.jpg","scene":"photos/p/581ea6a43a53.jpg"},
{"id":11,"name":"Colombian Supremo","slug":"colombian-supremo","cat":"Central & South America","groups":["origin","csa"],"badge":"Iconic Origin","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Hints of lemon","Cocoa","Medium roast"],"desc":"Smooth and rich, with a perfect balance of aroma, body and flavor. Colombian Supremo offers hints of lemon and cocoa, roasted at medium.","img":"photos/p/064ced362109.jpg","scene":"photos/p/2b7c2573e49a.jpg"},
{"id":12,"name":"Ethiopian Yirgacheffe","slug":"ethiopian-yirgacheffe","cat":"Africa","groups":["origin","africa"],"badge":"Premium Origin","price":20.95,"listPrice":21.95,"listPriceVerified":false,"etsy":21.95,"amazon":21.95,"bag":"b5","notes":["Rich & winey","Well-balanced","Birthplace of arabica"],"desc":"From Ethiopia — the birthplace of the arabica tree, where the city of Kaffa gave coffee its name. Ethiopian Yirgacheffe has a rich, winy taste and is well-balanced.","img":"photos/p/064ced362109.jpg","scene":"photos/p/51126fafae99.jpg"},
{"id":13,"name":"Brazil Monte Carmelo","slug":"brazil-monte-carmelo","cat":"Central & South America","groups":["origin","csa"],"badge":"Smooth & Gentle","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":["Smooth & light","Sweet","Mild acidity"],"desc":"From the town of Monte Carmelo, this coffee is smooth, light and sweet, with mild acidity. It is a gentle, easy-drinking cup.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/b00e3332286d.jpg"},
{"id":14,"name":"Costa Rican","slug":"costa-rican","cat":"Central & South America","groups":["origin","csa"],"badge":"World-Renowned","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Low acidity","Full body","Full flavor"],"desc":"This Costa Rican coffee is low in acidity and full of body and flavor. It is world-renowned — need we say more?","img":"photos/p/064ced362109.jpg","scene":"photos/p/aa4a2e54ce7a.jpg"},
{"id":15,"name":"Sumatra Mandheling","slug":"sumatra-mandheling","cat":"Indonesia","groups":["origin","indonesia"],"badge":"Bold & Full-Bodied","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Virtually no acidity","Bold & complex","Earthy undertones"],"desc":"One of the most full-bodied coffees in the world, with virtually no acidity. Sumatra Mandheling is bold and complex, with earthy undertones throughout.","img":"photos/p/064ced362109.jpg","scene":"photos/p/4658b36650aa.jpg"},
{"id":16,"name":"Espresso Blend","slug":"espresso-blend","cat":"Blends & Special Roasts","groups":["blend"],"badge":"House Blend","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":["Multiple Arabicas","Blended in house","Great in lattes"],"desc":"A careful selection of multiple Arabica coffees, blended in house. It is great on its own or as an addition to specialty lattes.","img":"photos/p/064ced362109.jpg","scene":"photos/p/fe0b2ba41a43.jpg"},
{"id":17,"name":"Italian Roast","slug":"italian-roast","cat":"Blends & Special Roasts","groups":["blend"],"badge":"★ House Favorite","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":["Rich & bold","Deep roast","Satisfying"],"desc":"A house favorite, this rich and bold brew will start your day out right. Its Italian roast character is deep and satisfying.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/73c453160169.jpg"},
{"id":18,"name":"French Roast","slug":"french-roast","cat":"Blends & Special Roasts","groups":["blend"],"badge":"Dark Roast Classic","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":["Powerful","Smoky","Deep & assertive"],"desc":"Slightly lighter than Italian Roast, this coffee has a powerful, smoky flavor derived from a unique roasting process. It is a bold cup for those who like their roast deep and assertive.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/7cb7bee13653.jpg"},
{"id":19,"name":"Costa Rican Decaf – Water Processed","slug":"costa-rican-decaf-water-processed-2","cat":"Central & South America · Decaf","groups":["origin","csa","decaf"],"badge":"Water Processed Decaf","price":22.95,"listPrice":23.95,"listPriceVerified":false,"etsy":23.95,"amazon":23.95,"bag":"b5","notes":["Low acidity","Full body","Clean finish","No caffeine"],"desc":"This Costa Rican decaf is low in acidity and full of body and flavor, with a clean finish. It keeps the character of the classic Costa Rican cup, without the caffeine.","img":"photos/p/064ced362109.jpg","scene":"photos/p/7e9f359f7057.jpg"},
{"id":20,"name":"Ethiopian Decaf – Water Processed","slug":"ethiopian-decaf-water-processed","cat":"Africa · Decaf","groups":["origin","africa","decaf"],"badge":"Water Processed Decaf","price":22.95,"listPrice":23.95,"listPriceVerified":false,"etsy":23.95,"amazon":23.95,"bag":"b5","notes":["Rich & winey","Well-balanced","No caffeine"],"desc":"This water-processed Ethiopian decaf has a rich, winey taste and is well-balanced. It keeps the distinctive Ethiopian character, without the caffeine.","img":"photos/p/064ced362109.jpg","scene":"photos/p/ecbad8dae1d0.jpg"},
{"id":21,"name":"Frostie's Favorite","slug":"frosties-favorite","cat":"Holiday Flavors","groups":["holiday"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b7","notes":[],"desc":"Cinnamon graham with a creamy nut note — a holiday cup that tastes like the cookie tin it is named after. The cinnamon stays gentle, never sharp. Whole bean or ground (coarse, autodrip or fine), in a sealed 1 lb bag.","img":"photos/p/3da8c45caea3.jpg","scene":"photos/p/2326d5894374.jpg"},
{"id":22,"name":"Winter Night","slug":"winter-night","cat":"Holiday Flavors","groups":["holiday"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"A cool, inviting flavor brings together coconut with gooey caramel and nut. The result is a smooth cup where the caramel richness and nutty warmth linger pleasantly.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/21602e02e9af.jpg"},
{"id":23,"name":"Holly Jolly Christmas","slug":"holly-jolly-christmas","cat":"Holiday Flavors","groups":["holiday"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A perfect blend of cinnamon and custard gives this coffee its warm, festive character. Each sip is smooth and comforting, with the cinnamon and creamy custard in lovely balance. Priced per pound.","img":"photos/p/064ced362109.jpg","scene":"photos/p/87286c373c7c.jpg"},
{"id":24,"name":"Moose Tracks","slug":"moose-tracks","cat":"Holiday Flavors","groups":["holiday"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Rich chocolate is layered with a maple nut crunch for a satisfying, dessert-like cup. The chocolate depth and nutty maple notes stay in balance in every sip. Priced per pound.","img":"photos/p/064ced362109.jpg","scene":"photos/p/5821873afcdd.jpg"},
{"id":25,"name":"Seaside Caramel Mocha","slug":"seaside-caramel-mocha","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"The classic pairing of caramel and chocolate takes a tide-turning twist in this cup. It is smooth and indulgent, with the familiar caramel-chocolate flavor at its heart.","img":"photos/p/064ced362109.jpg","scene":"photos/p/ae19cf8f3b61.jpg"},
{"id":26,"name":"Raspberry Creme","slug":"raspberry-creme","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"Berries abound in this cup, softened by sweet creme notes. The result is a bright yet creamy flavor that feels generous and smooth.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/9707579debe3.jpg"},
{"id":27,"name":"Sleigh Bell Slider","slug":"sleigh-bell-slider","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A perfect blend of vanilla and rum is finished with a touch of mint. It is a smooth, festive cup where the mint lifts the warm vanilla and rum notes.","img":"photos/p/064ced362109.jpg","scene":"photos/p/7313fadf0931.jpg"},
{"id":28,"name":"Dulce de Leche","slug":"dulce-de-leche","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This cup brings to mind the creamy, caramelized treat from Latin America. Its dulce de leche character is smooth and indulgent, with a gentle caramelized sweetness throughout.","img":"photos/p/064ced362109.jpg","scene":"photos/p/bfc5064bc0b4.jpg"},
{"id":29,"name":"Fireside Marshmallow","slug":"fireside-marshmallow","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Just like a puffy marshmallow on the fire, toasted to perfection. This cozy cup captures that soft, toasted sweetness in every sip.","img":"photos/p/064ced362109.jpg","scene":"photos/p/39ebf35fef64.jpg"},
{"id":30,"name":"Mexicali Creme","slug":"mexicali-creme","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":[],"desc":"A Mexican-style inspired blend of cinnamon, chocolate and cream. The warm cinnamon and rich chocolate are softened by cream for a smooth, inviting cup.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/76eb46caf8a5.jpg"},
{"id":31,"name":"Chocolate Europa","slug":"chocolate-europa","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Old-world, rich, deep dark chocolate is the main note in this cup. It is a bold chocolate experience, dark and satisfying from start to finish.","img":"photos/p/064ced362109.jpg","scene":"photos/p/9bc3f5275472.jpg"},
{"id":32,"name":"Tiramisu","slug":"tiramisu","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Built like the dessert: warm vanilla and chocolate first, then quieter undertones of amaretto, rum and sherry underneath. A flavoured coffee with layers — the second cup tastes different from the first. Whole bean or ground (coarse, autodrip or fine), in a sealed 1 lb bag.","img":"photos/p/064ced362109.jpg","scene":"photos/p/1fc99f99b93f.jpg"},
{"id":33,"name":"Raspberry","slug":"raspberry","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Berries abound in this cup, rounded by sweet creme notes. The result is a bright berry flavor with a soft, creamy finish.","img":"photos/p/064ced362109.jpg","scene":"photos/p/42fe1cf79a09.jpg"},
{"id":34,"name":"Orange Creme","slug":"orange-creme","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":[],"desc":"Deliciously sweet Valencia oranges and zesty orange-peel notes are blended into a truly unique cup. The bright citrus character makes it lively and memorable.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/f4485f4bd200.jpg"},
{"id":35,"name":"Amaretto","slug":"amaretto","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Luscious toasted almond is blended with hints of apricot and cherry. The result is a warm, nutty cup with a gentle fruity sweetness in the background.","img":"photos/p/064ced362109.jpg","scene":"photos/p/d9a93fdcf218.jpg"},
{"id":36,"name":"Butterscotch Bourbon Pecan Tort","slug":"butterscotch-bourbon-pecan-tort","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This indulgent delight combines brown sugar and sweet cream butter with whole pecans and bourbon flavoring. It is a rich, layered cup with a warm, buttery sweetness throughout.","img":"photos/p/064ced362109.jpg","scene":"photos/p/63ddd87f4e9d.jpg"},
{"id":37,"name":"Caramel Creme","slug":"caramel-creme","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Sweet caramel is layered with rich cream in this smooth cup. The two come together for a soft, indulgent flavor that lingers pleasantly.","img":"photos/p/064ced362109.jpg","scene":"photos/p/a2a3c030439c.jpg"},
{"id":38,"name":"French Caramel Creme","slug":"french-caramel-creme","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":[],"desc":"A rich blend of French vanilla and caramel gives this cup its smooth, sweet character. The vanilla softness and caramel richness are in perfect balance.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/9350f73b87db.jpg"},
{"id":39,"name":"Butterscotch Toffee","slug":"butterscotch-toffee","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"Sweet, buttery caramel flavor meets old-fashioned butterscotch notes. It is a warm and nostalgic cup with a gentle, buttery sweetness.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/d2152e0f44c7.jpg"},
{"id":40,"name":"Chocolate Macadamia Nut","slug":"chocolate-macadamia-nut","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Savory chocolate is paired with rich macadamia in this cup. The result is a smooth blend where the chocolate and nut flavors complement each other.","img":"photos/p/064ced362109.jpg","scene":"photos/p/ee98b3a1fcfc.jpg"},
{"id":41,"name":"Chocolate Irish Creme","slug":"chocolate-irish-creme","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Bold chocolate is laced with Irish creme in this rich cup. The creamy Irish creme softens the chocolate for a smooth, indulgent finish.","img":"photos/p/064ced362109.jpg","scene":"photos/p/3ac1a85c2bbf.jpg"},
{"id":42,"name":"Raspberry Cream","slug":"raspberry-cream","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b7","notes":[],"desc":"Berries abound in sweet cream in this smooth cup. The bright berry flavor and creamy softness make a lovely pairing.","img":"photos/p/3da8c45caea3.jpg","scene":"photos/p/d7fd047f8dd3.jpg"},
{"id":43,"name":"Cinnamon Hazelnut","slug":"cinnamon-hazelnut","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"A blend of sweet cinnamon and hazelnuts, reminiscent of warm cinnamon pastries. It is a cozy cup with a gentle spice and nutty warmth throughout.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/5ddcb0c1641f.jpg"},
{"id":44,"name":"Chocolate Cinnamon Hazelnut","slug":"chocolate-cinnamon-hazelnut","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A tempting blend of warm cinnamon with the richness of chocolate and hazelnut. The three flavors layer together into a smooth, warming cup.","img":"photos/p/064ced362109.jpg","scene":"photos/p/20bb49635d8f.jpg"},
{"id":45,"name":"Caramel Nut","slug":"caramel-nut","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A rich, creamy nut flavor reminiscent of old-fashioned peanut topping. It is a smooth, nostalgic cup with a warm nutty sweetness.","img":"photos/p/064ced362109.jpg","scene":"photos/p/ede5dfc7a7bc.jpg"},
{"id":46,"name":"Blueberry Cream Pie","slug":"blueberry-cream-pie","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A rich berry flavor is layered with cream notes in this cup. It captures the spirit of blueberry cream pie in a smooth, satisfying sip.","img":"photos/p/064ced362109.jpg","scene":"photos/p/dd4915558994.jpg"},
{"id":47,"name":"St Paddy's Irish Jig","slug":"st-paddys-irish-jig","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"Start a celebration with St. Paddy's Irish Jig, a jolly blend of chocolate and Irish cream with caramel undertones. It is a festive, smooth cup with a warm caramel finish.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/b1341c71c611.jpg"},
{"id":48,"name":"Milk Chocolate","slug":"milk-chocolate","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This creamy addition to the chocolate flavored coffee line is a must-try. Its milk chocolate character is smooth and mellow, an easy cup for chocolate lovers.","img":"photos/p/064ced362109.jpg","scene":"photos/p/d5bc42519ca8.jpg"},
{"id":49,"name":"Hazelnut Cream Liqueur","slug":"hazelnut-cream-liqueur","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A robust, full-bodied hazelnut flavor is paired with a rich creme taste. It is a bold yet smooth cup with a creamy finish.","img":"photos/p/064ced362109.jpg","scene":"photos/p/714b71b48c47.jpg"},
{"id":50,"name":"Cherry Vanilla","slug":"cherry-vanilla","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Sweet, creamy vanilla is paired with the slight tartness of cherry. The contrast keeps this cup lively, with the vanilla smoothing the cherry's gentle edge.","img":"photos/p/064ced362109.jpg","scene":"photos/p/b358d9176ccb.jpg"},
{"id":51,"name":"Toasted Chestnut","slug":"toasted-chestnut","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"A freshly roasted chestnut coffee, and a holiday favorite. Its warm, roasted nut character makes for a cozy, seasonal cup.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/62dc8d4da23d.jpg"},
{"id":52,"name":"Pumpkin Pie","slug":"pumpkin-pie","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A creamy pumpkin pie flavor with cinnamon and spices. It is a warm, comforting cup that tastes like the classic dessert.","img":"photos/p/064ced362109.jpg","scene":"photos/p/4551fd2adfb4.jpg"},
{"id":53,"name":"Juicy Orange","slug":"juicy-orange","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Sweet Valencia oranges and a zesty peel note are blended into a truly unique coffee. The bright citrus character makes this cup stand out.","img":"photos/p/064ced362109.jpg","scene":"photos/p/339797720f6e.jpg"},
{"id":54,"name":"Vanilla Nut Cream","slug":"vanilla-nut-cream","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A well-balanced blend of hazelnuts and rich cream. This smooth cup is nutty and mellow, with the cream rounding out every sip.","img":"photos/p/064ced362109.jpg","scene":"photos/p/7a0de087b6f9.jpg"},
{"id":55,"name":"Sticky Bun","slug":"sticky-bun","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":[],"desc":"An aromatic blend with subtle hazelnut and a touch of sweet, creamy vanilla. It is a soft, bakery-inspired cup with a gentle sweetness.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/1b35d5091974.jpg"},
{"id":56,"name":"Macadamia Cream","slug":"macadamia-cream","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A blend of nuts and cream gives this cup its smooth character. The macadamia richness and cream softness make for an easy, mellow sip.","img":"photos/p/064ced362109.jpg","scene":"photos/p/60dda81bade8.jpg"},
{"id":57,"name":"Vanilla Almond","slug":"vanilla-almond","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A sweet almond flavor with mild vanilla notes. This gentle cup is smooth and balanced, with the almond leading and vanilla in soft support.","img":"photos/p/064ced362109.jpg","scene":"photos/p/1e40561e7867.jpg"},
{"id":58,"name":"Butter Rum","slug":"butter-rum","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A classic rum flavor paired with rich dairy notes, great for cold winter nights. It is a warm, comforting cup with a smooth, buttery depth.","img":"photos/p/064ced362109.jpg","scene":"photos/p/1780bc9102a7.jpg"},
{"id":59,"name":"Butter Pecan","slug":"butter-pecan","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":[],"desc":"Smooth and creamy with a hint of pecan. This mellow cup has a gentle nutty sweetness that is easy to enjoy.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/ab7abce6320c.jpg"},
{"id":60,"name":"Cinnamon","slug":"cinnamon","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A spicy treat, perfect for a late-morning cup. The warm cinnamon spice gives this coffee a lively, comforting character.","img":"photos/p/064ced362109.jpg","scene":"photos/p/84589b541140.jpg"},
{"id":61,"name":"Chocolate Fudge","slug":"chocolate-fudge","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A wonderful combination of rich chocolate flavors. This cup is deep and indulgent, made for chocolate lovers.","img":"photos/p/064ced362109.jpg","scene":"photos/p/32f7b3efff69.jpg"},
{"id":62,"name":"Caramel Crunch","slug":"caramel-crunch","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This scrumptious coffee gives the wonderful taste of caramelized sugar and sweet vanilla. It is a smooth, sweet cup with a warm caramel character.","img":"photos/p/064ced362109.jpg","scene":"photos/p/4b9820e8be1e.jpg"},
{"id":63,"name":"Toasted Almond Cream","slug":"toasted-almond-cream","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":[],"desc":"This tasty blend combines almond with a nutty flavor and a smooth cream finish. It is a mellow, well-rounded cup from the first sip to the last.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/cc240844e9ef.jpg"},
{"id":64,"name":"Pralines and Cream","slug":"pralines-and-cream","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"Take a tour of the South with this praline-flavored coffee and its creamy notes. It is a smooth, sweet cup with a classic Southern character.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/9fc2c6976d43.jpg"},
{"id":65,"name":"Caramel Vanilla","slug":"caramel-vanilla","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A scrumptious blend of sweet caramel with a hint of vanilla. The two flavors make a smooth, gentle cup that is easy to love.","img":"photos/p/064ced362109.jpg","scene":"photos/p/d94400abc535.jpg"},
{"id":66,"name":"Pumpkin Spice","slug":"pumpkin-spice","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Pumpkin pie spices give this coffee a smooth fall flavor. It is a warm, seasonal cup with gentle spice throughout.","img":"photos/p/064ced362109.jpg","scene":"photos/p/bf44b25ed275.jpg"},
{"id":67,"name":"Southern Toasted Pecan","slug":"southern-toasted-pecan","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b7","notes":[],"desc":"A Southern-inspired blend of warm cinnamon with the toasted nuttiness of pecan. It is a cozy cup where the spice and nut flavors sit in warm balance.","img":"photos/p/3da8c45caea3.jpg","scene":"photos/p/aef14d466ada.jpg"},
{"id":68,"name":"Bavarian Chocolate","slug":"bavarian-chocolate","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"A blend of deep chocolate flavors with a pinch of cinnamon. The chocolate depth is warmed by the cinnamon for a rich, satisfying cup.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/de759dddd15f.jpg"},
{"id":69,"name":"White Christmas","slug":"white-christmas","cat":"Holiday Flavors","groups":["holiday"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A rich chocolate flavor with a hint of nut and cinnamon. This festive cup is smooth and warm, with the cinnamon adding a gentle holiday spice. Priced per pound.","img":"photos/p/064ced362109.jpg","scene":"photos/p/315abfe174f3.jpg"},
{"id":70,"name":"Sticky Toffee Caramel","slug":"sticky-toffee-caramel","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A candied combo of sticky toffee and caramel that will not glue your mouth shut. It is a sweet, smooth cup with a rich candied character.","img":"photos/p/064ced362109.jpg","scene":"photos/p/340be7d9d0ac.jpg"},
{"id":71,"name":"Cinnamon Sticky Bun","slug":"cinnamon-sticky-bun","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"An aromatic blend of cinnamon, hazelnuts and creamy vanilla. This bakery-inspired cup is warm and smooth, with the cinnamon leading the way.","img":"photos/p/064ced362109.jpg","scene":"photos/p/837dae10a2ee.jpg"},
{"id":72,"name":"Winter Wonderland","slug":"winter-wonderland-2","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b1","notes":[],"desc":"A festive blend of vanilla crème, white chocolate mousse and warm cinnamon. It is a soft, indulgent cup with a gentle holiday warmth.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/9270f598f0c5.jpg"},
{"id":73,"name":"Chocolate Raspberry","slug":"chocolate-raspberry","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A smooth and creamy blend of chocolate and ripe raspberries. The rich chocolate and bright berry flavors make a lovely pairing.","img":"photos/p/064ced362109.jpg","scene":"photos/p/a8ca1cfbad89.jpg"},
{"id":74,"name":"Irish Cream","slug":"irish-cream","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A lightly creamy and fruity take on the popular Irish cream liqueur flavor. It is a smooth cup with a gentle, mellow character.","img":"photos/p/064ced362109.jpg","scene":"photos/p/b814a95bedb3.jpg"},
{"id":75,"name":"Heavenly Delight","slug":"heavenly-delight","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Chocolate, caramel and coconut — enough said. This indulgent trio makes a smooth, rich cup with a tropical hint from the coconut.","img":"photos/p/064ced362109.jpg","scene":"photos/p/63a248fdc374.jpg"},
{"id":76,"name":"Creme Brulee","slug":"creme-brulee","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":[],"desc":"A creamy, full-bodied coffee with sweet notes of caramelized brown sugar. It captures the spirit of crème brûlée in a smooth, dessert-like cup.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/2309c34614da.jpg"},
{"id":77,"name":"Mistletoe Mocha","slug":"mistletoe-mocha","cat":"Holiday Flavors","groups":["holiday"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A delightful combination of Swiss chocolate with a twist of holiday mint. The chocolate richness and cool mint make a festive, refreshing cup. Priced per pound.","img":"photos/p/064ced362109.jpg","scene":"photos/p/2ac8db5beffa.jpg"},
{"id":78,"name":"Jingle Bell Java","slug":"jingle-bell-java","cat":"Holiday Flavors","groups":["holiday"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Caramel cream with boozy notes gives this holiday coffee its festive character. It is a smooth, celebratory cup with a warm caramel heart. Priced per pound.","img":"photos/p/064ced362109.jpg","scene":"photos/p/ff792c20febc.jpg"},
{"id":79,"name":"Swiss Chocolate Almond","slug":"swiss-chocolate-almond","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Alpine chocolate with a full-bodied nut flavor. This rich cup pairs smooth chocolate with the warmth of almond.","img":"photos/p/064ced362109.jpg","scene":"photos/p/b21065448276.jpg"},
{"id":80,"name":"English Toffee","slug":"english-toffee","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b6","notes":[],"desc":"Adapted from Britain's candy makers, this coffee has a delicious caramel taste. Its toffee character is sweet and smooth, like the classic candy in a cup.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/fc6c32a6fa85.jpg"},
{"id":81,"name":"Sea Salt Caramel Mocha","slug":"sea-salt-caramel-mocha","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Velvety chocolate and caramel with a hint of spiced rum and sea salt. The sweet and salty balance makes this mocha cup rich and memorable.","img":"photos/p/064ced362109.jpg","scene":"photos/p/e7dd120f72e5.jpg"},
{"id":82,"name":"French Toast","slug":"french-toast","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This coffee tastes like a serving of the breakfast classic. It is a warm, comforting cup that brings French toast to mind with every sip.","img":"photos/p/064ced362109.jpg","scene":"photos/p/a757ef2c1533.jpg"},
{"id":83,"name":"Blueberry Cobbler","slug":"blueberry-cobbler","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This delicious berry dessert in a cup has sweet notes throughout. Its blueberry cobbler character is warm, fruity and comforting.","img":"photos/p/064ced362109.jpg","scene":"photos/p/01b77762952a.jpg"},
{"id":84,"name":"Espresso Decaf – Water Processed","slug":"espresso-decaf-water-processed","cat":"Blends & Special Roasts · Decaf","groups":["blend","decaf"],"badge":"","price":22.95,"listPrice":23.95,"listPriceVerified":false,"etsy":23.95,"amazon":23.95,"bag":"b6","notes":[],"desc":"A careful selection of multiple water-processed Arabica coffees, blended in house. This decaf espresso blend keeps the character of the house blend, without the caffeine.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/f40bef0a8e0b.jpg"},
{"id":85,"name":"Yemen Mocha Java","slug":"yemen-mocha-java","cat":"Blends & Special Roasts","groups":["blend"],"badge":"","price":46.95,"listPrice":47.95,"listPriceVerified":false,"etsy":47.95,"amazon":47.95,"bag":"b1","notes":[],"desc":"A true 50-50 blend of Yemen Mocha and Java Estate, this bold and aromatic coffee is a classic. Two storied origins meet in one cup with a deep, distinctive character. Limited stock.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/eba39ddb0535.jpg"},
{"id":86,"name":"Second City","slug":"second-city","cat":"Blends & Special Roasts","groups":["blend"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This blend of coffees from three continents is smooth yet bold, roasted slightly darker than the original blend. It is a well-rounded cup with a satisfying depth.","img":"photos/p/064ced362109.jpg","scene":"photos/p/1c7033bf9d98.jpg"},
{"id":87,"name":"Guatemalan Decaf – Water Processed","slug":"guatemalan-decaf-water-processed","cat":"Central & South America · Decaf","groups":["origin","csa","decaf"],"badge":"","price":22.95,"listPrice":23.95,"listPriceVerified":false,"etsy":23.95,"amazon":23.95,"bag":"b5","notes":[],"desc":"This water-processed Guatemalan decaf is a full-bodied, medium-strength coffee with a spicy and complex flavor. It delivers a full coffee experience, without the caffeine.","img":"photos/p/064ced362109.jpg","scene":"photos/p/0556da63dcbf.jpg"},
{"id":88,"name":"Peru","slug":"peru-hb-mcm","cat":"Central & South America","groups":["origin","csa"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b7","notes":[],"desc":"A coffee with mild to medium acidity and notes of mild fruit and floral aromas. This Peruvian cup is gentle and aromatic, easy to enjoy.","img":"photos/p/3da8c45caea3.jpg","scene":"photos/p/b22bf817a30e.jpg"},
{"id":89,"name":"Panama SHB","slug":"panama-shb","cat":"Central & South America","groups":["origin","csa"],"badge":"","price":20.95,"listPrice":21.95,"listPriceVerified":false,"etsy":21.95,"amazon":21.95,"bag":"b1","notes":[],"desc":"Panama SHB — Strictly High Bean — is grown in Boquete, Panama. It has a light body and medium acidity, with a deliciously smooth finish.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/21f30b5e1170.jpg"},
{"id":90,"name":"Nicaraguan","slug":"nicaraguan-shb","cat":"Central & South America","groups":["origin","csa"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Nicaraguan SHB is grown in the highlands of Matagalpa. A classic coffee, medium-bodied and rich in flavor that lasts to the finish.","img":"photos/p/064ced362109.jpg","scene":"photos/p/4535a7c75012.jpg"},
{"id":91,"name":"El Salvador","slug":"el-salvador","cat":"Central & South America","groups":["origin","csa"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A well-balanced coffee with a light body and low acidity. This El Salvador cup is smooth and easy-drinking.","img":"photos/p/064ced362109.jpg","scene":"photos/p/8e3686962391.jpg"},
{"id":92,"name":"Papua New Guinea","slug":"papua-new-guinea","cat":"Indonesia","groups":["origin","indonesia"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Grown at high altitudes, this coffee has low acidity and a full-bodied, winy taste with a nutty flavor. It is a rich, distinctive cup.","img":"photos/p/064ced362109.jpg","scene":"photos/p/d38386e789c7.jpg"},
{"id":93,"name":"Bali Blue Moon","slug":"bali-blue-moon-2","cat":"Indonesia","groups":["origin","indonesia"],"badge":"","price":22.95,"listPrice":23.95,"listPriceVerified":false,"etsy":23.95,"amazon":23.95,"bag":"b1","notes":[],"desc":"Grown in the volcanic soils of an Indonesian mountain range, this coffee is a customer favorite for its low acidity and smooth body. Bali Blue Moon is a mellow, satisfying cup.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/1de3cf64c57f.jpg"},
{"id":94,"name":"Java Estate","slug":"java-estate","cat":"Indonesia","groups":["origin","indonesia"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"Grown in eastern Java, this coffee is subtly aromatic, smooth and spicy. With low acidity and a full body, it is a classic, satisfying cup.","img":"photos/p/064ced362109.jpg","scene":"photos/p/1df594d5a00d.jpg"},
{"id":95,"name":"Jamaican Blue Mountain","slug":"jamaican-blue-mountain","cat":"Islands","groups":["origin","islands"],"badge":"","price":63.95,"listPrice":64.95,"listPriceVerified":false,"etsy":64.95,"amazon":64.95,"bag":"b5","notes":[],"desc":"One of the most renowned and quite rare coffees in the world. Jamaican Blue Mountain is well-balanced, with prominent fruit flavors in every cup.","img":"photos/p/064ced362109.jpg","scene":"photos/p/5234c98fb46f.jpg"},
{"id":96,"name":"Puerto Rico 360 Reserva","slug":"puerto-rico-360-reserva","cat":"Islands","groups":["origin","islands"],"badge":"","price":49.95,"listPrice":50.95,"listPriceVerified":false,"etsy":50.95,"amazon":50.95,"bag":"b5","notes":[],"desc":"This reserva comes from an environmentally and employee-focused producer. It has a velvety body and a delicious mix of chocolate and buttery notes — and it is naturally sweet, so hold the sugar.","img":"photos/p/064ced362109.jpg","scene":"photos/p/5add1fc8a982.jpg"},
{"id":97,"name":"Rwanda","slug":"rwanda","cat":"Africa","groups":["origin","africa"],"badge":"","price":20.95,"listPrice":21.95,"listPriceVerified":false,"etsy":21.95,"amazon":21.95,"bag":"b1","notes":[],"desc":"A medium roast with tart notes of lemon-lime and black tea. This Rwandan coffee is bright and distinctive in the cup.","img":"photos/p/2eff209c5cd9.jpg","scene":"photos/p/bc86058d74a5.jpg"},
{"id":98,"name":"Yemen Mocha","slug":"yemen-mocha","cat":"Africa","groups":["origin","africa"],"badge":"","price":46.95,"listPrice":47.95,"listPriceVerified":false,"etsy":47.95,"amazon":47.95,"bag":"b5","notes":[],"desc":"These beans are smaller and rounder than most, with winey notes and an alluring aroma. Yemen Mocha is a distinctive cup with a character all its own.","img":"photos/p/064ced362109.jpg","scene":"photos/p/45a2e123c00e.jpg"},
{"id":99,"name":"Uganda","slug":"uganda","cat":"Africa","groups":["origin","africa"],"badge":"","price":20.95,"listPrice":21.95,"listPriceVerified":false,"etsy":21.95,"amazon":21.95,"bag":"b5","notes":[],"desc":"From the slopes of Elgon in the Kapchorwa District, grown between 1,500 and 2,000 meters. This Ugandan coffee offers dark chocolate and nutty notes with a mild, sweet finish.","img":"photos/p/064ced362109.jpg","scene":"photos/p/8f5eb305774c.jpg"},
{"id":100,"name":"Kenya AA","slug":"kenya-aa","cat":"Africa","groups":["origin","africa"],"badge":"","price":20.95,"listPrice":21.95,"listPriceVerified":false,"etsy":21.95,"amazon":21.95,"bag":"b5","notes":[],"desc":"This high-end coffee has fruity notes that are sharp and pleasing to the palate. Kenya AA is a bright, memorable cup.","img":"photos/p/064ced362109.jpg","scene":"photos/p/53cd3ea27def.jpg"},
{"id":101,"name":"Burundi Kayanza Bourbon","slug":"burundi-kayanza-bourbon","cat":"Africa","groups":["origin","africa"],"badge":"","price":20.95,"listPrice":21.95,"listPriceVerified":false,"etsy":21.95,"amazon":21.95,"bag":"b6","notes":[],"desc":"From the heart of Africa, this Burundi Kayanza Bourbon offers citrus and black tea notes with bright acidity and a sweet finish. It is a lively, elegant cup.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/8042376d15a5.jpg"},
{"id":102,"name":"Coconut Cream","slug":"coconut-cream","cat":"Flavored Coffee","groups":["flavored"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This tropical blend is smooth and creamy. Its coconut cream character makes for a mellow, indulgent cup.","img":"photos/p/064ced362109.jpg","scene":"photos/p/5cbeb63c4396.jpg"},
{"id":103,"name":"Candy Cane","slug":"candy-cane","cat":"Holiday Flavors","groups":["holiday"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"This delicious holiday treat combines fresh peppermint with a whisper of creamy vanilla. It is a bright, festive cup with a cool mint finish. Priced per pound.","img":"photos/p/064ced362109.jpg","scene":"photos/p/f8eed6fe9766.jpg"},
{"id":104,"name":"Mad City","slug":"mad-city","cat":"Blends & Special Roasts","groups":["blend"],"badge":"","price":19.95,"listPrice":20.95,"listPriceVerified":false,"etsy":20.95,"amazon":20.95,"bag":"b5","notes":[],"desc":"A unique house brew: a blend of African and Central American beans at a medium roast. It has a slightly sharp taste and medium acidity for a lively, balanced cup.","img":"photos/p/064ced362109.jpg","scene":"photos/p/f7464f4c6845.jpg"},
{"id":105,"name":"Hawaiian Kona Fancy","slug":"hawaiian-kona-fancy","cat":"Islands","groups":["origin","islands"],"badge":"","price":49.95,"listPrice":50.95,"listPriceVerified":false,"etsy":50.95,"amazon":50.95,"bag":"b6","notes":[],"desc":"A lustrous bean of perfect proportions, coveted for its ideal climate. Hawaiian Kona Fancy offers a rich flavor, fine aroma and an unusually full body.","img":"photos/p/a58ec1ce30c9.jpg","scene":"photos/p/0462872070f7.jpg"},
{"id":106,"name":"CoffeeTurca Gift Card","cat":"Gifts","groups":["gift"],"badge":"Delivered by Email","price":10,"etsy":0,"amazon":0,"bag":"b1","notes":["Delivered by email","No shipping charge","Their pick of all 105 coffees"],"desc":"The gift that always fits: a CoffeeTurca digital gift card, delivered by email — nothing to wrap, nothing to ship. After checkout, an email carries the card's serial number and its secret code. At checkout the holder chooses “Pay with Gift Card”, types the secret code, and the balance comes off the total — whatever is left stays on the card for next time.","img":"photos/gift-card.jpg","scene":"photos/gift-card.jpg","gift":true,"digital":true,"amounts":[10,25,50,75,100],"alt":"CoffeeTurca digital gift card — delivered by email","note":"<b>Digital delivery:</b> this gift card is a code that arrives by email — nothing is shipped, so it adds no shipping charge and no weight. The email carries the card serial (for support) and the secret code (for spending)."},
{"id":107,"name":"CoffeeTurca Sample Flight","cat":"Gifts","groups":["gift"],"badge":"Pick Your Own Coffees","price":15,"etsy":0,"amazon":0,"bag":"b1","notes":["Pick any 3 or 5 coffees","Ground · 0.14 lb (64 g) each","$5 per sample"],"desc":"Build your own tasting flight: pick any 3 coffees for $15 or any 5 for $25 — every pick is a sealed 0.14 lb (64 g) sample bag, ground and ready to brew. Choose your coffees in the options below; repeats are welcome.","img":"photos/sample-photo-1-standing-bags.webp","scene":"photos/sample-photo-2-stacked-bags.webp","gift":true,"shipLb":0.75,"flightSizes":[{"count":3,"price":15,"shipLb":0.75},{"count":5,"price":25,"shipLb":1.25}],"alt":"CoffeeTurca sealed sample coffee bags","note":"<b>Your picks, sealed:</b> every sample is a sealed 0.14 lb (64 g) ground bag of the coffee you chose. Samples ship in a simple protective mailer — the photos show the sealed bags themselves."},
{"id":108,"name":"Coffee Sample","slug":"coffee-sample","cat":"Gifts","groups":["gift"],"badge":"Try It First","price":5,"etsy":0,"amazon":0,"bag":"b1","notes":["Ground only","0.14 lb (64 g) sample bag","Any of the 105 coffees"],"desc":"A 0.14 lb (64 g) ground sample of any coffee on our shelf - pick your coffee in the Samples section and it arrives ground, sealed and ready to brew.","img":"photos/sample-photo-1-standing-bags.webp","scene":"photos/sample-photo-2-stacked-bags.webp","shipLb":0.25,"sample":true,"noGrid":true,"alt":"CoffeeTurca sample coffee bags"}
];
var GRINDS = [
{name:"Whole Bean",short:"Grind it fresh, your way",best:"Home grinders · longest flavor life",ratio:"2 tbsp per 6 oz water",text:"The bean, untouched. Grind just before brewing and every note — from Hazelnut Cream’s Frangelico-like aroma to Sumatra’s earthy depth — arrives at full strength. The connoisseur’s choice, and the freshest way to keep a 1 lb bag singing for weeks."},
{name:"Ground – Coarse",short:"French press & cold brew",best:"French press · cold brew · percolator",ratio:"1:12 coffee to water, steep 4 min",text:"Chunky, sea-salt grains that steep slowly and strain clean. Coarse grind forgives a long extraction, so full-bodied coffees like Sumatra Mandheling and Colombian Supremo give up their cocoa and body without a trace of bitterness."},
{name:"Ground – Autodrip",short:"The everyday classic",best:"Drip machines · pour-over cones",ratio:"2 tbsp per 6 oz water",text:"The all-American morning grind, milled for standard drip brewers and pour-over cones. Balanced extraction, cup after cup — the natural home of our flavored favorites, from Vanilla to Caramel Hazelnut."},
{name:"Ground – Fine",short:"Espresso & moka pot",best:"Espresso · moka pot",ratio:"2 tbsp per double shot",text:"Fine and even, milled for pressure. In an espresso machine it pulls a tight, intense shot; in a moka pot it brews dark and strong. Try the Espresso Blend or Italian Roast here for full drama."}, {name:"Ground – Turkish",short:"Powder-fine for the cezve",best:"Cezve · Turkish coffee · ibrik",ratio:"1 heaped tsp per demitasse cup",text:"Powder-fine, milled for the cezve. Stir it into cold water with sugar, keep the heat low, and pour the moment the foam rises."}
];
var FILTERS = [{"key":"all","label":"All Coffees"},{"key":"gift","label":"Gifts"},{"key":"flavored","label":"Flavored"},{"key":"origin","label":"Single Origin"},{"key":"csa","label":"Central & South America"},{"key":"africa","label":"Africa"},{"key":"indonesia","label":"Indonesia"},{"key":"islands","label":"Islands"},{"key":"blend","label":"Blends & Roasts"},{"key":"holiday","label":"Holiday"},{"key":"decaf","label":"Decaf"}];
var state = {filter:"all", q:"", sort:"featured", list:{}, grindById:{}, amtById:{}, shipState:""};
var $ = function(s){return document.querySelector(s)};

function beanSVG(size,color){
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="12" rx="7" ry="9.5" stroke="'+color+'" stroke-width="1.5"/><path d="M12 3.5c-2.8 3-2.8 6 0 8.5s2.8 5.5 0 8.5" stroke="'+color+'" stroke-width="1.5" stroke-linecap="round"/></svg>';
}
function money(n){return "$"+n.toFixed(2)}
function listCount(){return Object.keys(state.list).reduce(function(a,k){return a+state.list[k].qty},0)}

/* marquee content is static HTML (see #marqueeTrack) so the strip never renders empty */

/* filter pills */
function renderPills(){
  $("#filterPills").innerHTML = FILTERS.map(function(f){
    var n = f.key==="all" ? PRODUCTS.filter(function(p){return !p.noGrid && p.groups.indexOf("gift")===-1}).length : PRODUCTS.filter(function(p){return !p.noGrid && p.groups.indexOf(f.key)>-1}).length;
    return '<button type="button" class="pill'+(state.filter===f.key?" on":"")+'" data-filter="'+f.key+'">'+f.label+'<span class="n">'+n+'</span></button>';
  }).join("");
  Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"),function(b){
    b.addEventListener("click",function(){state.filter=b.getAttribute("data-filter");renderPills();renderGrid();});
  });
}

/* grid */
function normalizeCoffeeSearch(q){
  return q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").trim().replace(/\s+/g," ");
}
function parseCoffeeSearch(raw){
  var q = normalizeCoffeeSearch(raw);
  // Turkish coffee is a grind option on coffee bags, not a separate SKU.
  // Accept English/Turkish aliases and preserve any requested flavor/origin.
  var aliases = ["traditional turkish coffee","ground turkish coffee","ground – turkish","ground - turkish","ground turkish","turkish coffee","turkish grind","turk kahvesi","turk kahve","turkish","cezve"];
  for(var i=0;i<aliases.length;i++){
    var a=aliases[i];
    if(q===a) return {turkish:true,term:""};
    if(q.indexOf(a+" ")===0) return {turkish:true,term:q.slice(a.length+1).trim()};
    if(q.slice(-(a.length+1))===" "+a) return {turkish:true,term:q.slice(0,-a.length-1).trim()};
  }
  return {turkish:false,term:q};
}
function visibleProducts(){
  var query = parseCoffeeSearch(state.q);
  var list = PRODUCTS.filter(function(p){
    var okF = !p.noGrid && (state.filter==="all" ? p.groups.indexOf("gift")===-1 : p.groups.indexOf(state.filter)>-1);
    var okGrind = !query.turkish || (!p.gift && !p.sample && p.groups.indexOf("gift")===-1);
    var okQ = !query.term || normalizeCoffeeSearch(p.name+" "+p.cat+" "+p.desc+" "+p.notes.join(" ")).indexOf(query.term)>-1;
    return okF && okGrind && okQ;
  });
  if(state.sort==="price-asc") list = list.slice().sort(function(a,b){return a.price-b.price});
  if(state.sort==="price-desc") list = list.slice().sort(function(a,b){return b.price-a.price});
  if(state.sort==="az") list = list.slice().sort(function(a,b){return a.name.localeCompare(b.name)});
  return list;
}
function isSampleQuery(){
  var q = state.q.trim().toLowerCase();
  return q.indexOf("sample")>-1 || q.indexOf("numune")>-1;
}
function sampleCardHtml(){
  var sp = PRODUCTS.filter(function(x){return x.sample})[0];
  if(!sp) return "";
  return '<article class="card sample-card">'
    +'<div class="card-photo"><div class="ph-scene"><img src="'+sp.img+'" alt="'+sp.alt+'" loading="lazy" decoding="async" /></div></div>'
    +'<div class="card-top"><div class="card-head"><span class="card-cat">Samples</span><h3>Coffee Sample \u2014 any coffee, $5</h3>'+(sp.badge?'<span class="badge">'+sp.badge+'</span>':"")+'</div></div>'
    +'<div class="card-body"><p class="card-desc">'+sp.desc+'</p>'
    +'<div class="card-notes"><span class="note">Ground only</span><span class="note">0.14 lb (64 g) sample bag</span><span class="note">Any of the 105 coffees</span></div>'
    +'<div class="card-price"><span class="price">'+money(sp.price)+'</span><span class="price-per">/ sample bag</span></div>'
    +'<p class="card-ship">+ shipping at checkout \u00b7 by weight &amp; destination \u00b7 paid by customer</p></div>'
    +'<div class="card-actions"><a class="btn-add sample-go" href="#samples">Choose your coffee \u2192</a></div>'
    +'</article>';
}
var ROAST_EMBLEM = '<span class="roast-emblem" aria-hidden="true"><span class="roast-smoke"></span><span class="roast-smoke second"></span><span class="roast-smoke third"></span><svg class="roast-vapour" viewBox="0 0 90 90" preserveAspectRatio="none" focusable="false"><path d="M39 85 C30 72 54 65 43 51 S25 34 42 19 C48 13 48 7 45 3" fill="none" stroke="currentColor" stroke-width="3.2" stroke-opacity=".47" stroke-linecap="round"/><path d="M54 84 C63 67 39 62 53 48 S72 30 61 15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-opacity=".38" stroke-linecap="round"/><path d="M30 83 C37 75 27 66 25 59 S33 44 28 36" fill="none" stroke="currentColor" stroke-width="2.5" stroke-opacity=".27" stroke-linecap="round"/></svg><span class="roast-pile"></span></span>';
var roastObserver = null;
function observeRoastEmblems(grid){
  if(roastObserver) roastObserver.disconnect();
  if(!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  roastObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){ entry.target.classList.toggle("roast-active", entry.isIntersecting && !document.hidden); });
  },{threshold:0.35});
  grid.querySelectorAll(".roast-emblem").forEach(function(el){ roastObserver.observe(el); });
}
document.addEventListener("visibilitychange",function(){
  var grid = document.getElementById("grid");
  if(!grid) return;
  grid.querySelectorAll(".roast-active").forEach(function(el){el.classList.remove("roast-active");});
  if(!document.hidden) observeRoastEmblems(grid);
});
function renderGrid(){
  var list = visibleProducts();
  var grid = $("#grid");
  var showSample = isSampleQuery() && !parseCoffeeSearch(state.q).turkish;
  $("#emptyState").style.display = (list.length || showSample) ? "none" : "block";
  var fLabel = FILTERS.filter(function(f){return f.key===state.filter})[0].label;
  $("#resultsTitle").textContent = (state.filter==="all" && !state.q) ? "All 105 coffees" : (state.filter==="gift" && !state.q) ? "Gifts" : (list.length+" coffee"+(list.length===1?"":"s")+" · "+fLabel);
  if(showSample && !list.length) $("#resultsTitle").textContent = "Coffee Sample \u2014 $5";
  var tsEl=$("#toolbarState"); if(tsEl) tsEl.textContent = $("#resultsTitle").textContent;
  var grindHint=$("#turkishSearchHint");
  if(grindHint) grindHint.hidden = !parseCoffeeSearch(state.q).turkish || !list.length;
  grid.innerHTML = (showSample ? sampleCardHtml() : "") + list.map(function(p){
    var inList = !!productLine(p.id);
    var photo, top, priceHtml, shipHtml, detailLabel;
    if(p.gift){
      photo = '<div class="card-photo"><div class="ph-scene"><img src="'+p.img+'" alt="'+p.alt+'" loading="lazy" decoding="async" /></div></div>';
      top = '<div class="card-top"><div class="card-head"><span class="card-cat">'+p.cat+'</span><h3>'+p.name+'</h3>'+(p.badge?'<span class="badge">'+p.badge+'</span>':"")+'</div></div>';
      if(p.digital){
        priceHtml = '<div class="card-price"><span class="price">'+money(p.price)+'</span><span class="price-per">· $25 · $50 · $75 · $100 — you choose</span></div>';
        shipHtml = '<p class="card-ship">Digital delivery by email · no shipping charge</p>';
      } else {
        priceHtml = '<div class="card-price"><span class="price">'+money(p.price)+'</span><span class="price-per">· pick 3 or 5 samples — $5 each</span></div>';
        shipHtml = '<p class="card-ship">+ shipping at checkout · 0.75–1.25 lb · paid by customer</p>';
      }
      detailLabel = 'Details &amp; options';
    } else {
      photo = '<div class="card-photo"><div class="ph-bag"><img src="'+p.img+'" alt="CoffeeTurca '+p.name+' 1 lb coffee bag" loading="lazy" decoding="async" /></div><div class="ph-scene"><img src="'+p.scene+'" alt="'+p.name+' coffee scene" loading="lazy" decoding="async" /></div></div>';
      top = '<div class="card-top has-roast">'
        +'<div class="card-head"><span class="card-cat">'+p.cat+'</span><h3>'+p.name+'</h3>'+(p.badge?'<span class="badge">'+p.badge+'</span>':"")+'</div>'
        + ROAST_EMBLEM + '</div>';
      /* A proposed reference price is not itself a verified prior regular price. */
      var verifiedSavings = p.listPriceVerified === true && Math.round((p.listPrice-p.price)*100) === 100;
      // Fresh prices launched 2026-12-28. Retire the badge automatically after Jan 11 ET.
      var newPrice = p.id >= 1 && p.id <= 105 && Date.now() < Date.parse('2027-01-12T05:00:00Z');
      var comparison = verifiedSavings ? '<span class="verified-price-comparison"><del aria-label="Regular price '+money(p.listPrice)+'">'+money(p.listPrice)+'</del><span class="verified-save">SAVE $1</span></span>' : (newPrice ? '<span class="verified-save new-price-badge">NEW PRICE</span>' : '');
      priceHtml = '<div class="card-price"><span class="price">'+money(p.price)+'</span><span class="price-per">/ 1 lb bag</span>'+comparison+'</div>';
      shipHtml = '<p class="card-ship">+ shipping at checkout · by weight &amp; destination · paid by customer</p>';
      detailLabel = 'Full story &amp; grinds';
    }
    var line0 = productLine(p.id);
    var qty = inList ? productQty(p.id) : 0;
    var up = inList ? unitPrice(p, line0) : p.price;
    var pTotal = inList ? productLines(p.id).reduce(function(a,l){return a+unitPrice(p,l)*l.qty},0) : 0;
    var grindNote = "";
    if(inList && !p.gift) grindNote = line0.grind || "Whole Bean";
    if(inList && p.digital) grindNote = money(up)+" card";
    /* Card grind selector (coffee cards only): the grind chosen on the card
       drives the card's Add button and its in-cart steppers, so a customer
       who wants ground coffee never has to open the dialog to find it.
       state.grindById is the same slot the dialog reads, so the two stay
       in step. Gift cards / Sample Flight have no grind — no selector. */
    var selGrind = p.gift ? "" : (state.grindById[p.id] || "Whole Bean");
    var selLine = p.gift ? null : (state.list[lineKey(p.id, selGrind)] || null);
    var grindHtml = "";
    if(!p.gift){
      grindHtml = '<div class="card-grindrow"><span class="card-grind-label">Grind</span>'
        +'<select class="grind-sel card-grind-sel" data-cardgrind="'+p.id+'" aria-label="Grind for '+p.name+'">'
        + GRINDS.map(function(gr){return '<option value="'+gr.name+'"'+(gr.name===selGrind?" selected":"")+'>'+gr.name+'</option>'}).join("")
        +'</select></div>';
    }
    var actions;
    if(!inList){
      actions = '<div class="card-actions"><button type="button" class="btn-detail" data-detail="'+p.id+'">'+detailLabel+'</button>'
        +'<button type="button" class="btn-add" data-add="'+p.id+'">Add to Cart</button></div>';
    } else if(!p.gift && !selLine){
      /* other grind(s) of this coffee are in the cart, the selected one is
         not: summarise what is in, and let Add put the selected grind in */
      actions = '<div class="card-actions" style="align-items:flex-start"><button type="button" class="btn-detail" data-detail="'+p.id+'">'+detailLabel+'</button>'
        +'<div class="card-incart"><span class="in-cart-note">✓ In cart · '+money(pTotal)+(grindNote?' · '+grindNote:'')+'</span>'
        +'<div class="card-incart-row"><button type="button" class="btn-add" style="flex:1;padding:8px 10px;min-height:42px" data-add="'+p.id+'">Add to Cart</button>'
        +'<button type="button" class="btn-viewcart" data-viewcart="1">View Cart</button></div></div></div>';
    } else {
      var noteQty = (!p.gift && selLine) ? selLine.qty : qty;
      var noteTotal = (!p.gift && selLine) ? unitPrice(p, selLine)*selLine.qty : pTotal;
      var noteGrind = (!p.gift && selLine) ? selGrind : grindNote;
      actions = '<div class="card-actions" style="align-items:flex-start"><button type="button" class="btn-detail" data-detail="'+p.id+'">'+detailLabel+'</button>'
        +'<div class="card-incart"><span class="in-cart-note">✓ In cart · '+money(noteTotal)+(noteGrind?' · '+noteGrind:'')+'</span>'
        +'<div class="card-incart-row"><span class="qty-ctl"><button type="button" data-carddec="'+p.id+'" aria-label="One less '+p.name+'">−</button><b>'+noteQty+'</b><button type="button" data-cardinc="'+p.id+'" aria-label="One more '+p.name+'">+</button></span>'
        +'<button type="button" class="btn-viewcart" data-viewcart="1">View Cart</button></div></div></div>';
    }
    return '<article class="card">'
      + photo
      + top
      +'<div class="card-body"><p class="card-desc">'+p.desc+'</p>'
      +(p.notes.length?'<div class="card-notes">'+p.notes.map(function(n){return '<span class="note">'+n+'</span>'}).join("")+'</div>':"")
      + priceHtml
      + grindHtml
      + shipHtml + '</div>'
      + actions
      +'</article>';
  }).join("");
  observeRoastEmblems(grid);
  Array.prototype.forEach.call(grid.querySelectorAll("[data-detail]"),function(b){b.addEventListener("click",function(){openModal(+b.getAttribute("data-detail"))})});
  Array.prototype.forEach.call(grid.querySelectorAll("[data-add]"),function(b){b.addEventListener("click",function(){var id=+b.getAttribute("data-add"); var prod=PRODUCTS.filter(function(x){return x.id===id})[0]; addToCart(id,1,null,false,(prod && !prod.gift) ? (state.grindById[id] || "Whole Bean") : null)})});
  Array.prototype.forEach.call(grid.querySelectorAll("[data-cardgrind]"),function(s){s.addEventListener("change",function(){state.grindById[+s.getAttribute("data-cardgrind")]=s.value; renderGrid();})});
  Array.prototype.forEach.call(grid.querySelectorAll("[data-cardinc]"),function(b){b.addEventListener("click",function(){var id=+b.getAttribute("data-cardinc"); var prod=PRODUCTS.filter(function(x){return x.id===id})[0]; addToCart(id,1,null,true,(prod && !prod.gift) ? (state.grindById[id] || "Whole Bean") : null)})});
  Array.prototype.forEach.call(grid.querySelectorAll("[data-carddec]"),function(b){b.addEventListener("click",function(){var id=+b.getAttribute("data-carddec"); var prod=PRODUCTS.filter(function(x){return x.id===id})[0]; var line=(prod && !prod.gift) ? (state.list[lineKey(id, state.grindById[id] || "Whole Bean")] || productLine(id)) : productLine(id); if(!line) return; if(line.qty>1) setLineQty(lineKey(line.id,line.grind), line.qty-1); else removeLine(lineKey(line.id,line.grind)); })});
  Array.prototype.forEach.call(grid.querySelectorAll("[data-viewcart]"),function(b){b.addEventListener("click",function(){openDrawer()})});
}

/* cart */
/* cha-ching: the standard cash-register sound, embedded (no external file).
   Played only from user-click handlers (add to cart / complete order). */
var KACHING_SRC = "data:audio/mp4;base64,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";
var kachingAudio = null;
function playChaChing(){
  try{
    if(!kachingAudio){ kachingAudio = new Audio(KACHING_SRC); kachingAudio.preload = "auto"; }
    kachingAudio.currentTime = 0;
    var pr = kachingAudio.play();
    if(pr && pr.catch){ pr.catch(function(){}); }
  }catch(e){}
}
function bumpBadge(){ var el=$("#listCount"); if(!el) return; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
/* ---------- ONE CART — the shop's server cart is the only cart ----------
   This page used to keep its own in-page cart and hand the lines to the
   shop at Pay time (?products=); the two drifted apart — browse to the
   checkout, come back, and this cart read empty while the shop cart still
   held the lines, so the next add piled onto a cart the customer could
   not see. Now every add / change / remove goes straight to the server
   cart on THIS domain (the path-split routes /cart/* to the shop) and
   the badge, the cards and the drawer render the state the server
   returns. state.list below is only a projection of that state, keyed
   by "productId|grind" so one product can hold several grind lines,
   exactly like the server cart. */
var SERVER_SLUG = {106:"gift-card", 107:"sample-flight"}; /* showcase rows that carry no slug of their own */
var COFFEE_NAMES = PRODUCTS.filter(function(x){return !x.gift && !x.sample;}).map(function(x){return x.name;});
function flightSizeOf(p){ return (state.flightSizeById && state.flightSizeById[p.id]) || (p.flightSizes ? p.flightSizes[0].count : 3); }
function flightSpecOf(p){ var sz = flightSizeOf(p); return p.flightSizes.filter(function(s){return s.count===sz;})[0] || p.flightSizes[0]; }
function prodSlug(p){ return p.slug || SERVER_SLUG[p.id] || null; }
function lineKey(id, grind){ return id+"|"+(grind||""); }
function productLines(id){ return Object.keys(state.list).filter(function(k){return state.list[k].id===id}).map(function(k){return state.list[k]}); }
function productQty(id){ return productLines(id).reduce(function(a,it){return a+it.qty},0); }
function productLine(id){
  var lines = productLines(id); if(!lines.length) return null;
  var g = state.grindById[id];
  for(var i=0;i<lines.length;i++){ if(lines[i].grind===g) return lines[i]; }
  return lines[0];
}
function applyServerState(st){
  if(!st || !st.lines) return;
  var list = {};
  st.lines.forEach(function(l){
    var p = l.slug ? PRODUCTS.filter(function(x){return x.slug===l.slug})[0] : null;
    if(!p && l.groupId){ var n = parseInt(String(l.groupId).replace(/\D/g,""),10); p = PRODUCTS.filter(function(x){return x.id===n})[0]; }
    if(!p) return;
    var it = {id:p.id, qty:l.qty, grind:l.grind||"Whole Bean"};
    if(l.unitPrice) it.unitPrice = l.unitPrice;
    if(l.flight){ it.flight = l.flight; it.picks = l.picks || []; }
    if(p.digital){
      var amt = parseInt(String(l.grind||"").replace(/\D/g,""),10);
      it.amount = (p.amounts && p.amounts.indexOf(amt)>-1) ? amt : (p.amounts ? p.amounts[0] : 0);
      if(!state.amtById[p.id]) state.amtById[p.id] = it.amount;
    } else if(!state.grindById[p.id]){ state.grindById[p.id] = it.grind; }
    list[lineKey(p.id, it.flight ? it.grind+'|'+(it.picks||[]).join('~') : it.grind)] = it;
  });
  state.list = list;
}
function cartApi(path, fields){
  return fetch(path+"?json=1",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:new URLSearchParams(fields).toString(),credentials:"same-origin"})
    .then(function(r){
      return r.json().catch(function(){ return null; }).then(function(st){
        /* An HTTP failure (503 etc.) without an error message in the body
           is a failure, never a success: reject so cartOp shows its error
           toast and success callbacks (check marks, cha-ching) do not run. */
        if(!r.ok && !(st && st.error)) throw new Error("HTTP " + r.status);
        return st;
      });
    })
    .then(function(st){ if(st && !st.error) applyServerState(st); return st; });
}
function cartChanged(){ syncListUI(); renderGrid(); }
/* Sample of a specific coffee: rides the existing sample flow \u2014 the
   coffee-sample catalog line carries the pick in its grind field. */
function addSampleOf(name){
  cartOp(cartApi("/cart/add", {slug:"coffee-sample", grind:"Ground \u2014 "+name, qty:"1"}), function(){
    playChaChing(); bumpBadge(); closeAll(); toast("Sample added: "+name+" (Ground)"); openDrawer();
  });
}
function cartOp(promise, onOk){
  promise.then(function(st){
    if(st && st.error){ toast(st.error); return; }
    cartChanged();
    if(onOk) onOk(st);
  }).catch(function(){ toast("Connection hiccup — your cart could not be updated. Please try again."); });
}
/* One-time migration: an older copy of this page kept its cart in
   localStorage. If any such lines are still stored, pour them into the
   server cart once, then clear the local copy for good. Returns true
   when a migration started (it re-reads the state when it finishes). */
var LEGACY_CART_KEYS = ["ct_cart","ctCart","coffeeCart","coffeeturca_cart","cartList"];
function migrateLegacyCart(){
  var legacy = null;
  try{
    for(var i=0;i<LEGACY_CART_KEYS.length;i++){
      var raw = window.localStorage ? localStorage.getItem(LEGACY_CART_KEYS[i]) : null;
      if(raw){ legacy = {key:LEGACY_CART_KEYS[i], raw:raw}; break; }
    }
  }catch(e){}
  if(!legacy) return false;
  try{ localStorage.removeItem(legacy.key); }catch(e){}
  var lines = [];
  try{
    var parsed = JSON.parse(legacy.raw);
    var arr = Array.isArray(parsed) ? parsed : Object.keys(parsed||{}).map(function(k){ return parsed[k]; });
    arr.forEach(function(x){
      if(!x) return;
      var p = x.slug ? PRODUCTS.filter(function(y){return y.slug===x.slug})[0]
            : PRODUCTS.filter(function(y){return y.id===(+x.id||+x.productId)})[0];
      if(p && x.qty) lines.push({p:p, qty:Math.max(1,Math.min(20,+x.qty||1)), grind:x.grind||"Whole Bean", amount:x.amount});
    });
  }catch(e){}
  if(!lines.length) return false;
  var chain = Promise.resolve();
  lines.forEach(function(l){
    chain = chain.then(function(){
      var f = {slug:prodSlug(l.p), qty:String(l.qty)};
      if(l.p.digital){ if(l.amount) f.amount = String(l.amount); } else { f.grind = l.grind; }
      return cartApi("/cart/add", f);
    });
  });
  chain.then(function(){
    return fetch("/cart/state.json",{credentials:"same-origin"}).then(function(r){ return r.json(); });
  }).then(function(st){ applyServerState(st); cartChanged(); }).catch(function(){});
  return true;
}
function loadServerCart(){
  fetch("/cart/state.json",{credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(st){
    if(!migrateLegacyCart()){ applyServerState(st); cartChanged(); }
  }).catch(function(){});
}
function addToCart(id, qty, after, quiet, grind){
  qty = Math.max(1, Math.min(20, qty||1));
  var p = PRODUCTS.filter(function(x){return x.id===id})[0]; if(!p) return;
  var slug = prodSlug(p); if(!slug){ toast("That item is not available online right now."); return; }
  var f = {slug:slug, qty:String(qty)};
  if(p.flightSizes){
    if(!document.querySelector('.flight-pick-sel')){ openModal(id); return; }
    var fsz2 = flightSizeOf(p);
    var ff = {slug:slug, qty:String(qty), size:String(fsz2)};
    for(var n2=1;n2<=fsz2;n2++){
      var sv = (document.querySelector('.flight-pick-sel[data-pick="'+n2+'"]')||{}).value || "";
      if(!sv){ toast("Please pick a coffee for every sample slot."); return; }
      ff["pick"+n2] = sv;
    }
    cartOp(cartApi("/cart/add", ff), function(){
      if(!quiet){ playChaChing(); bumpBadge(); toast(p.name+" added to your cart ✦", true); }
      if(after) after();
    });
    return;
  }
  if(p.digital){ f.amount = String(state.amtById[id] || p.amounts[0]); }
  else { var line = productLine(id); f.grind = grind || (line ? line.grind : (state.grindById[id] || "Whole Bean")); }
  cartOp(cartApi("/cart/add", f), function(){
    if(!quiet){ playChaChing(); bumpBadge(); toast(p.name+" added to your cart ✦", true); }
    if(after) after();
  });
}
function setLineQty(key, qty){
  var it = state.list[key]; if(!it) return;
  if(qty<=0){ removeLine(key); return; }
  var p = PRODUCTS.filter(function(x){return x.id===it.id})[0]; if(!p) return;
  qty = Math.max(1, Math.min(20, qty));
  if(qty===it.qty){ cartChanged(); return; }
  cartOp(cartApi("/cart/update", {slug:prodSlug(p), grind:it.grind, qty:String(qty)}));
}
function setCartQty(id, qty){
  var line = productLine(id); if(!line) return;
  setLineQty(lineKey(line.id, line.grind), qty);
}
function removeLine(key, after){
  var it = state.list[key]; if(!it) return;
  var p = PRODUCTS.filter(function(x){return x.id===it.id})[0]; if(!p) return;
  cartOp(cartApi("/cart/remove", {slug:prodSlug(p), grind:it.grind}), function(){
    toast((p?p.name:"Item")+" removed from your cart");
    if(after) after();
  });
}
function removeFromCart(id, after){
  var line = productLine(id); if(!line){ if(after) after(); return; }
  removeLine(lineKey(line.id, line.grind), after);
}
function setLineGrind(key, newGrind){
  var it = state.list[key]; if(!it) return;
  var p = PRODUCTS.filter(function(x){return x.id===it.id})[0]; if(!p) return;
  state.grindById[it.id] = newGrind;
  cartOp(cartApi("/cart/update", {slug:prodSlug(p), grind:it.grind, newGrind:newGrind}), function(){
    toast("Grind updated to "+newGrind);
  });
}
function setLineAmount(key, amount){
  var it = state.list[key]; if(!it) return;
  var p = PRODUCTS.filter(function(x){return x.id===it.id})[0]; if(!p) return;
  state.amtById[it.id] = amount;
  cartOp(cartApi("/cart/update", {slug:prodSlug(p), grind:it.grind, newGrind:"$"+amount+" Gift Card"}));
}
function clearServerCart(){
  var keys = Object.keys(state.list);
  if(!keys.length) return;
  var chain = Promise.resolve();
  keys.forEach(function(k){
    var it = state.list[k]; var p = PRODUCTS.filter(function(x){return x.id===it.id})[0];
    if(!p) return;
    chain = chain.then(function(){ return cartApi("/cart/remove", {slug:prodSlug(p), grind:it.grind}); });
  });
  chain.then(function(){ cartChanged(); toast("Cart cleared"); }).catch(function(){ cartChanged(); });
}
function toggleList(id){
  if(productLine(id)) removeFromCart(id); else addToCart(id,1);
}
function unitPrice(p,it){ return (p.amounts && it && it.amount) ? it.amount : (it && it.unitPrice ? it.unitPrice : p.price); }
/* PWA app badge: mirror the cart count on the installed app icon, where supported */
function syncAppBadge(){
  try{
    var n = listCount();
    if(n>0){ if(navigator.setAppBadge){ var r = navigator.setAppBadge(n); if(r && r.catch) r.catch(function(){}); } }
    else if(navigator.clearAppBadge){ var r2 = navigator.clearAppBadge(); if(r2 && r2.catch) r2.catch(function(){}); }
  }catch(e){}
}
/* ---------- shipping: weight + zone, from Columbia, MD ---------- */
/* Each 1 lb bag ships at 1.4 lb packed. Rates are USPS Ground Advantage level,
   estimated by destination zone with a safety buffer built in — shipping is
   always paid by the customer and is never free. */
var BAG_SHIP_LB = 1.4;
var SHIP_ZONES = [
  {label:"MD · DC · VA · WV · DE · PA", states:["MD","DC","VA","WV","DE","PA"], first:7.95, extra:2.45},
  {label:"Northeast & nearby — NY · NJ · CT · NC · SC · OH · IN · KY · TN", states:["NY","NJ","CT","NC","SC","OH","IN","KY","TN"], first:8.95, extra:2.95},
  {label:"Southeast & Midwest — FL · GA · AL · MS · IL · MI · WI · MA · VT · NH · ME · RI", states:["FL","GA","AL","MS","IL","MI","WI","MA","VT","NH","ME","RI"], first:9.95, extra:3.45},
  {label:"Central — TX · OK · AR · LA · MO · IA · MN · KS · NE · ND · SD", states:["TX","OK","AR","LA","MO","IA","MN","KS","NE","ND","SD"], first:11.49, extra:3.95},
  {label:"Mountain — CO · UT · AZ · NM · WY · MT · ID · NV", states:["CO","UT","AZ","NM","WY","MT","ID","NV"], first:12.95, extra:4.45},
  {label:"West Coast — CA · OR · WA", states:["CA","OR","WA"], first:14.49, extra:4.95},
  {label:"Alaska & Hawaii — AK · HI", states:["AK","HI"], first:21.95, extra:7.95}
];
var US_STATES = [["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"]];
function zoneFor(stateCode){
  for(var i=0;i<SHIP_ZONES.length;i++){ if(SHIP_ZONES[i].states.indexOf(stateCode)>-1) return SHIP_ZONES[i]; }
  return null;
}
function cartTotals(){
  var ids = Object.keys(state.list);
  var bags = 0, units = 0, items = 0, weight = 0, subtotal = 0, hasGift = false;
  ids.forEach(function(k){ var it=state.list[k]; var p=PRODUCTS.filter(function(x){return x.id===it.id})[0]; items+=it.qty; subtotal+=unitPrice(p,it)*it.qty; if(p.gift) hasGift=true; if(!p.digital){ units+=it.qty; weight+=it.qty*(it.flight?(it.flight===5?1.25:0.75):(p.shipLb||BAG_SHIP_LB)); if(!p.gift && !p.sample) bags+=it.qty; } });
  var zone = state.shipState ? zoneFor(state.shipState) : null;
  var shipping;
  if(units>0){ shipping = zone ? zone.first + (units-1)*zone.extra : null; }
  else { shipping = ids.length ? 0 : null; }
  return {bags:bags, units:units, items:items, hasGift:hasGift, digitalOnly:(ids.length>0 && units===0), subtotal:subtotal, weight:weight, zone:zone, shipping:shipping, total:(shipping===null?null:subtotal+shipping)};
}

var drawerBuilt = false;
function buildDrawer(){
  if(drawerBuilt) return;
  drawerBuilt = true;
  $("#drawer").innerHTML =
    '<div class="drawer-head"><h3 id="drawerTitle">My Cart</h3><button class="x-btn" id="closeDrawer" type="button" aria-label="Close cart">✕</button></div>'
    +'<div class="drawer-continue"><button type="button" class="btn btn-ghost" id="continueTop">← Continue shopping</button></div>'
    +'<div class="drawer-body" id="drawerBody"></div>';
  $("#closeDrawer").addEventListener("click",closeAll);
  $("#continueTop").addEventListener("click",continueShopping);
}
function syncListUI(){
  $("#listCount").textContent = listCount();
  syncAppBadge();
  if(!drawerBuilt) return;
  var dt=$("#drawerTitle"); if(dt) dt.textContent = listCount() ? "My Cart · "+listCount()+" item"+(listCount()===1?"":"s") : "My Cart";
  var body = $("#drawerBody");
  var ids = Object.keys(state.list);
  if(!ids.length){
    body.innerHTML = '<div class="empty-cart"><span class="ec-ic">'+beanSVG(36,"#B98A2F")+'</span><h4>Your cart is empty</h4><p>No coffees yet. Browse the shelf, open a coffee for its full story and grinds, then add it here — you can change grind and quantity anytime before checkout.</p><button type="button" class="btn btn-solid" id="emptyShopBtn" style="justify-content:center;width:100%">Browse the 105 coffees</button></div>'
      +'<p style="font-size:.82rem;color:var(--muted);margin:6px 0 0">Shipping is calculated in the cart by total weight and delivery state — always paid by the customer. No free shipping, no surprises.</p>';
    var eb=$("#emptyShopBtn"); if(eb) eb.addEventListener("click",continueShopping);
    return;
  }
  var t0 = cartTotals();
  var summaryHtml = '<div class="cart-summary"><span class="cart-chip"><b>'+t0.items+'</b>&nbsp;item'+(t0.items===1?'':'s')+'</span>'
    +(t0.weight?'<span class="cart-chip"><b>'+t0.weight.toFixed(1)+' lb</b>&nbsp;packed weight</span>':'<span class="cart-chip">Digital delivery</span>')
    +'<span class="cart-chip">Subtotal&nbsp;<b>'+money(t0.subtotal)+'</b></span></div>'
    +'<p style="font-size:.82rem;color:var(--muted);margin:0 0 4px">Tap a coffee name or “Details” to see its full story, photos and grind guide. Grind and quantity can be changed right here.</p>';
  body.innerHTML = summaryHtml + ids.map(function(k){
    var it = state.list[k]; var p = PRODUCTS.filter(function(x){return x.id===it.id})[0];
    var sub, ctl = "", meta = "";
    var up = unitPrice(p,it);
    if(p.digital){
      var amt = it.amount || p.amounts[0];
      sub = 'Digital gift card · delivered by email';
      meta = money(amt)+' each × '+it.qty+' = '+money(up*it.qty);
      ctl = '<select class="grind-sel" data-amtsel="'+k+'" aria-label="Gift card amount">'+p.amounts.map(function(a){return '<option value="'+a+'"'+(a===amt?" selected":"")+'>'+money(a)+' gift card</option>'}).join("")+'</select>';
    } else if(p.sample){
      sub = '0.14 lb (64 g) sample bag · '+(it.grind||"Ground");
      meta = money(p.price)+' each × '+it.qty+' = '+money(up*it.qty)+' · ships at 0.25 lb';
    } else if(p.gift){
      if(it.flight && it.picks && it.picks.length){
        sub = 'Sample flight · '+it.flight+' ground samples: '+it.picks.join(', ');
        meta = money(up)+' each × '+it.qty+' = '+money(up*it.qty)+' · ships at '+(it.flight===5?'1.25':'0.75')+' lb';
      } else {
        sub = 'Sample flight · pick your own coffees';
        meta = money(up)+' each × '+it.qty+' = '+money(up*it.qty);
      }
    } else {
      sub = '1 lb (454 g) sealed bag · '+(it.grind||"Whole Bean");
      meta = money(p.price)+' each × '+it.qty+' = '+money(up*it.qty)+' · '+(it.qty*1.4).toFixed(1)+' lb packed';
      ctl = '<select class="grind-sel" data-grindsel="'+k+'" aria-label="Grind for '+p.name+'">'+GRINDS.map(function(gr){return '<option value="'+gr.name+'"'+(gr.name===it.grind?" selected":"")+'>'+gr.name+'</option>'}).join("")+'</select>';
    }
    return '<div class="d-item"><span class="d-thumb"><img src="'+p.img+'" alt="" loading="lazy" /></span><div style="flex:1;min-width:0"><span class="d-name">'+p.name+'</span><span class="d-sub">'+sub+'</span><div class="d-meta">'+meta+'</div>'
      + ctl
      +'<div class="d-actions"><span class="qty-ctl"><button type="button" data-dec="'+k+'" aria-label="One less '+p.name+'">−</button><b>'+it.qty+'</b><button type="button" data-inc="'+k+'" aria-label="One more '+p.name+'">+</button></span>'
      +(it.qty>=20?'<span style="font-size:.74rem;color:var(--muted);font-weight:700">Max 20</span>':'')
      +(p.sample?'':'<button type="button" class="d-link" data-detailopen="'+p.id+'">Details</button>')
      +'<button type="button" class="d-remove" data-rm="'+k+'" aria-label="Remove '+p.name+'">Remove</button></div></div>'
      +'<span class="dp">'+money(up*it.qty)+'</span></div>';
  }).join("") + '<button type="button" class="clear-cart" id="clearCartBtn">Clear cart</button>'
    + '<button type="button" class="btn btn-ghost" id="continueBottom" style="width:100%;justify-content:center;margin-top:10px">← Continue shopping</button>';
  var cb0=$("#continueBottom"); if(cb0) cb0.addEventListener("click",continueShopping);
  Array.prototype.forEach.call(body.querySelectorAll("[data-rm]"),function(b){b.addEventListener("click",function(){removeLine(b.getAttribute("data-rm"));})});
  Array.prototype.forEach.call(body.querySelectorAll("[data-detailopen]"),function(b){b.addEventListener("click",function(){var id=+b.getAttribute("data-detailopen"); closeAll(); openModal(id);})});
  var cc=$("#clearCartBtn"); if(cc) cc.addEventListener("click",function(){ if(cc.classList.contains("confirm")){ clearServerCart(); } else { cc.classList.add("confirm"); cc.textContent="Tap again to remove all items"; setTimeout(function(){ if(cc.isConnected){ cc.classList.remove("confirm"); cc.textContent="Clear cart"; } },3000); } });
  Array.prototype.forEach.call(body.querySelectorAll("[data-inc]"),function(b){b.addEventListener("click",function(){var key=b.getAttribute("data-inc"); setLineQty(key, state.list[key].qty+1);})});
  Array.prototype.forEach.call(body.querySelectorAll("[data-dec]"),function(b){b.addEventListener("click",function(){var key=b.getAttribute("data-dec"); if(state.list[key].qty>1) setLineQty(key, state.list[key].qty-1); else removeLine(key); })});
  Array.prototype.forEach.call(body.querySelectorAll("[data-grindsel]"),function(s){s.addEventListener("change",function(){setLineGrind(s.getAttribute("data-grindsel"), s.value);})});
  Array.prototype.forEach.call(body.querySelectorAll("[data-amtsel]"),function(s){s.addEventListener("change",function(){setLineAmount(s.getAttribute("data-amtsel"), +s.value);})});
  renderCartFoot();
}
/* One cart with the shop site: the lines already live in the shop's
   server cart (every add/change above wrote them there), so Pay goes
   straight to the checkout on this same domain — nothing is handed
   over, nothing can drift. */
function shopCheckout(){
  return {url:"https://coffeeturcaus.com/checkout", carried:true, extra:false};
}
function renderCartFoot(){
  var body = $("#drawerBody");
  var t = cartTotals();
  var co = shopCheckout();
  var subLabel, shipLabel;
  if(t.digitalOnly){ subLabel = 'Subtotal ('+t.items+' item'+(t.items===1?'':'s')+' · digital delivery)'; shipLabel = 'Shipping · delivered by email'; }
  else if(t.hasGift){ subLabel = 'Subtotal ('+t.units+' package'+(t.units===1?'':'s')+' · '+t.weight.toFixed(1)+' lb packed)'; shipLabel = 'Shipping'+(t.zone?' · '+t.zone.label.split("—")[0]:''); }
  else { subLabel = 'Coffee subtotal ('+t.bags+' bag'+(t.bags===1?'':'s')+' · '+t.weight.toFixed(1)+' lb packed)'; shipLabel = 'Shipping'+(t.zone?' · '+t.zone.label.split("—")[0]:''); }
  var stateOpts = '<option value="">Select delivery state…</option>' + US_STATES.map(function(s){return '<option value="'+s[0]+'"'+(s[0]===state.shipState?" selected":"")+'>'+s[1]+' ('+s[0]+')</option>'}).join("");
  body.insertAdjacentHTML("beforeend",
    '<div class="co-block"><div class="ship-rows">'
    +'<div class="row"><span>'+subLabel+'</span><b>'+money(t.subtotal)+'</b></div>'
    +'<label style="font-size:.84rem;font-weight:800;color:var(--ink2)">Delivery state — shipping from Columbia, MD'
    +'<select class="state-sel" id="shipStateSel" aria-label="Delivery state">'+stateOpts+'</select></label>'
    +'<div class="row"><span>'+shipLabel+'</span><b>'+(t.shipping===null?'Select state':money(t.shipping))+'</b></div>'
    +'<div class="row grand"><span>Total</span><b>'+(t.total===null?money(t.subtotal):money(t.total))+'</b></div></div>'
    +'<p>Shipping is an estimate at USPS Ground Advantage level, by total weight (1.4 lb per bag, packed) and destination zone — <b>always paid by the customer</b>. There is no free shipping; the exact postage is confirmed at checkout, before you pay.</p>'
    +'<a class="btn btn-solid" id="payNowBtn" href="'+co.url+'" style="width:100%;justify-content:center;margin-top:14px">'+(co.carried?('Pay securely · '+money(t.total===null?t.subtotal:t.total)):'Continue to secure checkout')+'</a>'
    +'<div class="pay-chips" style="margin:12px 0 0" aria-label="Payment methods accepted at checkout"><span class="pay-chip">PayPal</span><span class="pay-chip">Apple Pay</span><span class="pay-chip">Card</span></div>'
    +(co.carried
      ? '<p style="margin:10px 0 0">That’s the whole flow: <b>add to cart → pay → done.</b> This one button takes you straight to our secure checkout with your coffees and grinds already in place — no account, no forms here. You add your delivery address on that secure page and pay with PayPal, Apple Pay or any card.</p>'
      : '<p style="margin:10px 0 0">Gift cards and the Sample Flight check out on our shop site — this button takes you straight there to finish in one tap, with PayPal, Apple Pay or any card. No account needed.</p>')
    +(co.carried&&co.extra?'<p style="margin:8px 0 0">Your gift card / Sample Flight can’t ride along with this button — you can add it on the shop site in one tap; every coffee above is already packed into this checkout.</p>':'')
    +'<button type="button" class="btn btn-ghost" id="continueCheckout" style="width:100%;justify-content:center;margin-top:12px">← Continue shopping</button></div>');
  $("#shipStateSel").addEventListener("change",function(e){ state.shipState = e.target.value; syncListUI(); });
  var cbc=$("#continueCheckout"); if(cbc) cbc.addEventListener("click",continueShopping);
}
function openDrawer(){buildDrawer();syncListUI();$("#drawer").classList.add("open");$("#overlay").classList.add("open");document.body.style.overflow="hidden"}
function closeAll(){$("#drawer").classList.remove("open");$("#modal").classList.remove("open");var qm=$("#qmenu");if(qm)qm.classList.remove("open");$("#overlay").classList.remove("open");document.body.style.overflow=""}
function continueShopping(){ closeAll(); var s=document.getElementById("shop"); if(s) s.scrollIntoView(); }
$("#openList").addEventListener("click",openDrawer);
$("#overlay").addEventListener("click",closeAll);

/* ---------- quick shop menu ----------
   Shop no longer scrolls to the shelf: it opens this menu in place.
   Every coffee appears once, under its own category (the decaf runs of
   a region sit with that region and carry a Decaf tag). The round +
   adds 1 lb Whole Bean through the same addToCart the cards use, so
   the server cart, badge and toast behave exactly as elsewhere. */
var QM_CATS = ["Flavored Coffee","Central & South America","Africa","Indonesia","Islands","Blends & Special Roasts","Holiday Flavors"];
var QM_LABELS = {"Flavored Coffee":"Flavored Coffees","Central & South America":"Central & South America","Africa":"Africa","Indonesia":"Indonesia","Islands":"Islands","Blends & Special Roasts":"Blends & Special Roasts","Holiday Flavors":"Holiday Flavors"};
function buildQMenu(){
  var query = parseCoffeeSearch($("#qmenuSearch").value||"");
  var q = query.term;
  var sub=$("#qmenu .qmenu-sub");
  if(sub) sub.innerHTML=query.turkish ? 'All coffees are available in Turkish grind · tap a coffee to choose the grind and quantity.' : 'All 105 coffees · tap <b>+</b> to add 1 lb Whole Bean in one tap — tap a coffee for grind &amp; quantity.';
  var html = "", shown = 0;
  QM_CATS.forEach(function(cat){
    var rows = PRODUCTS.filter(function(p){
      if(p.noGrid || p.groups.indexOf("gift")>-1) return false;
      if(p.cat.split(" · ")[0] !== cat) return false;
      if(!q) return true;
      return normalizeCoffeeSearch(p.name+" "+p.cat).indexOf(q)>-1;
    });
    if(!rows.length) return;
    html += '<div class="qm-cat">'+QM_LABELS[cat]+'</div>';
    rows.forEach(function(p){
      shown++;
      var decaf = p.groups.indexOf("decaf")>-1 ? '<span class="qm-tag">Decaf</span>' : '';
      html += '<div class="qm-row" data-qm-open="'+p.id+'" role="button" tabindex="0" aria-label="'+p.name+', '+money(p.price)+' — view grind and quantity options">'
        + '<span class="qm-name">'+p.name+decaf+'</span>'
        + '<span class="qm-price">'+money(p.price)+'</span>'
        + (query.turkish ? '<span class="qm-tag">Choose grind</span>' : '<button type="button" class="qm-add" data-qm-add="'+p.id+'" aria-label="Add '+p.name+' — 1 lb, Whole Bean — to cart">+</button>')
        + '</div>';
    });
  });
  var hint = query.turkish && shown ? '<p class="qmenu-sub" role="status">Tap a coffee and choose <b>Ground – Turkish</b> for cezve brewing.</p>' : "";
  $("#qmenuBody").innerHTML = shown ? hint + html : '<div class="qm-empty">No coffee matches that search — try “hazelnut”, “decaf” or a country name.</div>';
}
function openQMenu(){
  closeAll();
  buildQMenu();
  $("#qmenu").classList.add("open"); $("#overlay").classList.add("open"); document.body.style.overflow="hidden";
  var si = $("#qmenuSearch"); if(si && window.innerWidth>=760){ try{ si.focus({preventScroll:true}); }catch(e){ si.focus(); } }
}
$("#qmenuClose").addEventListener("click",closeAll);
$("#qmenuSearch").addEventListener("input",buildQMenu);
$("#qmenuBody").addEventListener("click",function(e){
  var t = e.target;
  var add = (t.closest ? t.closest("[data-qm-add]") : null);
  if(add){
    e.stopPropagation();
    /* The check mark is a success claim, so it is shown ONLY from the
       addToCart success callback (server-confirmed via cartOp). On a
       503 / network failure the button stays "+" and the error toast
       from cartOp is the only feedback. */
    var qmBtn = add;
    addToCart(+qmBtn.getAttribute("data-qm-add"), 1, function(){
      qmBtn.classList.add("added"); qmBtn.textContent = "✓";
      setTimeout(function(){ qmBtn.classList.remove("added"); qmBtn.textContent = "+"; }, 1300);
    }, false, "Whole Bean");
    return;
  }
  var row = (t.closest ? t.closest("[data-qm-open]") : null);
  if(row){ var id = +row.getAttribute("data-qm-open"); closeAll(); openModal(id); }
});
$("#qmenuBody").addEventListener("keydown",function(e){
  if(e.key!=="Enter" && e.key!==" ") return;
  var row = (e.target.closest ? e.target.closest("[data-qm-open]") : null);
  if(row && !e.target.hasAttribute("data-qm-add")){ e.preventDefault(); var id = +row.getAttribute("data-qm-open"); closeAll(); openModal(id); }
});
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeAll(); });


/* modal */
function openModal(id){
  var p = PRODUCTS.filter(function(x){return x.id===id})[0];
  var g = state.grindById[id] || "Whole Bean";
  var amt = p.amounts ? (state.amtById[id] || p.amounts[0]) : 0;
  var galleryHtml = p.digital
    ? '<div class="modal-gallery gift-card-hero"><div class="gift-card-mini" role="img" aria-label="CoffeeTurca digital gift card decorative preview"><img class="gift-card-mark" src="icon-192.png" alt="" width="192" height="192"><span class="gift-card-brand">COFFEETURCA</span><span class="gift-card-type">DIGITAL GIFT CARD</span><span class="gift-card-delivery">Delivered by email</span></div><div class="gift-card-copy"><div class="gift-kicker">A thoughtful gift</div><button type="button" class="gift-motion-toggle" aria-label="Pause gift animation" title="Pause animation" aria-pressed="false"><span aria-hidden="true">Ⅱ</span></button><div class="gift-choreography" aria-hidden="true"><div class="gift-phrase loop-phase gift-phase-one"><span>Give</span> <span>warmth.</span></div><div class="gift-phrase loop-phase gift-phase-two"><span>Share</span> <span>joy.</span></div><div class="gift-phrase loop-phase gift-phase-three"><span>Brew</span> <span>smiles.</span></div></div><p class="gift-tagline">A gift for every coffee lover.</p></div></div>'
    : p.gift
    ? '<div class="modal-gallery"><img class="mg-scene" src="'+p.img+'" alt="'+p.alt+'" loading="lazy" decoding="async" /></div>'
    : '<div class="modal-gallery"><img class="mg-bag" src="'+p.img+'" alt="CoffeeTurca '+p.name+' 1 lb coffee bag" loading="lazy" decoding="async" /><img class="mg-scene" src="'+p.scene+'" alt="'+p.name+' coffee scene" loading="lazy" decoding="async" /></div>';
  var optionsHtml, tableHtml, footHtml;
  if(p.amounts){
    optionsHtml = '<p class="m-label">CHOOSE YOUR AMOUNT</p>'
      +'<div class="grind-pills">'+p.amounts.map(function(a){return '<button type="button" class="gpill'+(a===amt?" on":"")+'" data-amount="'+a+'">'+money(a)+'</button>'}).join("")+'</div>'
      +'<div class="bag-note" id="whatYouGet"></div>';
    tableHtml = '<p class="m-label">PRICE</p>'
      +'<div class="modal-price" id="modalWebPrice">'+money(amt)+'</div>';
    footHtml = '<p style="font-size:.84rem;color:var(--muted);margin:12px 0 0">Digital product — delivered by email after checkout. No shipping charge and no shipping weight, ever.</p>';
  } else if(p.flightSizes){
    var fsz = flightSizeOf(p);
    optionsHtml = '<p class="m-label">HOW MANY SAMPLES?</p>'
      +'<div class="grind-pills">'+p.flightSizes.map(function(s){return '<button type="button" class="gpill'+(s.count===fsz?" on":"")+'" data-fsize="'+s.count+'">'+s.count+' samples — '+money(s.price)+'</button>'}).join("")+'</div>'
      +'<p class="m-label" style="margin-top:14px">PICK YOUR COFFEES — EVERY SAMPLE IS GROUND</p>'
      +[1,2,3,4,5].map(function(n){return '<label class="flight-pick-row" data-pickrow="'+n+'"'+(n>fsz?' style="display:none"':'')+'>Sample '+n+' <select class="flight-pick-sel" data-pick="'+n+'" aria-label="Sample '+n+' coffee"><option value="">Choose a coffee…</option>'+COFFEE_NAMES.map(function(nm){return '<option value="'+nm.replace(/"/g,"&quot;")+'">'+nm+'</option>'}).join("")+'</select></label>'}).join("")
      +'<div class="bag-note" id="whatYouGet"></div>'
      +'<p style="font-size:.84rem;color:var(--muted);margin:10px 0 0">Samples ship in a simple protective mailer — the photos show the sealed bags themselves.</p>';
    tableHtml = '<p class="m-label">PRICE</p>'
      +'<div class="modal-price" id="modalWebPrice">'+money(flightSpecOf(p).price)+'</div>';
    footHtml = '<p style="font-size:.84rem;color:var(--muted);margin:12px 0 0">Every sample is ground — there is no whole bean option at the sample size. Shipping extra, calculated at checkout by weight (0.75 lb for 3 samples · 1.25 lb for 5).</p>';
  } else if(p.gift){
    optionsHtml = '<div class="bag-note" id="whatYouGet"></div>';
    tableHtml = '<p class="m-label">PRICE</p>'
      +'<div class="modal-price">'+money(p.price)+'</div>';
    footHtml = '<p style="font-size:.84rem;color:var(--muted);margin:12px 0 0">Shipping extra, calculated at checkout.</p>';
  } else {
    optionsHtml = '<p class="m-label">CHOOSE YOUR GRIND — WHOLE BEAN IS THE DEFAULT</p>'
      +'<div class="grind-pills">'+GRINDS.map(function(gr){return '<button type="button" class="gpill'+(gr.name===g?" on":"")+'" data-grind="'+gr.name+'">'+gr.name+(gr.name==="Whole Bean"?" ★ default":"")+'</button>'}).join("")+'</div>'
      +'<div class="bag-note" id="whatYouGet"></div>';
    tableHtml = '<p class="m-label">PRICE</p>'
      +'<div class="modal-price">'+money(p.price)+'</div>';
    footHtml = '<p style="font-size:.84rem;color:var(--muted);margin:12px 0 0">Prices are for the coffee only. Shipping extra, calculated at checkout.</p>';
  }
  var sampleHtml = (!p.gift && !p.sample)
    ? '<div class="modal-sample"><span>Want to try it first? A sample of this coffee is <b>$5</b> \u2014 ground, sealed, 0.14 lb (64 g).</span><button type="button" class="btn btn-ghost" id="modalSampleAdd">Add Sample to Cart</button></div>'
    : "";
  $("#modalIn").innerHTML =
    '<div class="modal-top">'
    +'<div style="flex:1;min-width:0"><span class="card-cat">'+p.cat+'</span><h3 id="modalName">'+p.name+'</h3>'+(p.badge?'<span class="badge">'+p.badge+'</span>':"")+'</div>'
    +'<button class="x-btn" type="button" id="closeModal" aria-label="Close">✕</button></div>'
    + galleryHtml
    +(p.gift
      ? '<div class="bag-note">'+beanSVG(19,"#B98A2F")+'<span>'+p.note+'</span></div>'
      : '<div class="bag-note"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 8.5 7.2 4h9.6L18 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V8.5Z" stroke="#B98A2F" stroke-width="1.6" stroke-linejoin="round"/><path d="M6 8.5h12" stroke="#B98A2F" stroke-width="1.6"/></svg><span><b>About the bag:</b> the photo shows one example — yours may arrive in a different color or finish. Most of our bags are <b>black</b>; some batches come in <b>burgundy</b> or <b>silver</b>, and <b>gold</b> appears only rarely. The coffee inside and the full 1 lb (454 g) are always exactly the same.</span></div>')
    +'<p class="modal-desc">'+p.desc+'</p>'
    +(p.notes.length?'<div class="card-notes">'+p.notes.map(function(n){return '<span class="note">'+n+'</span>'}).join("")+'</div>':"")
    + (p.gift || p.amounts ? optionsHtml + tableHtml : tableHtml + sampleHtml + optionsHtml)
    + footHtml
    +'<div class="modal-qty-row"><span class="m-label">QUANTITY</span><span class="qty-ctl lg"><button type="button" id="modalQtyDec" aria-label="One less">−</button><b id="modalQtyVal">1</b><button type="button" id="modalQtyInc" aria-label="One more">+</button></span><span style="font-size:.82rem;color:var(--muted);font-weight:700" id="modalQtyHint"></span></div>'
    +(productLine(id)?'<div class="modal-incart"><span>✓ <b>'+productQty(id)+' already in your cart</b>'+(p.gift?'':' · '+(productLine(id).grind||"Whole Bean"))+' · '+money(productLines(id).reduce(function(a,l){return a+unitPrice(p,l)*l.qty},0))+'</span><button type="button" class="d-remove" id="modalRemove">Remove from cart</button></div>':"")
    +'<div class="modal-actions"><button type="button" class="btn btn-solid" id="modalAdd" style="flex:1;justify-content:center">Add to Cart</button>'+(productLine(id)?'<button type="button" class="btn btn-ghost" id="modalViewCart" style="flex:1;justify-content:center">View Cart →</button>':"")+'</div>';
  // Compact product sheet: put the essential purchase facts and controls first.
  // Existing disclosures remain accessible, existing dynamic nodes retain their IDs.
  var modalIn = $("#modalIn");
  var modalFacts = document.createElement("p");
  modalFacts.className = "modal-summary";
  modalFacts.textContent = p.digital
    ? "Digital gift card · Delivered by email · No shipping charge."
    : p.flightSizes
      ? "Choose 3 or 5 coffees · Each 0.14 lb (64 g), ground and sealed · Shipping calculated at checkout."
      : p.sample
        ? "0.14 lb (64 g) ground sample · Sealed bag · Shipping calculated at checkout."
        : p.gift
          ? "Shipping calculated at checkout."
          : "1 lb sealed bag · Choose your grind · Shipping calculated at checkout.";
  var modalGallery = modalIn.querySelector(".modal-gallery");
  (modalGallery || modalIn.querySelector(".modal-top")).after(modalFacts);
  var modalDetails = document.createElement("details");
  modalDetails.className = "modal-full-details";
  var modalSummary = document.createElement("summary");
  modalSummary.textContent = "Product details & what you get";
  modalDetails.appendChild(modalSummary);
  Array.prototype.forEach.call(Array.from(modalIn.children), function(el){
    if(el.matches(".bag-note, .modal-desc, .card-notes")) modalDetails.appendChild(el);
  });
  modalIn.appendChild(modalDetails);
  var giftMotion = modalIn.querySelector(".gift-motion-toggle");
  if(giftMotion) giftMotion.addEventListener("click",function(){
    var paused = giftMotion.closest(".gift-card-hero").classList.toggle("gift-motion-paused");
    giftMotion.setAttribute("aria-pressed",String(paused));
    giftMotion.setAttribute("aria-label",paused?"Play gift animation":"Pause gift animation");
    giftMotion.title=paused?"Play animation":"Pause animation";
    giftMotion.querySelector("span").textContent=paused?"▶":"Ⅱ";
  });
  $("#modal").classList.add("open"); $("#overlay").classList.add("open"); document.body.style.overflow="hidden";
  $("#closeModal").addEventListener("click",closeAll);
  function updateWhatYouGet(gname){
    var inside = gname==="Whole Bean" ? "whole, unground coffee beans" : "coffee, ground ("+gname.replace("Ground – ","").toLowerCase()+")";
    $("#whatYouGet").innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="12" rx="7" ry="9.5" stroke="#B98A2F" stroke-width="1.6"/><path d="M12 3.5c-2.8 3-2.8 6 0 8.5s2.8 5.5 0 8.5" stroke="#B98A2F" stroke-width="1.6" stroke-linecap="round"/></svg>'
      +'<span><b>What you get — exactly:</b> one sealed, unopened bag of <b>'+p.name+'</b> coffee — <b>1 lb (454 g)</b>. Inside the bag: '+inside+'. Grind you selected: <b>'+gname+'</b>. One bag, one coffee, full weight — that is the whole order for this item.</span>';
  }
  function updateGiftWhat(){
    if(p.digital){
      var a = state.amtById[id] || p.amounts[0];
      $("#whatYouGet").innerHTML = beanSVG(19,"#B98A2F")
        +'<span><b>What you get — exactly:</b> one <b>CoffeeTurca digital gift card worth '+money(a)+'</b>, delivered by email after checkout. No shipping charge, no weight — it never enters the shipping calculation. Good for any coffee or gift on this website. The email carries the serial number (for support) and the secret code of the card — at checkout, choose "Pay with Gift Card" and type the secret code.</span>';
      var wp = $("#modalWebPrice"); if(wp) wp.textContent = money(a);
    } else {
      var spec = flightSpecOf(p);
      var flightPrice = $("#modalWebPrice"); if(flightPrice) flightPrice.textContent = money(spec.price);
      $("#whatYouGet").innerHTML = beanSVG(19,"#B98A2F")
        +'<span><b>What you get — exactly:</b> <b>'+spec.count+' sealed sample bags</b> of the coffees YOU pick above — each one <b>0.14 lb (64 g), ground</b>, sealed in the shop and never opened by us. Shipping weight: <b>'+spec.shipLb+' lb</b>. Samples ship in a simple protective mailer — the photos show the sealed bags themselves.</span>';
    }
  }
  if(p.gift) updateGiftWhat(); else updateWhatYouGet(g);
  Array.prototype.forEach.call(document.querySelectorAll("[data-grind]"),function(b){
    b.addEventListener("click",function(){
      var newGrind = b.getAttribute("data-grind");
      var cur = productLine(id);
      state.grindById[id]=newGrind;
      if(cur && cur.grind !== newGrind) setLineGrind(lineKey(cur.id, cur.grind), newGrind);
      Array.prototype.forEach.call(document.querySelectorAll("[data-grind]"),function(x){x.classList.toggle("on",x===b)});
      updateWhatYouGet(newGrind);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-amount]"),function(b){
    b.addEventListener("click",function(){
      var newAmt = +b.getAttribute("data-amount");
      var cur = productLine(id);
      state.amtById[id] = newAmt;
      if(cur && cur.amount !== newAmt) setLineAmount(lineKey(cur.id, cur.grind), newAmt);
      Array.prototype.forEach.call(document.querySelectorAll("[data-amount]"),function(x){x.classList.toggle("on",x===b)});
      updateGiftWhat();
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-fsize]"),function(b){
    b.addEventListener("click",function(){
      var sz = +b.getAttribute("data-fsize");
      (state.flightSizeById = state.flightSizeById || {})[id] = sz;
      Array.prototype.forEach.call(document.querySelectorAll("[data-fsize]"),function(x){x.classList.toggle("on",x===b)});
      Array.prototype.forEach.call(document.querySelectorAll("[data-pickrow]"),function(r){ r.style.display = (+r.getAttribute("data-pickrow")<=sz)?"":"none"; });
      updateGiftWhat(); paintModalQty();
    });
  });
  var modalQty = 1;
  function paintModalQty(){
    var qv=$("#modalQtyVal"); if(qv) qv.textContent=modalQty;
    var unit = p.amounts ? (state.amtById[id]||p.amounts[0]) : (p.flightSizes ? flightSpecOf(p).price : p.price);
    var hint=$("#modalQtyHint"); if(hint) hint.textContent = "= "+money(unit*modalQty)+(p.digital?" · by email":p.flightSizes?" · tasting set":p.gift?" · gift":" · "+(modalQty*1.4).toFixed(1)+" lb packed");
    var add=$("#modalAdd"); if(add) add.textContent = (productQty(id)?"Add "+modalQty+" more to Cart":"Add "+modalQty+" to Cart")+" — "+money(unit*modalQty);
  }
  paintModalQty();
  var mqD=$("#modalQtyDec"), mqI=$("#modalQtyInc");
  if(mqD) mqD.addEventListener("click",function(){ modalQty=Math.max(1,modalQty-1); paintModalQty(); });
  if(mqI) mqI.addEventListener("click",function(){ modalQty=Math.min(20,modalQty+1); paintModalQty(); });
  /* amount change should repaint the qty total too */
  Array.prototype.forEach.call(document.querySelectorAll("[data-amount]"),function(b){ b.addEventListener("click",function(){ setTimeout(paintModalQty,0); }); });
  $("#modalAdd").addEventListener("click",function(){ addToCart(id, modalQty, function(){ openModal(id); }); });
  var msa=$("#modalSampleAdd"); if(msa) msa.addEventListener("click",function(){ addSampleOf(p.name); });
  var mrm=$("#modalRemove"); if(mrm) mrm.addEventListener("click",function(){ removeFromCart(id, function(){ openModal(id); }); });
  var mvc=$("#modalViewCart"); if(mvc) mvc.addEventListener("click",function(){ closeAll(); openDrawer(); });
}
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeAll(); });

/* collapsible search & filter toolbar */
var toolbarEl=$("#toolbar");
function setToolbar(open){ toolbarEl.classList.toggle("closed",!open); $("#toolbarToggle").setAttribute("aria-expanded",open?"true":"false"); }
$("#toolbarToggle").addEventListener("click",function(){ setToolbar(toolbarEl.classList.contains("closed")); });
if(window.innerWidth<820) setToolbar(false);

/* search & sort */
$("#searchInput").addEventListener("input",function(e){ state.q = e.target.value; renderGrid(); });
$("#sortSel").addEventListener("change",function(e){ state.sort = e.target.value; renderGrid(); });

/* grind guide */
var grindIdx = 0;
function renderGrindTabs(){
  $("#grindTabs").innerHTML = GRINDS.map(function(g,i){
    return '<button type="button" role="tab" class="gtab'+(i===grindIdx?" on":"")+'" data-gtab="'+i+'"><b>'+g.name+'</b><span>'+g.short+'</span></button>';
  }).join("");
  Array.prototype.forEach.call(document.querySelectorAll("[data-gtab]"),function(b){b.addEventListener("click",function(){grindIdx=+b.getAttribute("data-gtab");renderGrindTabs();renderGrindPanel();})});
  renderGrindPanel();
}
function renderGrindPanel(){
  var g = GRINDS[grindIdx];
  $("#grindPanel").innerHTML = '<span class="big-bean">'+beanSVG(44,"#EAD9AE")+'</span>'
    +'<span><h3>'+g.name+'</h3><p>'+g.text+'</p></span>'
    +'<span class="grind-meta"><span>BEST FOR</span><b>'+g.best+'</b><span style="display:block;margin-top:10px">GUIDE</span><b>'+g.ratio+'</b></span>';
}

var toastTimer=null;
function hideToast(){ var t=$("#toast"); if(t) t.classList.remove("show"); if(toastTimer){ clearTimeout(toastTimer); toastTimer=null; } }
function toast(msg, showCart){ var t=$("#toast"); if(!t) return; t.innerHTML=""; t.appendChild(document.createTextNode(msg)); if(showCart){ var s=document.createElement("span"); s.className="t-action"; s.textContent="View Cart →"; t.appendChild(s); } var x=document.createElement("button"); x.type="button"; x.className="t-close"; x.setAttribute("aria-label","Dismiss notification"); x.textContent="✕"; x.addEventListener("click",function(ev){ ev.stopPropagation(); hideToast(); }); t.appendChild(x); t.onclick=function(){ hideToast(); if(showCart) openDrawer(); }; t.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(hideToast,4000); }

renderPills(); renderGrid(); renderGrindTabs(); syncListUI();
/* ONE CART: pull the server cart — the badge, cards and drawer show the
   same lines the checkout will see. pageshow covers the trip back from
   the checkout (bfcache), which is exactly where the carts used to drift. */
loadServerCart();
window.addEventListener("pageshow",function(){ loadServerCart(); });

/* deep link: ?kahve=<slug> opens that coffee's detail modal on load.
   No param or an unknown slug leaves the page exactly as usual. */
(function(){
  var slug = null;
  try{ slug = new URLSearchParams(window.location.search).get("kahve"); }catch(e){}
  if(!slug) return;
  var p = PRODUCTS.filter(function(x){return x.slug===slug})[0];
  if(p) openModal(p.id);
})();
