/* Luke's travel passport data.
   Basic info only. Confirmation numbers, seats and prices live in the Travel Tracker spreadsheet.
   ll is [longitude, latitude].
   food[].id must stay the same once people have voted on it (votes are saved under the id). */
window.PASSPORT = {
updated: "Dec 19, 2026",
AP: {
  MSP:{c:"Minneapolis",ll:[-93.2223,44.8848],cc:"US"},
  AUS:{c:"Austin",ll:[-97.6664,30.1975],cc:"US"},
  PHX:{c:"Phoenix",ll:[-112.0116,33.4342],cc:"US"},
  RSW:{c:"Fort Myers",ll:[-81.7552,26.5362],cc:"US"},
  LIR:{c:"Liberia, Costa Rica",ll:[-85.5444,10.5933],cc:"CR"},
  LAS:{c:"Las Vegas",ll:[-115.1537,36.0840],cc:"US"},
  TPA:{c:"Tampa",ll:[-82.5332,27.9755],cc:"US"},
  JFK:{c:"New York",ll:[-73.7781,40.6413],cc:"US"},
  LGA:{c:"New York",ll:[-73.8740,40.7769],cc:"US"},
  EWR:{c:"Newark",ll:[-74.1745,40.6895],cc:"US"},
  ORF:{c:"Norfolk",ll:[-76.2012,36.8946],cc:"US"},
  RNO:{c:"Reno",ll:[-119.7681,39.4991],cc:"US"},
  KEF:{c:"Reykjavík, Iceland",ll:[-22.6056,63.9850],cc:"IS"},
  ATL:{c:"Atlanta",ll:[-84.4277,33.6407],cc:"US"},
  GSP:{c:"Greenville",ll:[-82.2189,34.8957],cc:"US"},
  AMS:{c:"Amsterdam",ll:[4.7683,52.3105],cc:"NL"},
  LIS:{c:"Lisbon",ll:[-9.1342,38.7742],cc:"PT"},
  FNC:{c:"Funchal, Madeira",ll:[-16.7745,32.6979],cc:"PT"}
},
TRIPS: [
  {id:"austin",name:"Austin & San Antonio",to:"AUS",c:"#ff6a4d",start:"2026-11-30",end:"2026-12-03",city:"San Antonio TX",
   legs:[["Mon Nov 30","MSP → AUS","6:25 PM – 9:17 PM","Delta 2749"],["Thu Dec 3","AUS → MSP","6:32 PM – 9:15 PM","Delta 1042"]],
   stay:"Fairfield Inn, San Antonio",car:"Rental car",drive:{to:"San Antonio",ll:[-98.4936,29.4241]},
   plan:[
     {day:"Tue Dec 1",title:"Golf at The Quarry Golf Club",note:"444 E Basse Rd, San Antonio",ll:[-98.4768,29.4978]},
     {day:"Wed Dec 2",title:"TRE – The Running Event",note:"Henry B. González Convention Center, 900 E Market St, San Antonio",ll:[-98.4836,29.4196]}],
   food:[
     {id:"smashd",name:"Smash'd",kind:"Smash burgers · 520 E Grayson St",rating:7.5,note:"Tue Dec 1. Great outdoor restaurant, burger was solid, but not as good as the other smashburger I had in San Antonio.",ll:[-98.4772,29.4429]},
     {id:"pinkertons",name:"Pinkerton's Barbecue",kind:"Texas BBQ · 107 W Houston St",rating:9.9,note:"Wed Dec 2.",ll:[-98.4941,29.4272]}]},
  {id:"phoenix",name:"Phoenix",to:"PHX",c:"#ff8fc0",start:"2026-12-09",end:"2026-12-11",city:"Phoenix AZ",
   legs:[["Wed Dec 9","MSP → PHX","9:01 AM – 11:36 AM","Delta 2208"],["Fri Dec 11","PHX → MSP","6:59 PM – 11:01 PM","Delta 2274"]],
   stay:"Residence Inn Flagstaff Downtown",car:"Rental car",drive:{to:"Flagstaff",ll:[-111.6513,35.1983]},
   stayPin:{name:"Residence Inn",sub:"Downtown Flagstaff",ll:[-111.6522,35.1990]},
   plan:[
     {day:"Wed Dec 9",title:"Golf at Troon North Golf Club",note:"10320 E Dynamite Blvd, Scottsdale",ll:[-111.8626,33.7562]},
     {day:"Thu Dec 10",title:"Interview at Kahtoola",note:"431 S River Run Rd, Flagstaff",ll:[-111.6930,35.1885]},
     {day:"Fri Dec 11",title:"Interview at Kahtoola",note:"431 S River Run Rd, Flagstaff",ll:[-111.6930,35.1885]}],
   food:[
     {id:"diablo-burger",name:"Diablo Burger",kind:"Burgers · 120 N Leroux St, Flagstaff",rating:6.5,note:"Wed Dec 9, dinner.",ll:[-111.6500,35.1993]},
     {id:"beaver-street",name:"Beaver Street Brewery",kind:"Brewpub · 11 S Beaver St, Flagstaff",rating:7,note:"Thu Dec 10, lunch.",ll:[-111.6480,35.1966]},
     {id:"fat-olives",name:"Fat Olives",kind:"Neapolitan pizza · 2308 E Route 66, Flagstaff",rating:7,note:"Thu Dec 10, dinner.",ll:[-111.6170,35.2070]},
     {id:"martannes",name:"MartAnne's",kind:"Breakfast · 112 E Route 66, Flagstaff",rating:7,note:"Fri Dec 11, breakfast.",ll:[-111.6491,35.1977]},
     {id:"bad-jimmys",name:"Bad Jimmy's",kind:"Smash burgers · 6101 N 7th St, Phoenix",rating:9,note:"Fri Dec 11, lunch.",ll:[-112.0647,33.5258]}]},
  {id:"naples",name:"Naples, family trip",to:"RSW",c:"#4cc9f0",start:"2026-12-19",end:"2026-12-23",with:"with Margaret",city:"Naples FL",
   share:{path:"/naples",title:"Naples family trip",blurb:"Dec 19–23 at the house in Naples Park. Here's what's booked, plus last-minute ideas for the open times. Tell Luke what sounds good.",group:7},
   legs:[["Sat Dec 19","MSP → RSW","8:55 AM – 1:22 PM","Delta 2400"],["Wed Dec 23","RSW → MSP","2:25 PM – 5:05 PM","Delta 2400"]],
   stay:"Family house in Naples",car:"Rental car",drive:{to:"Naples",ll:[-81.7948,26.142]},
   stayPin:{name:"The house",sub:"Naples Park",ll:[-81.8095,26.2655]},
   /* plan: confirmed things only. date = day it shows on; s/e = start/end ("HH:MM", 24h) for the week grid; time = how the time reads. */
   plan:[
     {date:"2026-12-19",day:"Sat Dec 19",time:"11:00 AM",s:"11:00",e:"11:30",title:"Golf carts start",note:"2 six-seat golf carts from Moke America Naples, through Tue Dec 22 11 AM"},
     {date:"2026-12-19",day:"Sat Dec 19",time:"Lands 1:22 PM",s:"13:22",e:"14:00",title:"Flight in: Delta 2400, MSP → RSW",note:"Luke & Margaret. Departs Minneapolis 8:55 AM, lands Fort Myers (RSW) 1:22 PM."},
     {date:"2026-12-19",day:"Sat Dec 19",time:"4:00 PM",s:"16:00",e:"16:30",title:"Check in at the house",note:"Naples Park"},
     {date:"2026-12-19",day:"Sat Dec 19",time:"5:30 PM",s:"17:30",e:"19:30",title:"Dinner at Legends Sports Bar & Lounge",note:"8955 Tamiami Trail N, at The Pavilion (US 41 & Vanderbilt Beach Rd)",ll:[-81.8013,26.2538]},
     {date:"2026-12-20",day:"Sun Dec 20",time:"11:00 & 11:08 AM tee times",s:"11:00",e:"15:30",title:"Golf at Bonita Fairways",note:"26740 Sammoset Way, Bonita Springs. Two tee times: 11:00 and 11:08 AM.",ll:[-81.769,26.349]},
     {date:"2026-12-21",day:"Mon Dec 21",time:"7:00 AM – 2:00 PM",s:"07:00",e:"14:00",title:"Fishing with A&B Charters",note:"Departs 7 AM from Port of Naples Marina, 550 Port O Call Way. Bring your own food, drinks and sunscreen.",ll:[-81.7868,26.1372]},
     {date:"2026-12-21",day:"Mon Dec 21",time:"4:30 PM",s:"16:30",e:"17:00",title:"Oysters at The Syren Oyster & Cocktail Bar",note:"909 10th St S, Old Naples.",ll:[-81.792,26.1374]},
     {date:"2026-12-21",day:"Mon Dec 21",time:"6:00 PM",s:"18:00",e:"19:30",title:"Dinner at Tap 42",note:"9118 Strada Pl, Mercato. Dining room table for 7. Monday Burger Bash: $5 off signature burgers.",ll:[-81.7976,26.2526]},
     {date:"2026-12-22",day:"Tue Dec 22",time:"8:30 AM tee time",s:"08:30",e:"13:00",title:"Golf at Saltleaf Golf Preserve",note:"23001 Coconut Point Resort Dr, Bonita Springs. Tee time booked for 2 players.",ll:[-81.8125,26.3915]},
     {date:"2026-12-22",day:"Tue Dec 22",time:"11:00 AM",s:"11:00",e:"11:30",title:"Golf carts due back",note:"Moke America Naples"},
     {date:"2026-12-23",day:"Wed Dec 23",time:"10:00 AM",s:"10:00",e:"10:30",title:"Check out of the house"},
     {date:"2026-12-23",day:"Wed Dec 23",time:"Departs 2:25 PM",s:"14:25",e:"15:00",title:"Flight home: Delta 2400, RSW → MSP",note:"Luke & Margaret. Departs Fort Myers (RSW) 2:25 PM, lands Minneapolis 5:05 PM."}],
   /* group page: open times and last-minute ideas for each. slot = which open time it fits.
      resy = Resy venue slug (page links it prefilled with the slot's date and the group size). url = any other booking/ticket link.
      how = "walk" (walk in / waitlist), "resy", "book" (tickets or online booking), "go" (just show up). */
   slots:[
     {id:"sun-dinner",date:"2026-12-20",label:"Sunday dinner",when:"Sun Dec 20 · after golf",note:"Bay House is cancelled, so Sunday night is open."},
     {id:"tue-afternoon",date:"2026-12-22",label:"Tuesday afternoon",when:"Tue Dec 22 · after Saltleaf golf",note:"Golf carts go back at 11 AM, so plan on the car."},
     {id:"tue-dinner",date:"2026-12-22",label:"Tuesday dinner",when:"Tue Dec 22 · last night",note:"Last dinner of the trip."},
     {id:"evening",date:"2026-12-22",label:"Any evening",when:"Sat–Tue nights",note:"After dinner or instead of it."},
     {id:"wed-breakfast",date:"2026-12-23",label:"Wednesday breakfast",when:"Wed Dec 23 · before 10 AM checkout",note:"Quick and close to the house."}],
   options:[
     {id:"bicyclette",slot:"sun-dinner",name:"Bicyclette Cookshop",kind:"Bistro, shareable plates · The Pavilion, 5 min from the house",resy:"bicyclette-cookshop",ll:[-81.8008,26.2534]},
     {id:"trattoria-angela",slot:"sun-dinner",name:"Trattoria Angela",kind:"Italian · 835 Vanderbilt Beach Rd, The Pavilion",resy:"trattoria-angela",ll:[-81.8006,26.2531]},
     {id:"j-alexanders",slot:"sun-dinner",name:"J. Alexander's",kind:"American, big booths · 8860 Tamiami Trail N",resy:"j-alexanders-naples",note:"Easy for 7 and something for everyone.",ll:[-81.8013,26.247]},
     {id:"hampton-social",slot:"sun-dinner",name:"The Hampton Social",kind:"American · Mercato",how:"walk",note:"Waitlist on a busy night; call ahead.",ll:[-81.7997,26.2529]},
     {id:"lowbrow",slot:"sun-dinner",name:"LowBrow Pizza & Beer",kind:"Pizza · casual",how:"walk",note:"Low-key after a round of golf.",ll:[-81.7684,26.1279]},
     {id:"vanderbilt-beach",slot:"tue-afternoon",name:"Vanderbilt Beach",kind:"Beach · end of Vanderbilt Beach Rd",how:"go",note:"Closest beach to the house. Paid county parking garage.",ll:[-81.8243,26.2522]},
     {id:"delnor-wiggins",slot:"tue-afternoon",name:"Delnor-Wiggins Pass State Park",kind:"State park beach · 11135 Gulf Shore Dr N",how:"go",note:"Quieter beach, small per-car entry fee.",ll:[-81.8297,26.2828]},
     {id:"old-naples",slot:"tue-afternoon",name:"Naples Pier & Third Street South",kind:"Pier, shops and holiday lights · Old Naples",how:"go",note:"Walk the pier, then browse Third Street and Fifth Avenue.",ll:[-81.8075,26.1318]},
     {id:"barbatella",slot:"tue-dinner",name:"Barbatella",kind:"Italian · 1290 3rd St S, Old Naples",resy:"barbatella-naples",note:"Pairs well with sunset at the pier.",ll:[-81.801,26.1315]},
     {id:"bar-tulia",slot:"tue-dinner",name:"Tulia Cucina",kind:"Italian · Mercato",resy:"bar-tulia-mercato",ll:[-81.7979,26.2523]},
     {id:"old-vines",slot:"tue-dinner",name:"Old Vines",kind:"Modern American & wine · Mercato",resy:"old-vines-naples-mercato",ll:[-81.7972,26.2529]},
     {id:"tacos-home",slot:"tue-dinner",name:"Tacos back at the house",kind:"Takeout from Taqueria San Julian or La Oaxaqueña",how:"go",note:"Cheap, easy, and nobody has to dress up.",ll:[-81.7702,26.12]},
     {id:"night-lights",slot:"evening",name:"Night Lights in the Garden",kind:"Naples Botanical Garden · 6–10 PM nightly",how:"book",url:"https://www.naplesgarden.org/events/johnsonville-night-lights-in-the-garden/",note:"Holiday light show. About $42 adults, $20 kids 4–17. Buy timed tickets online.",ll:[-81.7765,26.105]},
     {id:"sunset-cruise",slot:"evening",name:"Sunset cruise on Naples Bay",kind:"Pure Florida · leaves from Naples Bay",how:"book",url:"https://purefl.starboardsuite.com/e/naples-sunset-cruise-74077",note:"About 90 minutes on the water. Book online.",ll:[-81.7865,26.1428]},
     {id:"beach-sunset",slot:"evening",name:"Sunset at Vanderbilt Beach",kind:"Free · sunset is about 5:40 PM",how:"go",ll:[-81.8243,26.2522]},
     {id:"sour-dough",slot:"wed-breakfast",name:"Sour & Dough Artisan Bakery",kind:"Bakery & café · The Pavilion",how:"go",note:"Pastries, sandwiches and coffee.",ll:[-81.8003,26.2533]},
     {id:"peace-love-donuts",slot:"wed-breakfast",name:"Peace Love & Little Donuts",kind:"Mini donuts & coffee · 2622 Tamiami Trail N",how:"go",ll:[-81.7965,26.1725]}],
   food:[
     {id:"syren",name:"The Syren Oyster & Cocktail Bar",kind:"Seafood · $30–90",note:"Fancy",ll:[-81.792,26.1374]},
     {id:"tap42",name:"Tap 42 Craft Kitchen & Bar",kind:"Restaurant · $20–30",ll:[-81.7976,26.2526]},
     {id:"hampton-social",name:"The Hampton Social",kind:"American · $30–80",ll:[-81.7997,26.2529]},
     {id:"oasis",name:"The Oasis",kind:"Restaurant · $10–30",ll:[-81.7987,26.2106]},
     {id:"lowbrow",name:"LowBrow Pizza & Beer",kind:"Pizza · $20–30",ll:[-81.7684,26.1279]},
     {id:"la-oaxaquena",name:"La Oaxaqueña Taqueria and Grocery",kind:"Taqueria & grocery",ll:[-81.7721,26.1389]},
     {id:"san-julian",name:"Taqueria San Julian",kind:"Mexican · $10–20",ll:[-81.7702,26.12]},
     {id:"lake-park-diner",name:"Lake Park Diner",kind:"New American · $20–30",ll:[-81.7962,26.1565]},
     {id:"seventh-south",name:"Seventh South Waterfront",kind:"Restaurant · $50–100",ll:[-81.771,26.1251]},
     {id:"sour-dough",name:"Sour & Dough Artisan Bakery",kind:"Bakery & café · 893 Vanderbilt Beach Rd, The Pavilion",note:"Sourdough, French pastries, sandwiches and coffee",ll:[-81.8003,26.2533]},
     {id:"peace-love-donuts",name:"Peace Love & Little Donuts",kind:"Mini donuts & coffee · 2622 Tamiami Trail N",ll:[-81.7965,26.1725]}]},
  {id:"amsterdam-madeira",name:"Amsterdam & Madeira",to:"AMS",c:"#ffd166",start:"2027-01-07",end:"2027-01-15",with:"with Margaret",city:"Amsterdam Netherlands",
   legs:[["Thu Jan 7","MSP → AMS","3:30 PM – 6:50 AM (+1)","Delta 160"],["Fri Jan 8","AMS → LIS","8:30 AM – 10:30 AM","KLM 1579"],["Sun Jan 10","LIS → FNC","7:00 AM – 8:50 AM","easyJet 7621"],["Thu Jan 14","FNC → AMS","10:20 AM – 3:30 PM","Transavia 6636"],["Fri Jan 15","AMS → MSP","12:50 PM – 3:06 PM","Delta 163"]],
   segs:[["MSP","AMS"],["AMS","LIS"],["LIS","FNC"],["FNC","AMS"],["AMS","MSP"]],
   stay:"Lodging to be booked",plan:[],food:[]},
  {id:"costa-rica",name:"Costa Rica",to:"LIR",c:"#7ee081",start:"2027-01-08",end:"2027-01-14",with:"with Margaret",city:"Guanacaste Costa Rica",
   legs:[["Fri Jan 8","MSP → LIR","7:00 AM – 12:35 PM","Delta 1926"],["Thu Jan 14","LIR → MSP","1:50 PM – 7:24 PM","Delta 1812"]],
   stay:"Lodging to be booked",plan:[],food:[]},
  {id:"las-vegas",name:"Las Vegas",to:"LAS",c:"#b9a2ff",start:"2027-02-16",end:"2027-02-20",city:"Las Vegas NV",
   legs:[["Tue Feb 16","MSP → LAS","6:00 AM – 7:36 AM","Delta 2261"],["Sat Feb 20","LAS → MSP","6:30 AM – 11:32 AM","Delta 1282"]],
   stay:"Hotel to be booked",plan:[],food:[]}
],
/* 2026 trips already taken. f: [date, from, to]. */
PAST: [
  {id:"tampa",name:"Tampa",to:"TPA",start:"2026-01-01",end:"2026-01-05",f:[["2026-01-01","MSP","TPA"],["2026-01-05","TPA","MSP"]]},
  {id:"vegas-nyc",name:"Las Vegas & New York",to:"JFK",start:"2026-01-12",end:"2026-01-16",f:[["2026-01-12","MSP","LAS"],["2026-01-13","LAS","JFK"],["2026-01-16","LGA","MSP"]],stay:"Luxor, Las Vegas · Fairfield, Financial District"},
  {id:"costa-rica-jan",name:"Costa Rica",to:"LIR",start:"2026-01-30",end:"2026-02-06",f:[["2026-01-30","MSP","LIR"],["2026-02-06","LIR","MSP"]]},
  {id:"austin-mar",name:"Austin",to:"AUS",start:"2026-03-20",end:"2026-03-23",f:[["2026-03-20","MSP","AUS"],["2026-03-23","AUS","MSP"]],car:"Rental car"},
  {id:"norfolk",name:"Norfolk",to:"ORF",start:"2026-04-16",end:"2026-04-18",f:[["2026-04-16","MSP","ORF"],["2026-04-18","ORF","MSP"]],stay:"SpringHill Suites Norfolk",car:"Rental car"},
  {id:"jersey-shore",name:"Wall, New Jersey",to:"EWR",start:"2026-04-23",end:"2026-04-26",f:[["2026-04-23","MSP","EWR"],["2026-04-26","EWR","MSP"]],stay:"Courtyard Wall",car:"Rental car"},
  {id:"austin-may",name:"Austin",to:"AUS",start:"2026-05-21",end:"2026-05-22",f:[["2026-05-21","MSP","AUS"],["2026-05-22","AUS","MSP"]],stay:"Fairfield Austin Downtown"},
  {id:"newark-may",name:"Newark",to:"EWR",start:"2026-05-26",end:"2026-05-28",f:[["2026-05-26","MSP","EWR"],["2026-05-28","EWR","MSP"]],stay:"Renaissance Newark Airport"},
  {id:"reno",name:"Reno",to:"RNO",start:"2026-06-06",end:"2026-06-08",f:[["2026-06-06","MSP","RNO"],["2026-06-08","RNO","MSP"]],car:"Rental car"},
  {id:"iceland",name:"Iceland",to:"KEF",start:"2026-08-27",end:"2026-09-04",f:[["2026-08-27","MSP","KEF"],["2026-09-04","KEF","MSP"]],stay:"Reykjavík EDITION and stops around the island",car:"Rental car"},
  {id:"greenville",name:"Greenville, SC",to:"GSP",start:"2026-11-16",end:"2026-11-19",f:[["2026-11-16","MSP","ATL"],["2026-11-16","ATL","GSP"],["2026-11-19","GSP","MSP"]],stay:"Courtyard Greenville",car:"Rental car"}
]
};
