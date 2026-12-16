/* Luke's travel passport data.
   Basic info only. Confirmation numbers, seats and prices live in the Travel Tracker spreadsheet.
   ll is [longitude, latitude].
   food[].id must stay the same once people have voted on it (votes are saved under the id). */
window.PASSPORT = {
updated: "Dec 12, 2026",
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
  AMS:{c:"Amsterdam",ll:[4.7683,52.3105],cc:"NL"}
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
   share:{path:"/naples",title:"Naples family trip",blurb:"Dec 19–23 at the house in Naples Park. Tap 👍 on the places you'd like to go."},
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
     {date:"2026-12-20",day:"Sun Dec 20",time:"5:30 PM",s:"17:30",e:"19:30",title:"Dinner at The Bay House",note:"799 Walkerbilt Rd, on the Cocohatchee River. Patio table for 7, booked on Resy. Sunset about 5:40 PM.",ll:[-81.8035,26.2838]},
     {date:"2026-12-21",day:"Mon Dec 21",time:"7:00 AM – 2:00 PM",s:"07:00",e:"14:00",title:"Fishing with A&B Charters",note:"Departs 7 AM from Port of Naples Marina, 550 Port O Call Way. Bring your own food, drinks and sunscreen.",ll:[-81.7868,26.1372]},
     {date:"2026-12-21",day:"Mon Dec 21",time:"4:30 PM",s:"16:30",e:"17:00",title:"Oysters at The Syren Oyster & Cocktail Bar",note:"909 10th St S, Old Naples. Before dinner at The Bay House.",ll:[-81.792,26.1374]},
     {date:"2026-12-21",day:"Mon Dec 21",time:"5:15 PM",s:"17:15",e:"19:15",title:"Dinner at The Bay House",note:"799 Walkerbilt Rd, on the Cocohatchee River. Deck table for 7, booked on Resy. Sunset about 5:40 PM.",ll:[-81.8035,26.2838]},
     {date:"2026-12-21",day:"Mon Dec 21",time:"6:00 PM",s:"18:00",e:"19:30",title:"Dinner at Tap 42",note:"9118 Strada Pl, Mercato. Dining room table for 7. Monday Burger Bash: $5 off signature burgers.",ll:[-81.7976,26.2526]},
     {date:"2026-12-22",day:"Tue Dec 22",time:"8:30 AM tee time",s:"08:30",e:"13:00",title:"Golf at Saltleaf Golf Preserve",note:"23001 Coconut Point Resort Dr, Bonita Springs. Tee time booked for 2 players.",ll:[-81.8125,26.3915]},
     {date:"2026-12-22",day:"Tue Dec 22",time:"11:00 AM",s:"11:00",e:"11:30",title:"Golf carts due back",note:"Moke America Naples"},
     {date:"2026-12-23",day:"Wed Dec 23",time:"10:00 AM",s:"10:00",e:"10:30",title:"Check out of the house"},
     {date:"2026-12-23",day:"Wed Dec 23",time:"Departs 2:25 PM",s:"14:25",e:"15:00",title:"Flight home: Delta 2400, RSW → MSP",note:"Luke & Margaret. Departs Fort Myers (RSW) 2:25 PM, lands Minneapolis 5:05 PM."}],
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
   legs:[["Thu Jan 7","MSP → AMS","3:30 PM – 6:50 AM (+1)","Delta 160"],["Fri Jan 15","AMS → MSP","12:50 PM – 3:06 PM","Delta 163"]],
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
