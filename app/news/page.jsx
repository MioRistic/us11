

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SanDiegoLogo from '../../public/logos/San_Diego_FC_logo.svg.png';
import Us11 from '../../public/11.png';
import { SlUserFollowing } from 'react-icons/sl';
 

const Blog = () => {
  const blogPosts = [


{
  "id": 1067,
  "title": "Vancouver Whitecaps Are MLS Cup Champions for the First Time in Club History",
  "author": "Mio Ristić",
  "date": "December 19, 2026",
  "category": "MLS",
  "excerpt": "Mathías Laborda scored the decisive goal as Vancouver Whitecaps defeated the New England Revolution 1-0 at BC Place, winning the first MLS Cup title in club history.",
  "imageUrl": "https://static01.nyt.com/athletic/uploads/wp/2026/12/18225326/GettyImages-2310614274-1024x683.jpg?width=1440&quality=70&auto=webp",
  "slug": "vancouver-whitecaps-mls-cup-champions-2026"
},
{
  "id": 1066,
  "title": "New York City FC Hire Lee Johnson After Robbie Keane Talks Stall.",
  "author": "Mio Ristić",
  "date": "2026-12-18",
  "category": "MLS",
  "excerpt": "New York City FC appoint Lee Johnson as head coach after negotiations with Robbie Keane fail to produce an agreement. The former Lommel SK manager now faces the challenge of leading NYCFC into the 2027 MLS Sprint Season.",
  "imageUrl": "https://static01.nyt.com/athletic/uploads/wp/2026/12/18121320/GettyImages-2276147516-1024x683.jpg?width=1440&quality=70&auto=webp",
  "slug": "nycfc-hire-lee-johnson"
},
{
  "id": 1065,
  "title": "Roberto Martínez Is the USMNT’s New Coach. It’s a Practical Choice That Still Carries Real Risk.",
  "author": "Mio Ristić",
  "date": "2026-12-18",
  "category": "USMNT",
  "excerpt": "Roberto Martínez is set to take charge of the USMNT after leaving Portugal. His international experience brings promise, but questions remain about whether he can take the United States to the next level.",
  "imageUrl": "https://assets.goal.com/images/v3/imago-sport-1079100261/crop/MM5DGMBUGE5DCNZRGE5G433XMU5DAORRGU4A====/imago-image.jpeg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "roberto-martinez-usmnt-coach"
},
{
  "id": 1064,
  "title": "Lewandowski Stays in Chicago. Bayern Closed the Door, and the Fire Get to Keep Their Star.",
  "author": "Mio Ristić",
  "date": "2026-12-18",
  "category": "MLS",
  "excerpt": "Bayern Munich have ruled out a January move for Robert Lewandowski, leaving Chicago Fire with their star striker ahead of the 2027 MLS season.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2306419870/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORRGA3Q====/GettyImages-2306419870.jpg?quality=60&auto=webp&format=pjpg&width=2160",
  "slug": "lewandowski-stays-chicago"
},
{
  "id": 1061,
  "title": "Cavan Sullivan Makes History as USMNT Close 2026 With Dominant Win Over Jamaica",
  "author": "Mio Ristić",
  "date": "2026-12-14",
  "category": "USMNT",
  "excerpt": "Cavan Sullivan scored twice as the United States defeated Jamaica 4-0 in Fort Lauderdale, extending their winning streak to seven matches and giving Steve Cherundolo a perfect start as interim head coach.",
  "imageUrl": "/images/usmnt-jamaica.webp",
  "slug": "usmnt-cavan-sullivan-jamaica-win-2026"
},
 {
  "id": 1059,
  "title": "Vancouver and New England Reach MLS Cup. One Club Is Trying to Finish the Job. The Other Is Still Waiting for Its First.",
  "author": "Mio Ristić",
  "date": "2026-12-14",
  "category": "MLS",
  "excerpt": "Vancouver Whitecaps are back in the MLS Cup final. New England Revolution are there for the sixth time. Only one of those stories ends with a trophy on Friday night at BC Place.",
  "imageUrl": "/images/getty-muller.webp",
  "slug": "vancouver-new-england-mls-cup"
},
{
    "id": 1060,
    "title": "Andrea Radrizzani Thinks Like an Investor. That Is the Useful Part of His Latest Comments.",
    "author": "Mio Ristić",
    "date": "2026-12-11",
    "category": "MLS",
    "excerpt": "The former Leeds owner appeared on the Business of Sport podcast. His view of football is still more commercial than sporting.",
    "imageUrl": "/images/radrizzani.jpg",
    "slug": "andrea-radrizzani-business-of-sport-podcast"
  },
    {
    "id": 1058,
    "title": "Müller Did Not Call for Relegation. He Just Described What Its Absence Feels Like",
    "author": "Mio Ristić",
    "date": "2026-12-10",
    "category": "MLS",
    "excerpt": "Thomas Müller’s comments about pressure in MLS were observational, not a call for promotion and relegation. The reaction treated them as something else.",
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE7xvnb4085TDLIpIkuNKwWIKmz5tzzy4_nF2xh9Aa4w&s=10",
    "slug": "thomas-muller-mls-relegation-comments"
  },
  {
    "id": 1057,
    "title": "Robbie Keane Is a Finalist for the NYCFC Job. The Fit Is Clearer Than It First Appears",
    "author": "Mio Ristić",
    "date": "2026-12-08",
    "category": "MLS",
    "excerpt": "Robbie Keane has reached the final stage of NYCFC’s coaching search. His MLS experience with LA Galaxy and recent titles in Israel and Hungary make him an intriguing candidate.",
    "imageUrl": "https://i.ibb.co/xqPfjv0s/4747263-4-org-Getty-Images-2195554596.jpg",
    "slug": "robbie-keane-nycfc-head-coach-finalist"
  },
  {
    "id": 1056,
    "title": "Matt Freese Is Training With Palermo. The Real Value Might Be Off the Field",
    "author": "Mio Ristić",
    "date": "2026-12-04",
    "category": "MLS",
    "excerpt": "NYCFC goalkeeper Matt Freese is spending part of his offseason training with Palermo. The temporary arrangement offers a different environment ahead of his return to New York in January.",
    "imageUrl": "https://assets.goal.com/images/v3/getty-2222812294/crop/MM5DKMBQHE5DEOBRHA5G433XMU5DAORSGU4A====/GettyImages-2222812294.jpg?auto=webp&format=pjpg&width=2048&quality=60",
    "slug": "matt-freese-palermo-training-nycfc"
  },
  {
    "id": 1055,
    "title": "The Road to MLS Cup Just Got Wider: LAFC’s Son Falls Silent, New England Finds Late Magic",
    "author": "Mio Ristić",
    "date": "2026-12-03",
    "category": "MLS",
    "excerpt": "St. Louis eliminated LAFC after keeping Son Heung-min quiet, while Carles Gil’s 89th-minute free kick sent New England past Philadelphia and into the MLS Cup Playoffs’ final eight.",
    "imageUrl": "https://assets.goal.com/images/v3/getty-2291591608/crop/MM5DIMBQGM5DEMRVGI5G433XMU5DKMJXHIZDKMY=/GettyImages-2291591608.jpg?quality=60&auto=webp&format=pjpg&width=1920",
    "slug": "mls-cup-playoffs-road-wider-son-gil-new-england"
  },

{
  "id": 1054,
  "title": "Vancouver Whitecaps’ Future Is Uncertain: Sacramento Leads Relocation Talks as Sale Drags On",
  "author": "Mio Ristić",
  "date": "2026-12-03",
  "excerpt": "The Vancouver Whitecaps remain for sale nearly two years later. With Sacramento emerging as the leading relocation option, the club faces a defining period amid ongoing ownership and stadium uncertainty.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2202904445/crop/MM5DGMJWHA5DCNZYGI5G433XMU5DIMBVHI3DSOA=/GettyImages-2202904445.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "vancouver-whitecaps-future-sacramento-relocation-talks"
},
{
  "id": 1053,
  "title": "2026 MLS US Best XI: The Best Players of the Season",
  "author": "Mio Ristić",
  "date": "2026-12-02",
  "excerpt": "US11 presents its independent 2026 MLS US Best XI, selecting 11 standout American players in a 4-3-3 formation, from goalkeeper Brian Schwake to attacking talents Josh Sargent, Julian Hall and Brian White.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2307195619/crop/MM5DINBVGY5DENJQG45G433XMU5DAORSGAYQ====/GettyImages-2307195619.jpg?quality=60&auto=webp&format=pjpg&width=2160",
  "slug": "2026-mls-us-best-xi-american-players"
},
{
  "id": 1052,
  "title": "MLS Playoffs 2026: Nashville SC and Inter Miami Eliminated as MLS Cup Race Opens Up",
  "author": "Mio Ristić",
  "date": "2026-11-30",
  "excerpt": "Nashville SC's historic 77-point season and Inter Miami's title defense have both ended in stunning playoff upsets. With the Eastern Conference wide open, the results have reignited debate over whether MLS rewards regular-season consistency enough.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2307196010/crop/MM5DINJXGY5DENJXGQ5G433XMU5DAORSGM4Q====/GettyImages-2307196010.jpg?quality=60&auto=webp&format=pjpg&width=1920",
  "slug": "mls-playoffs-2026-nashville-inter-miami-eliminated"
},
    {
  "id": 1051,
  "title": "MLS’s New Playoff Format Could Finally Deliver the Kind of Drama European Fans Take for Granted",
  "author": "Mio Ristić",
  "date": "2026-11-26",
  "excerpt": "MLS’s expected 2027-28 playoff format could bring two-legged ties, higher stakes and a new level of postseason drama. Here is why the changes could make the league more compelling.",
  "imageUrl": "https://images.mlssoccer.com/image/private/t_editorial_landscape_8_desktop_mobile/mls/ydvfoajxnvln9pmluznz.jpg",
  "slug": "mls-new-playoff-format-european-style-drama-2027"
},
    {
  "id": 1050,
  "title": "Americans in Europe: A Solid Weekend of Scattered Contributions, With Pulisic, Aaronson, Cardoso and Berhalter in the Spotlight",
  "author": "Mio Ristić",
  "date": "2026-11-23",
  "excerpt": "Christian Pulisic continued his scoring form, Brenden Aaronson made an impact off the bench, and Johnny Cardoso and Sebastian Berhalter delivered important contributions during a solid weekend for Americans in Europe.",
  "imageUrl": "https://assets.goal.com/images/v3/imago-sport-1086263234/crop/MM5DIMBTGY5DEMRXGA5G433XMU5DAORSGEYA====/imago-image.jpeg?quality=60&auto=webp&format=pjpg&width=1920",
  "slug": "americans-in-europe-pulisic-aaronson-cardoso-berhalter-november-2026"
},
{
  "id": 1049,
  "title": "Is Seattle the Biggest Disappointment of the 2026 MLS Season?",
  "author": "Mio Ristić",
  "date": "2026-11-21",
  "excerpt": "Seattle Sounders finished eighth in the Western Conference and exited the 2026 MLS Cup Playoffs in the Wild Card. Was their season the biggest disappointment in MLS?",
  "imageUrl": "https://assets.goal.com/images/v3/bltbe57792fa91330a8/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-08-29T225717.954.png?quality=60&auto=webp&format=pjpg&width=1920",
  "slug": "seattle-sounders-biggest-disappointment-2026"
},
{
  "id": 1048,
  "title": "Pulisic and Hall Lead a Dominant USMNT as Pochettino’s Exit Begins",
  "author": "Mio Ristić",
  "date": "November 15, 2026",
  "excerpt": "Christian Pulisic scored twice and Julian Hall continued his impressive rise as the USMNT defeated Haiti 6-0 in the first leg of their Concacaf Nations League quarterfinal, in Mauricio Pochettino’s penultimate match in charge.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2305143539/crop/MM5DIOBSGY5DGMRRG45G433XMU5DAORQ/GettyImages-2305143539.jpg?quality=60&auto=webp&format=pjpg&width=1920",
  "slug": "pulisic-hall-usmnt-haiti-6-0-pochettino-2026"
},
{
  "id": 316,
  "title": "Pochettino Cried When He Left the USMNT. Most People Didn’t.",
  "author": "Mio Ristić",
  "date": "November 14, 2026",
  "excerpt": "Mauricio Pochettino became emotional as he explained his decision to leave the USMNT for Manchester United. His departure brings an unexpected end to a project originally planned through the 2030 World Cup.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2304964763/crop/MM5DGOJTGY5DEMRRGQ5G433XMU5DGOBYHI4DK===/GettyImages-2304964763.jpg",
  "slug": "pochettino-cried-usmnt-manchester-united-departure-2026"
},
{
  "id": 315,
  "title": "The Guardiola-to-USMNT Idea Is Real on One Side. It Is Still a Long Shot on the Other.",
  "author": "Mio Ristić",
  "date": "November 12, 2026",
  "excerpt": "U.S. Soccer is prepared to pursue Pep Guardiola if Mauricio Pochettino leaves for Manchester United. But convincing the former Manchester City manager to return from his sabbatical is another challenge entirely.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2277167485/crop/MM5DCMJTGY5DMMZZHJXG653FHI2TUMJQGY======/GettyImages-2277167485.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "pep-guardiola-usmnt-manager-pochettino-manchester-united-2026"
},
{
  "id": 314,
  "title": "Pochettino’s Manchester United Interest Is Real. What It Means for the USMNT Is Less Clear.",
  "author": "Mio Ristić",
  "date": "November 10, 2026",
  "excerpt": "Mauricio Pochettino’s reported interest in Manchester United raises questions about his future with the USMNT, but the implications for the national team remain uncertain.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1at_ZooB46OwJF3ESZJDSlpbxSHObJBzA7amwquJj3zXxdgIhVSPmrHsN&s=10",
  "slug": "pochettino-manchester-united-usmnt-2026"
},
{
  "id": 313,
  "title": "Have You Heard of This MLS Club? They Finished First in the League 30 Years Ago, but No Longer Exist.",
  "author": "Mio Ristić",
  "date": "November 9, 2026",
  "excerpt": "Tampa Bay Mutiny finished first in MLS's inaugural 1996 regular season. Discover the story of Carlos Valderrama, Roy Lassiter and the club that helped shape the league's early history.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-279134/crop/MM5DGMBXGI5DEMBZGY5G433XMU5DAORQ/GettyImages-279134.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "tampa-bay-mutiny-first-mls-regular-season-1996"
},
{
  "id": 312,
  "title": "NYCFC Fired Pascal Jansen the Morning After the Season Ended. The Timing Says Everything.",
  "author": "Mio Ristić",
  "date": "November 9, 2026",
  "excerpt": "NYCFC have parted ways with Pascal Jansen after an 11th-place finish in the Eastern Conference. With Etihad Park opening in 2027, Todd Dunivant faces a crucial decision over the club's next head coach.",
  "imageUrl": "https://i.ibb.co/m5FqrF2W/01jx98d9kfv5dsvj3xey.webp",
  "slug": "nycfc-fires-pascal-jansen-after-2026-season"
},
    {
  "id": 311,
  "title": "Concacaf Has Rewritten the Gold Cup. The 2027 Tournament Will Look Different From the Start.",
  "author": "Mio Ristić",
  "date": "November 7, 2026",
  "excerpt": "Concacaf is moving to two groups of eight for the 2027 Gold Cup. Every team will play four matches in a new Swiss-style format built to create stronger early fixtures.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2223851504/crop/MM5DINJVGM5DENJWGE5G433XMU5DAORRGM4Q====/GettyImages-2223851504.jpg?quality=60&auto=webp&format=pjpg&width=2160",
  "slug": "gold-cup-2027-format-change"
},
    {
  "id": 310,
  "title": "Pochettino’s Nations League Roster Blends Experience and Youth. The Questions Are Clearer Than the Answers.",
  "author": "Mio Ristić",
  "date": "November 6, 2026",
  "excerpt": "Pochettino’s 25-man roster for the Haiti quarterfinals restores Pulisic, McKennie and Balogun while keeping the young players who stood out in the last window. The balance is clear. The risks are too.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2284795056/crop/MM5DGNZUGQ5DEMJQGY5G433XMU5DAORRHE2Q====/GettyImages-2284795056.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "pochettino-nations-league-roster-haiti"
},
    {
  "id": 309,
  "title": "Messi Is Going to Win MVP Again. The Real Question Is What Happens When He Stops.",
  "author": "Mio Ristić",
  "date": "November 3, 2026",
  "excerpt": "Lionel Messi is expected to win another MLS MVP award after a dominant 2026 season. But with his Inter Miami contract running through 2028, the bigger question is what the league's individual awards will mean after his departure.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2302624989/crop/MM5DKMBQGQ5DEOBRGU5G433XMU5DAORSGYYQ====/GettyImages-2302624989.jpg?quality=60&auto=webp&format=pjpg&width=1920",
  "slug": "messi-2026-mls-mvp-future"
},
     {
  "id": 308,
  "title": "Pochettino’s Next Roster Will Tell Us Whether the Youth Experiment Was Real",
  "author": "Mio Ristić",
  "date": "November 2, 2026",
  "excerpt": "Mauricio Pochettino’s first competitive USMNT squad since the World Cup will reveal whether the young players who impressed in the fall friendlies have earned a place when the results start to count.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2284795056/crop/MM5DGNZUGQ5DEMJQGY5G433XMU5DAORRHE2Q====/GettyImages-2284795056.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "pochettino-next-roster-youth-experiment"
},
    {
  "id": 307,
  "title": "Christian Pulisic Delivers as AC Milan Take Control of the Derby",
  "author": "Mio Ristić",
  "date": "November 1, 2026",
  "excerpt": "Christian Pulisic opened the scoring as AC Milan defeated Inter 3-1 at San Siro. Diego Moreira contributed two assists and a goal, while Milan's disciplined defensive display exposed the weaknesses in Cristian Chivu's side.",
  "imageUrl": "https://assets.goal.com/images/v3/imago-sport-1085165753/crop/MM5DKMBQGQ5DEOBRGU5G433XMU5DAORQ/imago-image.jpeg?quality=60&auto=webp&format=pjpg&width=1920",
  "slug": "christian-pulisic-ac-milan-inter-derby"
},
      {
  "id": 306,
  "title": "Allan Saint-Maximin Sent Off After VAR Review in Charlotte FC’s 4-0 Win",
  "author": "Mio Ristić",
  "date": "November 1, 2026",
  "excerpt": "Allan Saint-Maximin scored before being sent off following a VAR review as Charlotte FC defeated Orlando City 4-0. The French winger’s late dismissal overshadowed an otherwise impressive performance.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2299592124/crop/MM5DINBRGE5DENBYGE5G433XMU5DAORSGMYA====/GettyImages-2299592124.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "allan-saint-maximin-sent-off-charlotte-orlando"
},
  {
  "id": 305,
  "title": "Is New York City FC at Risk From Manchester City’s Financial Case?",
  "author": "Mio Ristić",
  "date": "November 1, 2026",
  "excerpt": "Manchester City’s financial case has raised questions about City Football Group. Here is what MLS has said about New York City FC and the potential implications for the American club.",
  "imageUrl": "https://i.ibb.co/VY2ZwGRb/1793544865808.jpg",
  "slug": "nycfc-manchester-city-financial-case"
},
    {
  "id": 304,
  "title": "MLS Is Averaging 3.25 Goals a Game. That Is Higher Than the Bundesliga.",
  "author": "Mio Ristić",
  "date": "October 30, 2026",
  "excerpt": "After 480 games, Major League Soccer is averaging 3.25 goals per match — higher than the completed 2025-26 Bundesliga season and most other major leagues.",
  "imageUrl": "https://assets.goal.com/images/v3/imago-sport-1085015807/crop/MM5DCOJUGU5DCMBZGQ5G433XMU5DAORRGAYQ====/imago-image.jpeg?quality=60&auto=webp&format=pjpg&width=1920",
  "slug": "/mls-averaging-3-25-goals-higher-than-bundesliga"
},
    {
  "id": 303,
  "title": "Messi Didn’t Score or Assist. Inter Miami Still Escaped With a Late Draw Against Cincinnati.",
  "author": "Mio Ristić",
  "date": "October 29, 2026",
  "excerpt": "Messi played nearly the full match without a goal or assist. Riquelme Fillipi’s 90th-minute goal rescued a 2-2 draw for Inter Miami against Cincinnati.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2302465844/crop/MM5DGNRRGY5DEMBTGQ5G433XMU5DAORRHA4Q====/GettyImages-2302465844.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "messi-inter-miami-cincinnati-draw"
},
    {
  "id": 302,
  "title": "Orlando Blew a 2-0 Lead in Chicago. Griezmann Still Shined. Charlotte and Philly Clinched on the Same Night.",
  "author": "Mio Ristić",
  "date": "October 29, 2026",
  "excerpt": "Griezmann scored and assisted in Orlando’s 2-2 draw at Chicago as the Lions dropped a two-goal lead. Charlotte and Philadelphia clinched playoff berths on the same night.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2294480138/crop/MM5DGNRQGA5DEMBSGU5G433XMU5DAORWGY======/GettyImages-2294480138.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "orlando-chicago-griezmann-playoff-race"
},

    {
  "id": 301,
  "title": "Aleksa Cvetković Scored His First MLS Goal. Vancouver Looked Like a Team That Has One.",
  "author": "Mio Ristić",
  "date": "October 29, 2026",
  "excerpt": "Aleksa Cvetković scored his first MLS goal in Vancouver Whitecaps’ 4-1 win over San Diego. The 21-year-old Serbian midfielder was named Man of the Match in only his fourth start.",
  "imageUrl": "https://xdn.tf.rs/2026/10/29/profimedia-1147414591-930594-830x553.webp",
  "slug": "cvetkovic-whitecaps-first-mls-goal"
},
    {
  "id": 300,
  "title": "Pulisic and Milan Have Agreed a Deal in Principle Until 2031. The Signature Is Still Missing.",
  "author": "Mio Ristić",
  "date": "October 28, 2026",
  "excerpt": "Christian Pulisic is close to signing a new contract with AC Milan until June 2031. Italian media report an agreement in principle worth around €5 million net per season. The deal has not been officially announced.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2302080837/crop/MM5DIOBTGI5DENZRHA5G433XMU5DAORQ/GettyImages-2302080837.jpg?quality=60&auto=webp&format=pjpg&width=2160",
  "slug": "pulisic-milan-deal-2031"
},
    {
  "id": 299,
  "title": "Messi Finished Fifth in the Ballon d’Or. At 39. In MLS.",
  "author": "Mio Ristić",
  "date": "October 28, 2026",
  "excerpt": "At 39 and playing in MLS, Lionel Messi still finished fifth in the 2026 Ballon d’Or rankings, ahead of Haaland, Dembélé and others.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2301135796/crop/MM5DKMBQGQ5DEOBRGU5G433XMU5DAORSGYYQ====/GettyImages-2301135796.jpg?quality=60&auto=webp&format=pjpg&width=2160",
  slug: "messi-fifth-ballon-dor-2026"
},
    {
id: 298,
title: "Nashville SC Won the 2026 Supporters’ Shield. They Did It the Old-Fashioned Way.",
author: "Mio Ristić",
date: "October 25, 2026",
excerpt: "Nashville SC made club history by winning the 2026 MLS Supporters’ Shield. A disciplined defense, an efficient attack and remarkable consistency powered their historic season.",
imageUrl: "https://assets.goal.com/images/v3/blt0733c3edcfb41a40/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-03-22T213603.222.png?quality=60&auto=webp&format=pjpg&width=1920",
slug: "nashville-sc-2026-supporters-shield"
},

    {
  id: 297,
  title: "Kily Gonzalez Benched Messi After a Trip to Spain. Miami Lost 2-0. This Is Why It Happened.",
  author: "Mio Ristić",
  date: "October 25, 2026",
  excerpt: "Gonzalez planned the benching after Messi's trip to Oviedo for the Princess of Asturias Award. Miami lost 2-0 and the streak ended.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2301840320/crop/MM5DEOBUHA5DCNRQGI5G433XMU5DCNJUHE5DCMRR/GettyImages-2301840320.jpg?quality=60&auto=webp&format=pjpg&width=2160",
  slug: "kily-gonzalez-benched-messi-spain-trip"
},
    {
  id: 295,
  title: "Lewandowski Has Fear of Life After Football. He Also Thinks Olise Should Be in the Ballon d’Or Conversation.",
  author: "Mio Ristic",
  date: "October 22, 2026",
  excerpt: "The Chicago Fire striker admits he has questions about what comes next. He is backing Yamal and rates Olise as a game-changer.",
  imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKikJ--39TDT1sM0AWUeA0grnRGIrjoWTuDl-wuz5MXkbmHJ1dxSRnamxI&s=10",
  slug: "lewandowski-fear-after-football"
},
{
  id: 294,
  title: "Reyna Scored Against PSG. Pulisic Is Finding His Feet. McKennie Started in a Collapse. Aaronson Watched From the Bench.",
  author: "Mio Ristic",
  date: "October 20, 2026",
  excerpt: "Four USMNT players, four different weekends. A goal, a start, a collapse, and a place on the bench.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2300107618/crop/MM5DENZWGM5DCNJVGQ5G433XMU5DAORRGQ2A====/GettyImages-2300107618.jpg?quality=60&auto=webp&format=pjpg&width=1920",
  slug: "americans-abroad-reyna-pulisic-mckennie-aaronson"
},
    {
  id: 293,
  title: "Damet Is 36 and in His First Job. St. Louis Is One Game From a Trophy.",
  author: "Mio Ristic",
  date: "October 20, 2026",
  excerpt: "MLS’s youngest coach has a record 21-game unbeaten run and a U.S. Open Cup final. The trophy has not been won.",
  imageUrl: "https://assets.goal.com/images/v3/blt577ca013fa3871fc/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-03-10T122830.270.png?quality=60&auto=webp&format=pjpg&width=1920",
  slug: "damet-st-louis-first-job"
},
    {
  id: 292,
  title: "Ojeda’s Backheel Is a Goal of the Year Case. It Is Not the Award.",
  author: "Mio Ristic",
  date: "October 18, 2026",
  excerpt: "A scorpion finish off Griezmann in the 22nd minute. MLS said potentially. The award is still open.",
  imageUrl: "https://i.ibb.co/hRTtz0wp/01ke6zvb0dqtawf59r90.webp",
  slug: "ojeda-backheel-goal-of-the-year"
},
    {
  id: 291,
  title: "Kovac Promised Albert Minutes. The City Interest Is Still a Report.",
  author: "Mio Ristic",
  date: "October 13, 2026",
  excerpt: "The Dortmund coach said the minutes are coming. Goal reported a rejected summer approach from City. Only one of those is on the record.",
  imageUrl: "https://assets.goal.com/images/v3/bltddddd4716914a103/Albert.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "albert-kovac-city-minutes"
},
    {
  id: 290,
  title: "Charlotte Signed Doucouré Before the Freeze. The Debut Can Wait.",
  author: "Mio Ristic",
  date: "October 13, 2026",
  excerpt: "The former Everton midfielder is signed through the end of 2026. Dean Smith says visa and fitness come before minutes.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2197194714/crop/MM5DCOBQHA5DCMBRG45G433XMU5DCMBZG45DGMZV/GettyImages-2197194714.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "doucoure-charlotte-freeze"
},
    {
  id: 288,
  title: "Which of Pochettino’s New USMNT Kids Are Actually Here to Stay?",
  author: "Mio Ristic",
  date: "October 9, 2026",
  excerpt: "Hall scored three in three. Ellis opened and closed the window. Sullivan has the record. The Nations League is the filter.",
  imageUrl: "https://assets.goal.com/images/v3/imago-sport-1083944903/crop/MM5DKMBQGQ5DEOBRGU5G433XMU5DAORSGYYQ====/imago-image.jpeg?quality=60&auto=webp&format=pjpg&width=1920",
  slug: "pochettino-kids-here-to-stay"
},
    {
  id: 287,
  title: "USMNT Beat Canada 1-0 as Justin Ellis Caps a 4-0 Window",
  author: "Mio Ristic",
  date: "October 7, 2026",
  excerpt: "Ellis scored the first goal of the window and the last. A 1-0 in St. Paul, one shot on target, four wins since the World Cup.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2298472055/crop/MM5DKMBQGQ5DEOBRGU5G433XMU5DAORSGYYQ====/GettyImages-2298472055.jpg?quality=60&auto=webp&format=pjpg&width=1920",
  slug: "usmnt-canada-ellis-window"
},
    {
  id: 286,
  title: "Cavan Sullivan Made History Against Mexico. The Next Goal Will Have to Be Harder.",
  author: "Mio Ristic",
  date: "October 5, 2026",
  excerpt: "At 17 years and five days, Sullivan became the youngest USMNT scorer in a 3-0 win over Mexico. The chip was his. The loose ball was Rangel's.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2298472764/crop/MM5DKMBQGQ5DEOBRGU5G433XMU5DAORSGYYQ====/GettyImages-2298472764.jpg?quality=60&auto=webp&format=pjpg&width=1920",
  slug: "sullivan-mexico-record"
},
    {
  id: 285,
  title: "Messi Is Back in Spanish Football. Not in a Shirt.",
  author: "Mio Ristic",
  date: "October 2, 2026",
  excerpt: "Eldense say Messi has bought the Segunda club. The CSD licence is still open. He plays for Inter Miami, and says goodbye to Argentina on Tuesday.",
  imageUrl: "https://assets.goal.com/images/v3/blt65bbc97697961dfd/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-09-04T132526.445.png?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "messi-eldense-owner"
},
    {
  id: 284,
  title: "USMNT vs Mexico: The Friendly That Will Not Feel Like One",
  author: "Mio Ristic",
  date: "October 2, 2026",
  excerpt: "Saturday in Glendale, 10 p.m. ET. Pulisic is out. Sullivan is a maybe. The crowd will not sound like home.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2297307455/crop/MM5DINZZHA5DENRZHE5G433XMU5DAORQ/GettyImages-2297307455.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "usmnt-mexico-glendale-preview"
},
    {
  id: 283,
  title: "Milan Want Christian Pulisic Through 2031. The Harder Part Is Getting There",
  author: "Mio Ristic",
  date: "October 2, 2026",
  excerpt: "Gazzetta says Cardinale wants Pulisic until 2031 at around €5 million net. Pulisic says he wants to stay. The signature is not there.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2296411105/crop/MM5DCNRZGI5DSNJSHJXG653FHI2DGNR2GEZDC===/GettyImages-2296411105.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "pulisic-milan-2031"
},
    {
  id: 282,
  title: "Müller Stays in Vancouver, but Only Through the Sprint",
  author: "Mio Ristic",
  date: "October 1, 2026",
  excerpt: "Thomas Müller signed a DP extension through the 2027 MLS Sprint Season. June 30, not a full year. 19 goals and 12 assists since August 2025.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2296789253/crop/MM5DGNRQGA5DEMBSGU5G433XMU5DAORRGE2Q====/GettyImages-2296789253.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "muller-whitecaps-extension"
},
    {
  id: 281,
  title: "St. Louis Honors World Cup Captain Tim Ream While the USMNT Looks for the Next Armband",
  author: "Mio Ristic",
  date: "September 29, 2026",
  excerpt: "Ream gets a hometown tribute before Chile. He is off the roster. Pochettino says a new captain may be named soon, with Tyler Adams in the mix.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2224128289/crop/MM5DENZUGE5DCNJUGI5G433XMU5DAORRGAZTI===/GettyImages-2224128289.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "usmnt-tim-ream-captaincy"
},
    {
  id: 280,
  title: "USMNT's New Era Starts With a 4-1 Win Over Peru — and a Lot of Questions",
  author: "Mio Ristic",
  date: "September 28, 2026",
  excerpt: "USMNT 4-1 Peru in Orlando. Ellis and Hall scored on debut. Sullivan started at 16. The questions start Tuesday in St. Louis.",
  imageUrl: "https://assets.goal.com/images/v3/imago-sport-1083844060/crop/MM5DGNJYGA5DEMBRGQ5G433XMU5DAORRHA3Q====/imago-image.jpeg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "usmnt-peru-kids-debut"
},
    {
  id: 279,
  title: "Pepi Lasted Nine Minutes. Downs Gets the Window.",
  author: "Mio Ristic",
  date: "September 22, 2026",
  excerpt: "Ricardo Pepi withdrew after a muscle injury at Twente. Damion Downs replaces him for Peru, Chile, Mexico and Canada.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2187949160/crop/MM5DINJRGI5DENJTHA5G433XMU5DIMJXHIZDOMI=/GettyImages-2187949160.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "pepi-out-downs-usmnt"
},
    {
  id: 278,
  title: "Pochettino Called the Kids. He Left Pulisic Off.",
  author: "Mio Ristic",
  date: "September 17, 2026",
  excerpt: "Cavan Sullivan, 16, headlines the first post-World Cup USMNT roster. Pulisic, Balogun, McKennie and Luna were omitted.",
  imageUrl: "https://assets.goal.com/images/v3/imago-sport-1079257579/crop/MM5DGMBQGA5DCNRYHA5G433XMU5DAORRGU4Q====/imago-image.jpeg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "usmnt-roster-sullivan-pulisic"
},
    {
  id: 277,
  title: "Messi Leads Inter Miami to Campeones Cup in Kily González’s First Match",
  author: "Mio Ristic",
  date: "September 17, 2026",
  excerpt: "Messi headed in his 100th Miami goal and set up Casemiro as the Herons beat Cruz Azul 2-0. Kily González won a cup on debut.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2295673367/crop/MM5DGNRSGU5DEMBTHE5G433XMU5DAORQ/GettyImages-2295673367.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "messi-campeones-cup-kily-debut"
},
    {
  id: 276,
  title: "Donovan: Inter Miami Look for a Fight Every Time They Don’t Win",
  author: "Mio Ristic",
  date: "September 16, 2026",
  excerpt: "On Unfiltered Soccer, Landon Donovan said Miami yell at refs and hunt a second game after every dropped point. Tim Howard still wants a villain.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2294428481/crop/MM5DEMRXGI5DCMRXHA5G433XMU5DQNRRHIYTSOA=/GettyImages-2294428481.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "donovan-inter-miami-attitude"
},
    {
  id: 275,
  title: "Moratti Says He Offered Messi €500m. Messi Never Opened the Letter.",
  author: "Mio Ristic",
  date: "September 16, 2026",
  excerpt: "The former Inter president says a 2012 offer never reached negotiation. Messi wanted to retire at Barcelona. He left in 2021 anyway.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2294966080/crop/MM5DIOBWGM5DENZTGU5G433XMU5DAORTG4ZA====/GettyImages-2294966080.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "moratti-messi-inter-500-million"
},
    {
  id: 274,
  title: "Diego Luna Will Miss the Rest of the MLS Season With a Torn Meniscus",
  author: "Mio Ristic",
  date: "September 16, 2026",
  excerpt: "The RSL and USMNT midfielder posted that a torn meniscus needs repair. His 2026 season is over. He says he will be back next year.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2277148145/crop/MM5DKMBQGU5DEOBRGU5G433XMU5DAORSGYYA====/GettyImages-2277148145.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "diego-luna-meniscus-rsl"
},
    {
  id: 273,
  title: "Cavan Sullivan Stays Hot With Two Goals as a USMNT Call Beckons",
  author: "Mio Ristic",
  date: "September 14, 2026",
  excerpt: "The 16-year-old scored twice in a 5-0 Union win at San Diego. First MLS brace. Pochettino names a roster this week.",
  imageUrl: "https://assets.goal.com/images/v3/getty-2295138136/crop/MM5DGOJYGQ5DEMRUGE5G433XMU5DGNZRHIZDONI=/GettyImages-2295138136.jpg?quality=60&auto=webp&format=pjpg&width=1280",
  slug: "cavan-sullivan-usmnt-call"
},
    {
  id: 272,
  title: "How Nashville SC Can Clinch an MLS Playoff Spot",
  author: "Mio Ristic",
  date: "September 12, 2026",
  excerpt: "Nashville lead the East on 53 points with 10 games left. A win at Inter Miami gets them to 56 — not a locked berth. Here is the math.",
  imageUrl: "https://assets.goal.com/images/v3/blt47978711340c869e/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-08-15T230033.321.png?auto=webp&format=pjpg&width=2048&quality=60",
  slug: "nashville-sc-clinch-playoffs"
},
    {
  "id": 271,
  "title": "AC Boise Jumps to USL Championship in 2027 After One League One Season",
  "author": "Mio Ristić",
  "date": "September 9, 2026",
  "excerpt": "Athletic Club Boise leaves USL League One after one sold-out season, joins the Championship in 2027, and adds 3,000 seats at Expo Idaho.",
  "imageUrl": "https://cdn1.sportngin.com/attachments/photo/6128-211830812/Crest-Reveal-Video-Thumbnail_large.png",
  "slug": "ac-boise-usl-championship-2027"
},
    {
  "id": 270,
  "title": "Chicago Fire Sign Noah Allen on Loan From Inter Miami as Europe Wait Continues",
  "author": "Mio Ristić",
  "date": "September 4, 2026",
  "excerpt": "Inter Miami loan academy product Noah Allen to Chicago Fire through 2026, with a permanent option attached after European clubs monitored him for months.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2231738550/crop/MM5DGNZVG45DEMJRGM5G433XMU5DAORRHE3A====/GettyImages-2231738550.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "noah-allen-chicago-fire"
},
    {
  "id": 269,
  "title": "Lionel Messi Retires From Argentina, Continues at Inter Miami Through 2028",
  "author": "Mio Ristić",
  "date": "September 1, 2026",
  "excerpt": "Messi has stepped away from the Argentina national team after the 2026 World Cup. His Inter Miami contract still runs through 2028 — Miami is now the only place left to watch him play.",
  "imageUrl": "https://assets.goal.com/images/v3/blt17f9a8f2fd6b8229/GOAL_-_Blank_WEB_-_Facebook_-_2023-08-31T080917.696.jpg?quality=60&auto=webp&format=pjpg&width=1920",
  "slug": "messi-retires-argentina-inter-miami"
},
    {
  "id": 268,
  "title": "Everton Reach Agreement With Monaco for Folarin Balogun as Premier League Return Nears",
  "author": "Mio Ristić",
  "date": "September 1, 2026",
  "excerpt": "Everton and Monaco have agreed a deal for USMNT striker Folarin Balogun worth around €45 million plus add-ons. A medical is expected on deadline day.",
  "imageUrl": "https://assets.goal.com/images/v3/blt14fc8dda9e344682/crop/MM5DEMZYGQ5DCMZUGE5G433XMU5DGOBSHIYTGMA=/GettyImages-2279226293.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "balogun-everton-monaco"
},
    {
  "id": 267,
  "title": "Columbus Bought Out Daniel Gazdag. New England Is Ready to Take the Version Philadelphia Used to Have.",
  "author": "Mio Ristić",
  "date": "August 28, 2026",
  "excerpt": "The Crew bought out Gazdag’s DP contract. Sources say New England are finalizing a signing — without using a Designated Player slot.",
  "imageUrl": "https://i.ibb.co/67G3qLs1/Getty-Images-2156665659-2048x1365.webp",
  "slug": "daniel-gazdag-new-england"
},
   {
  "id": 266,
  "title": "Red Bulls Lock Up Julian Hall — and Buy Time They Almost Ran Out Of",
  "author": "Mio Ristić",
  "date": "August 28, 2026",
  "excerpt": "New York Red Bulls sign 18-year-old homegrown striker Julian Hall to a four-year U-22 Initiative deal through 2029-30 — protecting an asset they were about to lose for free.",
  "imageUrl": "https://assets.goal.com/images/v3/blt97d0b22debfc9406/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-08-27T141608.615.png?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "julian-hall-red-bulls-extension"
},
    {
  "id": 265,
  "title": "Inter Miami Appoint Kily González — What the Rosario Connection Actually Brings",
  "author": "Mio Ristić",
  "date": "August 28, 2026",
  "excerpt": "Inter Miami have appointed Cristian “Kily” González as head coach. A look at his playing career, 32.5% coaching record, and what he actually brings a slumping Messi-led roster.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-1736243127/crop/MM5DGNZQGA5DEMBYGE5G433XMU5DAORUGI======/GettyImages-1736243127.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "kily-gonzalez-inter-miami"
},
    {
  "id": 264,
  "title": "Sporting KC Complete $4.5m Move for USYNT Midfielder Owen Wolff — Club Legend’s Son Comes Home",
  "author": "Mio Ristić",
  "date": "August 26, 2026",
  "excerpt": "Sporting Kansas City acquire Owen Wolff from Austin FC for $4.5 million plus $3.1 million in add-ons — the largest U-22 cash trade in MLS history.",
  "imageUrl": "https://i.ibb.co/rG89HZj4/01jfvndt3mzgqws5t022.webp",
  "slug": "owen-wolff-sporting-kc"
},
    {
  "id": 263,
  "title": "Rangers Agree $13 Million Deal for Portland Timbers Striker Kevin Kelsy",
  "author": "Mio Ristić",
  "date": "August 26, 2026",
  "excerpt": "Rangers have agreed a $13 million plus add-ons deal to sign Venezuela international Kevin Kelsy from the Portland Timbers. Visa and medical still pending.",
  "imageUrl": "https://i.ibb.co/QvHNgtP7/images-3.jpg",
  "slug": "rangers-agree-deal-timbers-kevin-kelsy"
},
    {
  "id": 262,
  "title": "Seattle Sounders Acquire Dejan Joveljić in $6 Million Cash Trade — Proven Goalscorer Arrives as Designated Player",
  "author": "Mio Ristić",
  "date": "August 25, 2026",
  "excerpt": "Seattle has acquired striker Dejan Joveljić from Sporting Kansas City in a $6 million cash-for-player trade. The Serbian international becomes a DP and signs through 2030 as SKC opens a roster spot and gains GAM for an aggressive rebuild.",
  "imageUrl": "https://assets.goal.com/images/v3/blt1f59038c75fb0191/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202024-11-30T215714.252.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "dejan-joveljic-seattle-arrival"
},
    {
  "id": 261,
  "title": "Folarin Balogun’s Next Move: Barcelona, Tottenham and the Race That Suddenly Got Serious",
  "author": "Mio Ristić",
  "date": "August 24, 2026",
  "excerpt": "Barcelona and Aston Villa join Tottenham in the race for USMNT striker Folarin Balogun. Monaco seeking €50-60m as the window closes.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2264578389/crop/MM5DGNJQGA5DCOJWHE5G433XMU5DAORSHA3A====/GettyImages-2264578389.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "folarin-balogun-transfer-race"
},
    {
  "id": 260,
  "title": "Nashville Finds Another Gear, Vancouver Responds, and the Race Takes Shape",
  "author": "Mio Ristić",
  "date": "August 24, 2026",
  "excerpt": "Nashville SC’s historic stoppage-time 3-2 comeback and Vancouver’s 5-0 thrashing of Dallas define Matchday 22 as the Shield and Western Conference races take shape.",
  "imageUrl": "https://assets.goal.com/images/v3/blt47978711340c869e/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-08-15T230033.321.png?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "mls-matchday-22-nashville-vancouver"
},
    {
  "id": 259,
  "title": "Seattle Sounders Move for Dejan Joveljić as Struggling Attack Forces Bold Summer Play",
  "author": "Mio Ristić",
  "date": "August 24, 2026",
  "excerpt": "Seattle Sounders are finalizing a $6 million deal to acquire Designated Player Dejan Joveljić from Sporting Kansas City as injuries and low scoring force a major attack upgrade.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp1PSDRhOJodgMInN48AeYYVQicUXW4AArLkGkx_3fdDM6QePtOQbHzDyc&s=10",
  "slug": "joveljic-seattle-sounders"
},
    {
  "id": 258,
  "title": "Brenden Aaronson Signs New Leeds Deal Until 2029 as American Midfielder Commits to Elland Road Project",
  "author": "Mio Ristić",
  "date": "August 20, 2026",
  "excerpt": "USMNT midfielder Brenden Aaronson has signed a new three-year contract with Leeds United, keeping him at Elland Road until 2029 after rebuilding his status under Daniel Farke.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2237710051/crop/MM5DEMBRGQ5DCMJTGM5G433XMU5DKMBTHIZTE===/GettyImages-2237710051.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "brenden-aaronson-leeds-deal"
},
    {
  "id": 257,
  "title": "Battle Lines Drawn Again: Messi’s Emotional Goal and Stoppage-Time Chaos as Union Refuse to Yield to Inter Miami",
  "author": "Mio Ristić",
  "date": "August 20, 2026",
  "excerpt": "Lionel Messi scored his first goal since his father’s death as Philadelphia Union and Inter Miami drew 2-2 at Subaru Park. Cavan Sullivan impressed before a late red card, and stoppage-time chaos left Messi under investigation.",
  "imageUrl": "https://i.ibb.co/15qZsXB/images-6.jpg",
  "slug": "messi-union-miami-subaru-park"
},
    {
  "id": 256,
  "title": "CF Montréal Edge Columbus 2-1 as Streit’s Strike Seals a Much-Needed Road Win",
  "author": "Mio Ristić",
  "date": "August 20, 2026",
  "excerpt": "Noah Streit scored a late winner as CF Montréal defeated Columbus Crew 2-1. Alexis Sánchez made his debut in the 79th minute but had limited time to influence the game.",
  "imageUrl": "https://assets.goal.com/images/v3/imago-sport-1077615335/crop/MM5DEOJZGI5DCNRYGM5G433XMU5DAORRGIYA====/imago-image.jpeg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "montreal-columbus-sanchez-debut"
},
    {
  "id": 255,
  "title": "When Giants Met in the Storm: Griezmann vs Lewandowski as Chicago Edge Orlando 2-1",
  "author": "Mio Ristić",
  "date": "August 20, 2026",
  "excerpt": "Antoine Griezmann and Robert Lewandowski faced off for the first time in MLS as Chicago Fire beat Orlando City 2-1 after a nearly two-hour lightning delay — both sides in Archive Collection retro kits.",
  "imageUrl": "https://i.ibb.co/xq4Z04Yy/images-5-1.jpg",
  "slug": "griezmann-lewandowski-orlando-chicago"
},
    {
  "id": 254,
  "title": "What Aleksa Cvetković Can Bring to the Vancouver Whitecaps",
  "author": "Mio Ristić",
  "date": "August 14, 2026",
  "excerpt": "Vancouver Whitecaps have signed Serbian midfielder Aleksa Cvetković from OFK Beograd on a U22 Initiative deal. Here's what the high-motor box-to-box midfielder can bring to the club.",
  "imageUrl": "https://i.ibb.co/LX5n48qD/images-4.jpg",
  "slug": "aleksa-cvetkovic-whitecaps"
},
    {
  "id": 253,
  "title": "Atlanta United Finalizing $18m Deal for Switzerland Forward Breel Embolo",
  "author": "Mio Ristić",
  "date": "August 14, 2026",
  "excerpt": "Atlanta United are finalizing a deal worth around $18 million to sign Switzerland international Breel Embolo from Stade Rennes — one of the top five most expensive transfers in MLS history.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbwzV8zjhlrGysUyoFj63vuCBg-DpmwygmARa2ASDwTA&s=10",
  "slug": "breel-embolo-atlanta-united"
},
    {
  "id": 252,
  "title": "Rangers Submit ~$10m Bid for Portland Timbers Striker Kevin Kelsy",
  "author": "Mio Ristić",
  "date": "August 13, 2026",
  "excerpt": "Rangers have submitted a bid in the region of $10 million for Portland Timbers forward Kevin Kelsy. The Timbers are not looking to sell and the player is not pushing to leave.",
  "imageUrl": "https://i.ibb.co/QvHNgtP7/images-3.jpg",
  "slug": "kevin-kelsy-rangers-bid"
},
    {
  "id": 251,
  "title": "CF Montréal Sign Chilean Great Alexis Sánchez as Designated Player",
  "author": "Mio Ristić",
  "date": "August 11, 2026",
  "excerpt": "CF Montréal have signed Chilean legend Alexis Sánchez as a Designated Player through the 2027 MLS Sprint Season, with a club option for 2027-28.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNUx2mcZSv0C23oFnU7J4uT_jCAJ5y9KGMFw0_vn3vHQ&s=10",
  "slug": "alexis-sanchez-cf-montreal"
},
  {
  "id": 250,
  "title": "USMNT Trio Living Together at Middlesbrough as Premier League Dream Takes Shape",
  "author": "Mio Ristić",
  "date": "August 10, 2026",
  "excerpt": "Aidan Morris, Sebastian Berhalter and Max Arfsten are sharing a house in Middlesbrough and chasing Premier League promotion together.",
  "imageUrl": "https://i.ibb.co/G4WV0yhL/images.jpg",
  "slug": "middlesbrough-usmnt-trio"
},
    {
  "id": 247,
  "title": "Crystal Palace Finalizing Club-Record Deal for Real Salt Lake Teenager Zavier Gozo",
  "author": "Mio Ristić",
  "date": "August 10, 2026",
  "excerpt": "Crystal Palace are finalizing the signing of 19-year-old American Zavier Gozo from Real Salt Lake in a club-record $15 million deal. Medical underway in London.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLMos2R5U1n5qF6NuXxo-ndVhZ3Z6ycwyk4jb6L_cvxg&s=10",
  "slug": "gozo-palace-transfer"
},
    {
  "id": 244,
  "title": "MLS Clubs Tighten Their Grip on Leagues Cup Progression as Sullivan Continues to Shine",
  "author": "Mio Ristić",
  "date": "August 10, 2026",
  "excerpt": "Six MLS teams won on Sunday in Leagues Cup. Cavan Sullivan scored and assisted as Philadelphia Union beat Necaxa 3-1. Full results and analysis of the latest round.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2289653969/crop/MM5DIMJUHA5DEMZTGM5G433XMU5DAORSGE3A====/GettyImages-2289653969.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "mls-leagues-cup-results-sullivan"
},
    {
  "id": 243,
  "title": "LA Galaxy Sign Former Barcelona Captain Sergi Roberto: Leadership, Versatility and Winning DNA Arrive in Carson",
  "author": "Mio Ristić",
  "date": "August 9, 2026",
  "excerpt": "The LA Galaxy have signed former Barcelona captain Sergi Roberto as a free agent through 2028. The 34-year-old brings leadership, versatility and Champions League experience to Carson.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2208662373/crop/MM5DINJSHA5DENJUG45G433XMU5DAORQ/GettyImages-2208662373.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "sergi-roberto-la-galaxy"
},
    {
  "id": 242,
  "title": "LA Galaxy Finalizing Deal for Chucky Lozano on Loan from San Diego FC",
  "author": "Mio Ristić",
  "date": "August 6, 2026",
  "excerpt": "The LA Galaxy are closing in on a loan deal for Hirving “Chucky” Lozano from San Diego FC. The Mexican winger is expected to join as a Designated Player.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2249117363/crop/MM5DGOJVHA5DEMRSGY5G433XMU5DAORSGA3A====/GettyImages-2249117363.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "la-galaxy-chucky-lozano-loan"
},
    {
  "id": 241,
  "title": "Columbus Crew Add Chilean Forward Gonzalo Tapia on Loan from São Paulo",
  "author": "Mio Ristić",
  "date": "August 6, 2026",
  "excerpt": "Columbus Crew have acquired Chilean forward Gonzalo Tapia on loan from São Paulo through the 2027 MLS Sprint Season, with an option to make the deal permanent.",
  "imageUrl": "https://i.ibb.co/KzsYw3SH/Getty-Images-2279876069.webp",
  "slug": "gonzalo-tapia-columbus-crew"
},
    {
  "id": 240,
  "title": "Larry Berg and the One Opportunity MLS Cannot Afford to Miss",
  "author": "Mio Ristić",
  "date": "August 6, 2026",
  "excerpt": "New MLS commissioner Larry Berg takes over at the most pivotal moment in league history. The roster rules, CBA, and 2027 relaunch will define his tenure.",
  "imageUrl": "https://assets.goal.com/images/v3/bltc33c70b1ae46424b/crop/MM5DKMBQGU5DEOBRGU5G433XMU5DAORSGYYA====/Garber_Berg_Rosenthal%20at%20Press%20Conference.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "larry-berg-mls-commissioner"
},
    {
  "id": 239,
  "title": "Messi Sets Leagues Cup Scoring Record as Inter Miami Open Tournament with 4-2 Win",
  "author": "Mio Ristić",
  "date": "August 6, 2026",
  "excerpt": "Lionel Messi scored twice and became the all-time leading goalscorer in Leagues Cup history as Inter Miami defeated Atlético San Luis 4-2 in their tournament opener.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2289259073/crop/MM5DGMJYGQ5DCNZZGE5G433XMU5DGOJRHI2DK===/GettyImages-2289259073.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "messi-leagues-cup-record"
},
    {
  "id": 238,
  "title": "USMNT Opens New Cycle Against Familiar Rivals and Fresh Challenges",
  "author": "Mio Ristić",
  "date": "August 5, 2026",
  "excerpt": "U.S. Soccer announces the first four friendlies of the 2030 cycle. USMNT will face Peru, Chile, Mexico and Canada in September and October — all on home soil.",
  "imageUrl": "https://assets.goal.com/images/v3/blt40b9a6a88c288b52/crop/MM5DEMZTGA5DCMZRGE5G433XMU5DAORSGMZQ====/GettyImages-2268813440.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-fall-friendlies-2026"
},
    {
  "id": 237,
  "title": "LA Galaxy Close In on Chucky Lozano Loan — A California Lifeline for Both Sides",
  "author": "Mio Ristić",
  "date": "August 4, 2026",
  "excerpt": "LA Galaxy are in advanced talks to sign Hirving “Chucky” Lozano on loan from San Diego FC. Full breakdown of the potential deal and what it means for both clubs.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2236485203/crop/MM5DGNBQGU5DCOJRGU5G433XMU5DAORSGEZA====/GettyImages-2236485203.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "chucky-lozano-galaxy-loan"
},
    {
  "id": 236,
  "title": "Zavier Gozo Nears $15 Million Move to Crystal Palace as Real Salt Lake Star Eyes Premier League Leap",
  "author": "Mio Ristić",
  "date": "August 4, 2026",
  "excerpt": "Crystal Palace are in advanced talks to sign Real Salt Lake and USMNT prospect Zavier Gozo for a fee in the region of $15 million.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2277148248/crop/MM5DENRSGQ5DCNBXGY5G433XMU5DCORU/GettyImages-2277148248.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "zavier-gozo-crystal-palace"
},
    {
  "id": 235,
  "title": "Mauricio Pochettino Stays: USMNT Coach Signs New Deal Through 2030 World Cup",
  "author": "Mio Ristić",
  "date": "August 3, 2026",
  "excerpt": "U.S. Soccer announces Mauricio Pochettino has signed a new contract to remain as USMNT head coach through the 2030 World Cup after the home tournament.",
  "imageUrl": "https://assets.goal.com/images/v3/bltdf32edd9113f7080/crop/MM5DGOJQGY5DEMJZG45G433XMU5DAORSGAZQ====/GettyImages-2280211150.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "pochettino-stays-2030"
},
    
 {
  "id": 233,
  "title": "Gio Reyna Agrees Move to Strasbourg as Career Reset Continues in France",
  "author": "Mio Ristić",
  "date": "August 3, 2026",
  "excerpt": "RC Strasbourg have agreed a deal worth around €3 million to sign USMNT attacking midfielder Gio Reyna from Borussia Mönchengladbach. Medical scheduled for Monday.",
  "imageUrl": "https://assets.goal.com/images/v3/blt1c7bd4c8d2766389/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-02-20T134449.815.png?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "gio-reyna-strasbourg"
},
{
  "id": 234,
  "title": "Six Goals, One City: Chicago Gets a Premier League Spectacle as Leeds Stun Liverpool",
  "author": "Mio Ristić",
  "date": "August 3, 2026",
  "excerpt": "Leeds United came from 2-0 down to beat Liverpool 4-2 at Soldier Field in Chicago. A six-goal thriller entertained nearly 50,000 fans as the Whites ended their US tour in style.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2288808801/crop/MM5DKMBQGU5DEOBRGU5G433XMU5DAORSGYYA====/GettyImages-2288808801.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "leeds-liverpool-chicago"
},
    {
  "id": 232,
  "title": "Hull City Reach Agreement for Colorado Rapids Defender Lucas Herrington in Deal Worth Up to $23 Million",
  "author": "Mio Ristić",
  "date": "August 3, 2026",
  "excerpt": "Hull City have reached a club-to-club agreement with Colorado Rapids for 18-year-old Australian centre-back Lucas Herrington in a deal worth up to $23 million.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWQvO7bUgSI57bGcOGEPJu3bGSl3itgWXKTFCR188aRkwtnbym0LCQCJef&s=10",
  "slug": "lucas-herrington-hull-city"
},
    {
  "id": 231,
  "title": "MLS Matchday Roundup: Lewandowski Announces Himself at Home, Messi’s Return Ends in Frustration",
  "author": "Mio Ristić",
  "date": "August 2, 2026",
  "excerpt": "Robert Lewandowski scores twice on his Chicago home debut, Lionel Messi returns for Inter Miami in a 2-2 draw, and Portland edge Seattle as MLS fully restarts after the World Cup.",
  "imageUrl": "https://assets.goal.com/images/v3/blt7d93faee2a6dac45/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-08-01T224940.165.png?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "mls-matchday-roundup-lewandowski-messi"
},
    {
  "id": 230,
  "title": "Max Arfsten Closing In on Middlesbrough Move — Set to Join USMNT Duo Morris and Berhalter",
  "author": "Mio Ristić",
  "date": "July 31, 2026",
  "excerpt": "Columbus Crew wingback Max Arfsten is finalizing a transfer to Middlesbrough worth up to $7.5 million. He will join USMNT teammates Aidan Morris and Sebastian Berhalter.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2222812419/crop/MM5DINBRG45DENBYGU5G433XMU5DAORSGMYA====/GettyImages-2222812419.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "arfsten-middlesbrough-transfer"
},
    {
  "id": 227,
  "title": "Son Heung-min Steals the Spotlight as MLS All-Stars Edge Liga MX 4-3 in Charlotte",
  "author": "Mio Ristić",
  "date": "July 30, 2026",
  "excerpt": "Son Heung-min scored twice in three minutes, earned MVP honors, and led the MLS All-Stars to a 4-3 victory over Liga MX in Charlotte. Full recap of the 2026 All-Star Game.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2288223409/crop/MM5DIMZSGQ5DENBTGI5G433XMU5DAORSHE======/GettyImages-2288223409.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "son-heung-min-mls-all-star-mvp"
},
    {
  "id": 226,
  "title": "Lewandowski’s €100 Million Rejection: Ambition Over Oil Money",
  "author": "Mio Ristić",
  "date": "July 29, 2026",
  "excerpt": "Robert Lewandowski rejected a Saudi Arabia offer worth more than €100 million per season to stay at Barcelona. Agent Pini Zahavi reveals why ambition came before the money.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2285479115/crop/MM5DINJQGA5DENJTGE5G433XMU5DAORSGM2A====/GettyImages-2285479115.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "lewandowski-100-million-saudi-rejection"
},
    {
  "id": 225,
  "title": "MLS vs. Liga MX: The Rivalry That Never Sleeps Arrives in Charlotte",
  "author": "Mio Ristić",
  "date": "July 29, 2026",
  "excerpt": "The fifth MLS All-Star Game between MLS and Liga MX takes place in Charlotte. Full preview of the rivalry, key absences, and what the post-World Cup clash means for both leagues.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2230677284/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORSGA4Q====/GettyImages-2230677284.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "mls-vs-liga-mx-all-star-2026"
},
    {
  "id": 224,
  "title": "Sebastian Berhalter Leaves Vancouver for Middlesbrough, Reuniting With Aidan Morris",
  "author": "Mio Ristić",
  "date": "July 29, 2026",
  "excerpt": "USMNT midfielder Sebastian Berhalter has completed a transfer from Vancouver Whitecaps to Middlesbrough for a reported $2 million fee, reuniting with childhood friend Aidan Morris in the Championship.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2221149180/crop/MM5DGOBTHE5DEMJVHE5G433XMU5DAORSGAYA====/GettyImages-2221149180.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "sebastian-berhalter-middlesbrough"
},
    {
  "id": 223,
  "title": "Andoni Iraola’s Journey from NYCFC to Liverpool Manager: How New York Shaped the New Reds Boss",
  "author": "Mio Ristić",
  "date": "July 29, 2026",
  "excerpt": "How Andoni Iraola’s time at New York City FC helped shape the coach who is now leading Liverpool. The full story of his path from player to Anfield manager.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA08VnYa7lfdOryp81vNUqtJsGAv1s0ImJkYnD0JG0EMzUzNB8Qanx-mo&s=10",
  "slug": "andoni-iraola-nycfc-liverpool"
},
    {
  "id": 222,
  "title": "Rangers Close In on Deal for Philadelphia Union Defender Olwethu Makhanya",
  "author": "Mio Ristić",
  "date": "July 29, 2026",
  "excerpt": "Rangers are closing in on a deal to sign South Africa international center back Olwethu Makhanya from the Philadelphia Union for a fee north of $4.5 million.",
  "imageUrl": "https://assets.goal.com/images/v3/blt9413ab732a88c480/crop/MM5DCMBZGI5DMMJUHJXG653FHIYDUMA=/Mkhanaya.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "olwethu-makhanya-rangers"
},
    {
  "id": 221,
  "title": "MLS All-Star Game 2026: No Messi, But the League Still Sees Opportunity After the World Cup",
  "author": "Mio Ristić",
  "date": "July 28, 2026",
  "excerpt": "Lionel Messi and Rodrigo De Paul will miss the All-Star Game in Charlotte. Full roster, key absences, and how MLS hopes to ride post-World Cup momentum.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2228112735/crop/MM5DIOJZGM5DEOBQHE5G433XMU5DAORSGYYA====/GettyImages-2228112735.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "mls-all-star-game-2026-messi"
},
    {
  "id": 220,
  "title": "Chicharito Signs with Atlético Dallas: Mexico Legend Becomes First Player in Club History",
  "author": "Mio Ristić",
  "date": "July 28, 2026",
  "excerpt": "Javier “Chicharito” Hernández has signed with Atlético Dallas as the first player in the new USL Championship club’s history. He will start playing in 2027.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2202158444/crop/MM5DGOBSGA5DEMJUHE5G433XMU5DAORRHE4Q====/GettyImages-2202158444.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "chicharito-atletico-dallas"
},
    {
  "id": 219,
  "title": "Portland Timbers Set to Sign Dutch Striker Vincent Janssen",
  "author": "Mio Ristić",
  "date": "July 28, 2026",
  "excerpt": "The Portland Timbers have agreed to sign former Tottenham and Royal Antwerp forward Vincent Janssen as a free agent. The 32-year-old will not be a Designated Player.",
  "imageUrl": "https://assets.goal.com/images/v3/imago-sport-1077788800/crop/MM5DGNJVGE5DCOJZG45G433XMU5DAORRHA2Q====/imago-image.jpeg;%20charset=utf-8?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "vincent-janssen-portland-timbers"
},
    {
  "id": 218,
  "title": "Three Stars, Three Debuts: First Impressions of MLS’s Newest Global Icons",
  "author": "Mio Ristić",
  "date": "July 27, 2026",
  "excerpt": "Antoine Griezmann, Robert Lewandowski and Casemiro made their MLS debuts. Here are our first impressions and ratings of the three biggest summer arrivals.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2284675878/crop/MM5DGNRQGA5DEMBSGU5G433XMU5DAORYGU======/GettyImages-2284675878.jpg?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "three-stars-first-impressions"
},
    {
  "id": 217,
  "title": "Inter Miami’s Germán Berterame Discharged After Scary Head Collision",
  "author": "Mio Ristić",
  "date": "July 27, 2026",
  "excerpt": "Germán Berterame has been discharged from hospital after a frightening head collision in Inter Miami’s 1-0 win over CF Montréal. He sustained injuries to his left shoulder and nose.",
  "imageUrl": "https://s.yimg.com/os/en/onefootball_articles_802/ffb59a1e4e5923f3f5a1b54f960062a7",
  "slug": "berterame-injury-update"
},
    {
  "id": 216,
  "title": "Why Lionel Messi Will Avoid Punishment for Missing the 2026 MLS All-Star Game",
  "author": "Mio Ristić",
  "date": "July 27, 2026",
  "excerpt": "Lionel Messi and Rodrigo De Paul have been excused from the 2026 MLS All-Star Game under a World Cup rest agreement. Unlike last year, there will be no suspension.",
  "imageUrl": "https://assets.goal.com/images/v3/blt9377225dfc46ac1f/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-05-10T084308.859.png?auto=webp&format=pjpg&width=2048&quality=60",
  "slug": "messi-all-star-absence"
},
    {
  "id": 215,
  "title": "English Clubs Keep the Party Going: Why Football in America Isn’t Slowing Down After the World Cup",
  "author": "Mio Ristić",
  "date": "July 26, 2026",
  "excerpt": "Leeds, Liverpool, Sunderland and Wrexham are touring the US just days after the World Cup final, proving football in America is only getting stronger.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2254270434/crop/MM5DGMRZHE5DCOBVGY5G433XMU5DAORWHA======/GettyImages-2254270434.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "english-clubs-usa-tour"
},
    {
  "id": 214,
  "title": "Antoine Griezmann Announces Himself Immediately: Historic Debut Goal Powers Orlando City to 4-0 Thrashing",
  "author": "Mio Ristić",
  "date": "July 25, 2026",
  "excerpt": "Antoine Griezmann scored on his MLS debut as Orlando City demolished San Jose Earthquakes 4-0. The goal was the 300th club goal of his career.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2287264302/crop/MM5DENRRGY5DCNBXGI5G433XMU5DEOBTHIYTENI=/GettyImages-2287264302.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "griezmann-debut-goal"
},
    {
  "id": 213,
  "title": "Suárez Spoils Lewandowski’s MLS Debut as Inter Miami Edge Chicago 3-2",
  "author": "Mio Ristić",
  "date": "July 24, 2026",
  "excerpt": "Luis Suárez scored a brace and Preston Plambeck netted a late winner as Inter Miami beat Chicago Fire 3-2, spoiling Robert Lewandowski’s MLS debut.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2270923706/crop/MM5DGOBSGI5DEMJVGA5G433XMU5DAORTGEYA====/GettyImages-2270923706.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "suarez-lewandowski-debut"
},
    {
  "id": 212,
  "title": "LA Galaxy Sign Kyōgo Furuhashi: A Calculated Gamble on Proven Pedigree and Pacific Rim Ambition",
  "author": "Mio Ristić",
  "date": "July 21, 2026",
  "excerpt": "The LA Galaxy have signed Japanese international striker Kyōgo Furuhashi from Birmingham City on a long-term deal.",
  "imageUrl": "https://i.ibb.co/9HPvvXNp/Getty-Images-2257281996-1024x683.webp",
  "slug": "furuhashi"
},
    {
  "id": 211,
  "title": "NYCFC CEO Brad Sims Sends Clear Message: “We Want Christian Pulisic”",
  "author": "Mio Ristić",
  "date": "July 21, 2026",
  "excerpt": "NYCFC CEO Brad Sims has publicly expressed strong interest in signing Christian Pulisic despite AC Milan’s stance.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2281625986/crop/MM5DEMJXGA5DCMRSGE5G433XMU5DAORRGAZQ====/GettyImages-2281625986.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "nycfc-pulisic"
},
    {
  "id": 210,
  "title": "Lionel Messi at the 2026 World Cup: Magic, Controversy, and One Last Stand",
  "author": "Mio Ristić",
  "date": "July 21, 2026",
  "excerpt": "From early doubts to final heartbreak, Lionel Messi’s journey at the 2026 World Cup was filled with brilliance, controversy, and emotion.",
  "imageUrl": "https://assets.goal.com/images/v3/bltefe763462ed181c7/crop/MM5DCMRYGA5DOMRQHJXG653FHIZDOOJ2GA======/1600.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "messi-recap"
},
    {
  "id": 209,
  "title": "Spain Won the FIFA World Cup: Ferran Torres Fires Spain to Historic Victory Over Argentina",
  "author": "Mio Ristić",
  "date": "July 19, 2026",
  "excerpt": "Spain defeat Argentina 1-0 in extra time to win the 2026 FIFA World Cup, with Ferran Torres scoring the decisive goal.",
  "imageUrl": "https://i.ibb.co/FqWwj6Lv/spain-1400.webp",
  "slug": "spain-world-cup-victory"
},
  {
  "id": 208,
  "title": "Son Heung-Min’s Statement Goal in LAFC’s El Tráfico Rout: A Triumphant Return",
  "author": "Mio Ristić",
  "date": "July 19, 2026",
  "excerpt": "Son Heung-Min breaks his scoring drought with a stunning goal as LAFC dominate rivals LA Galaxy 3-0 in El Tráfico.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2237499046/crop/MM5DCNZUGA5DSNZZHJXG653FHIYDUOJR/GettyImages-2237499046.jpg",
  "slug": "el-traffico-son-return"
},
    {
  "id": 207,
  "title": "Chicago Fire vs Vancouver Whitecaps Postponed as Hazardous Air Quality Delays Robert Lewandowski's MLS Debut",
  "author": "Mio Ristić",
  "date": "July 16, 2026",
  "excerpt": "Thursday’s highly anticipated match between Chicago Fire and Vancouver Whitecaps has been postponed due to hazardous air quality.",
  "imageUrl": "https://i.ibb.co/xSpmFW5m/im-45660188.avif",
  "slug": "chicago-fire-match-postponed"
},
    {
  "id": 204,
  "title": "Top 10 Most Interesting Summer Transfers in MLS (as of July 13, 2026)",
  "author": "Mio Ristić",
  "date": "July 13, 2026",
  "excerpt": "From global superstars like Griezmann and Lewandowski to smart value signings — here are the 10 most interesting MLS transfers so far this summer.",
  "imageUrl": "https://i.ibb.co/0p04zs5V/dc2772d1-orlando-city-antoine-griezmann.avif",
  "slug": "top-10-mls-transfers-2026"
},
    {
  "id": 203,
  "title": "Benjamin Cremaschi’s Move to Parma Made Permanent: The Full Story of the American Midfielder’s European Journey",
  "author": "Mio Ristić",
  "date": "July 13, 2026",
  "excerpt": "Parma have triggered the €4 million buy option to make Benjamin Cremaschi’s move from Inter Miami permanent. The young American midfielder heads to Serie A for a fresh start.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx-OyYFOezlJ99SwImyDlE2hrcELC06dVliqAIp20QYleTdBhmwUWhCH51&s=10",
  "slug": "cremaschi-parma-permanent"
},
    {
  "id": 202,
  "title": "Antoine Griezmann Officially Arrives in Orlando: Goal and Assist in Debut as Lions Crush Tampa Bay 6-0",
  "author": "Mio Ristić",
  "date": "July 9, 2026",
  "excerpt": "Antoine Griezmann scores and assists in his Orlando City debut as the Lions thrash Tampa Bay Rowdies 6-0 in a friendly at Inter&Co Stadium.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2284675878/crop/MM5DGNRQGA5DEMBSGU5G433XMU5DAORYGU======/GettyImages-2284675878.jpg",
  "slug": "griezmann-orlando-debut"
},
    {
  "id": 201,
  "title": "Messi's Argentina Advance to World Cup Semifinals After Extra-Time Win Over Switzerland",
  "author": "Mio Ristić",
  "date": "July 12, 2026",
  "excerpt": "Argentina defeat Switzerland 3-1 in extra time to reach the 2026 World Cup semifinals. Messi breaks another assist record as La Albiceleste set up a clash with England.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2285704047/crop/MM5DIOBTGI5DENZRHA5G433XMU5DAORTGA======/GettyImages-2285704047.jpg",
  "slug": "messi-argentina-semifinals-switzerland"
},
    {
  "id": 200,
  "title": "Etihad Park: How New York City FC’s Long-Awaited Soccer-Specific Stadium Is Finally Taking Shape",
  "author": "Mio Ristić",
  "date": "July 7, 2026",
  "excerpt": "Construction of Etihad Park in Willets Point, Queens is advancing rapidly. Here’s the latest update on New York City FC’s future home as of July 2026.",
  "imageUrl": "https://i.ibb.co/Ld5X8fm7/im-52639548.avif",
  "slug": "etihad-park-construction-update"
},
    {
  "id": 199,
  "title": "A Night of Regression: How the USMNT Fell Well Short Against a Superior Belgium Side",
  "author": "Mio Ristić",
  "date": "July 6, 2026",
  "excerpt": "The United States suffered a disappointing 4-1 defeat to Belgium in the Round of 16. Despite an early response, defensive lapses and individual errors proved costly in a sobering night for the co-hosts.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2284972795/crop/MM5DGMBQGA5DCNRYHA5G433XMU5DAORRG42Q====/GettyImages-2284972795.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "usmnt-regression-belgium"
},
    {
  "id": 198,
  "title": "FIFA’s Shocking Decision to Let Balogun Play vs Belgium Ignites Major Controversy at World Cup 2026",
  "author": "Mio Ristić",
  "date": "July 5, 2026",
  "excerpt": "FIFA has allowed Folarin Balogun to play against Belgium despite receiving a red card vs Bosnia. The Royal Belgian FA has issued a strong statement, sparking widespread controversy.",
  "imageUrl": "https://assets.goal.com/images/v3/blt68d4a08caa1ea2fa/crop/MM5DENRSGQ5DCNBXGY5G433XMU5DAORWGQ3A====/GettyImages-2240353608.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "fifa-balogun-controversy-belgium"
},
    {
  "id": 196,
  "title": "Canada’s World Cup Dream Ends, But a New Era Has Already Begun",
  "author": "Mio Ristić",
  "date": "July 5, 2026",
  "excerpt": "Canada’s historic run at the 2026 World Cup ends in the Round of 16 against Morocco. Despite the defeat, the team leaves with pride and a clear path forward for 2030.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2280851139/crop/MM5DEMRXGI5DCMRXHA5G433XMU5DGNBXHI2TGMI=/GettyImages-2280851139.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "canada-world-cup-exit-round-of-16"
},
    {
  "id": 195,
  "title": "USMNT Advance to World Cup Round of 16 with 2-0 Win Over Bosnia and Herzegovina – Balogun Shines Before Controversial Red Card",
  "author": "Mio Ristić",
  "date": "July 2, 2026",
  "excerpt": "The United States defeated Bosnia and Herzegovina 2-0 to advance to the Round of 16. Folarin Balogun scored but was controversially sent off, while Malik Tillman sealed the win with a stunning free-kick.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2284249560/crop/MM5DINJSGI5DENJUGQ5G433XMU5DAORSGM3A====/GettyImages-2284249560.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-advance-to-round-of-16-bosnia"
},
    {
  "id": 194,
  "title": "Robert Lewandowski Agrees to Join Chicago Fire: One of MLS’s Biggest Signings in History",
  "author": "Mio Ristić",
  "date": "June 29, 2026",
  "excerpt": "Polish superstar Robert Lewandowski has agreed to join Chicago Fire on a two-year contract. One of the biggest transfers in MLS history is nearly complete.",
  "imageUrl": "https://assets.goal.com/images/v3/blt4e611d016b7d111f/crop/MM5DKOJUHIZTGNB2NZXXOZJ2GA5DGMI=/gettyimages-2255221090-594x594.jpg?auto=webp&format=pjpg&width=1080&quality=60",
  "slug": "robert-lewandowski-chicago-fire"
},
    {
  "id": 193,
  "title": "USMNT vs Bosnia and Herzegovina: A Golden Opportunity, But No Room for Complacency",
  "author": "Mio Ristić",
  "date": "June 29, 2026",
  "excerpt": "With first place secured in Group D, the United States face Bosnia and Herzegovina in the Round of 32. A favorable matchup, but Pochettino warns against complacency as the knockout stage begins.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2283365405/crop/MM5DINRWGY5DENRSGU5G433XMU5DAORSGQZQ====/GettyImages-2283365405.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "usmnt-vs-bosnia-herzegovina-round-of-32"
},
    {
  "id": 192,
  "title": "Pochettino’s Future at the USMNT: Why U.S. Soccer Made Its Move Early",
  "author": "Mio Ristić",
  "date": "June 28, 2026",
  "excerpt": "U.S. Soccer has offered Mauricio Pochettino a contract extension through the 2030 World Cup. The timing of the offer reflects both the federation’s ambitions and the Argentine’s strong start with the team.",
  "imageUrl": "https://assets.goal.com/images/v3/bltdf32edd9113f7080/crop/MM5DGOJQGY5DEMJZG45G433XMU5DAORSGAZQ====/GettyImages-2280211150.jpg?auto=webp&format=pjpg&width=1080&quality=60",
  "slug": "pochettino-contract-extension-2030"
},
    {
  "id": 191,
  "title": "USMNT Fall to Türkiye 3-2 in Group Finale But Finish Top of Group D",
  "author": "Mio Ristić",
  "date": "June 25, 2026",
  "excerpt": "Despite a 3-2 loss to Türkiye, the USMNT topped Group D with six points. Pulisic returned from injury, Berhalter impressed, but defensive depth remains a concern heading into the knockout rounds.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2283360510/crop/MM5DCNZSGA5DSNRYHJXG653FHIYDUNBR/GettyImages-2283360510.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "usmnt-fall-to-turkiye-group-finale"
},
     {
  "id": 190,
  "title": "USMNT vs Türkiye: Playing for Pride, Momentum and a Perfect Group Stage",
  "author": "Mio Ristić",
  "date": "June 25, 2026",
  "excerpt": "With first place already secured, the USMNT face Türkiye in their final group stage match. Pochettino plans rotation but demands intensity as they aim for a perfect record.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHG58xIJA464ZXYwF1YUDzSKe11IXvZX2m4DdIAEjFgA&s=10",
  "slug": "usmnt-vs-turkiye-group-stage-finale"
},
    {
  "id": 189,
  "title": "Is Christian Pulisic Heading Back to MLS? NYCFC Interested, Milan Say “Not for Sale”",
  "author": "Mio Ristić",
  "date": "June 25, 2026",
  "excerpt": "New York City FC have shown interest in bringing Christian Pulisic back to MLS after the 2026 World Cup, but AC Milan have made it clear that the American star is not for sale at the moment.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2281625986/crop/MM5DEMJXGA5DCMRSGE5G433XMU5DAORRGAZQ====/GettyImages-2281625986.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "pulisic-nycfc-interest"
},
    {
  "id": 187,
  "title": "Sporting Kansas City Sign Experienced Bosnian Left Back Emir Karić — But Is It Enough?",
  "author": "Mio Ristić",
  "date": "June 24, 2026",
  "excerpt": "Sporting KC have signed 29-year-old Bosnian left back Emir Karić from Sturm Graz. A sensible, experienced reinforcement — but will it be enough to fix SKC’s bigger problems?",
  "imageUrl": "https://i.ibb.co/XZc4whwT/2025-08-28-T205307-Z-2122236778-RC27-FGAVCAME-RTRMADP-3-SOCCER-CHAMPIONS-STU-BOD.jpg",
  "slug": "sporting-kc-sign-bosnian-left-back-emir-karic"
},
    {
  "id": 186,
  "title": "How Miguel Almirón’s Red Card Backfired — Paraguay Stun Turkey and Clear Path for USMNT",
  "author": "Mio Ristić",
  "date": "June 20, 2026",
  "excerpt": "Miguel Almirón was sent off in controversial fashion, but Paraguay produced a heroic 1-0 win over Turkey. Big result opens clear path for USMNT in Group D.",
  "imageUrl": "https://i.ibb.co/qqjbKM9/gettyimages-2282439188-612x612-1.jpg",
  "slug": "paraguay-stun-turkey-almiron-red-card"
},
    {
  "id": 185,
  "title": "USMNT vs Australia: A Statement Win, Then a Real Test of Ambition",
  "author": "Mio Ristić",
  "date": "June 19, 2026",
  "excerpt": "After the dominant 4-1 win over Paraguay, the USMNT faces a much tougher test against Australia in Seattle. Full preview and analysis from Lumen Field.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2282396883/crop/MM5DINRXG45DENRTGE5G433XMU5DAORSGQ2A====/GettyImages-2282396883.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-statement-win-australia-seattle"
},
    {
  "id": 184,
  "title": "USMNT vs Australia: A Statement Win, Then a Real Test of Ambition",
  "author": "Mio Ristić",
  "date": "June 19, 2026",
  "excerpt": "After the dominant 4-1 win over Paraguay, the USMNT faces a much tougher test against Australia in Seattle. Preview, stakes, and what a win would mean for Group D.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2269402545/crop/MM5DIOBRGY5DENZQHE5G433XMU5DAORRG44Q====/GettyImages-2269402545.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-vs-australia-seattle"
},
    {
  "id": 183,
  "title": "Petar Musa Makes FC Dallas History — First Active Player to Score at a World Cup",
  "author": "Mio Ristić",
  "date": "June 18, 2026",
  "excerpt": "FC Dallas striker Petar Musa became the first active player in club history to score a goal at a FIFA World Cup, netting a stunning volley against England in a 4-2 defeat at Dallas Stadium.",
  "imageUrl": "https://i.ibb.co/0p4QDPj9/petar-musa.jpg",
  "slug": "petar-musa-fc-dallas-world-cup-goal"
},
    {
  "id": 182,
  "title": "Australia’s Shock Win Sends a Clear Warning to the USMNT",
  "author": "Mio Ristić",
  "date": "June 14, 2026",
  "excerpt": "Australia’s surprise victory over Turkey has made Group D much more complicated for the United States. What the USMNT must learn before their crucial match on June 19.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQITnpzO9KfF_PkVXTCN0YiJJwGUpuLPV2mV7yMWvSBWSEWgHKz3d-n6sM&s=10",
  "slug": "australia-shock-win-warning-usmnt"
},
    {
  "id": 180,
  "title": "USMNT Deliver the Statement They’ve Been Waiting For",
  "author": "Mio Ristić",
  "date": "June 13, 2026",
  "excerpt": "The United States produced their most dominant World Cup opening performance in years with a convincing 4-1 win over Paraguay. A statement result that showed the USMNT finally looked like they belonged on the biggest stage.",
  "imageUrl": "https://i.ibb.co/202b5vLP/usmnt.png",
  "slug": "usmnt-deliver-the-statement-theyve-been-waiting-for"
},
    {
  "id": 179,
  "title": "USMNT: Is This the Moment History Finally Arrives?",
  "author": "Mio Ristić",
  "date": "June 11, 2026",
  "excerpt": "With the 2026 World Cup on home soil, the United States Men’s National Team faces its biggest opportunity in decades. A deep dive into the squad, the favorable group stage, and what success would look like under Mauricio Pochettino.",
  "imageUrl": "https://assets.goal.com/images/v3/blt40b9a6a88c288b52/crop/MM5DEMZTGA5DCMZRGE5G433XMU5DAORSGMZQ====/GettyImages-2268813440.jpg",
  "slug": "usmnt-is-this-the-moment-history-finally-arrives"
},
    {
  "id": 178,
  "title": "2026 World Cup Power Rankings: USMNT Enter Tournament Ranked No. 17",
  "author": "Mio Ristić",
  "date": "June 10, 2026",
  "excerpt": "The latest 2026 World Cup Power Rankings place the USMNT at No.17 — the highest-ranked host nation in modern history. Full top 10 and analysis of USA, Mexico and Canada.",
  "imageUrl": "https://i.ibb.co/9m39nVB1/images-voltax-Media-Library-mmsport-si-01ktccszn19tx200d8ag.webp",
  "slug": "fifa-rang-list"
},
    {
  "id": 177,
  "title": "USMNT Establish World Cup Base at Great Park in Orange County Ahead of 2026",
  "author": "Mio Ristić",
  "date": "June 9, 2026",
  "excerpt": "The United States Men's National Team has officially set up its 2026 FIFA World Cup base at Great Park in Orange County, creating a high-performance training hub ahead of the tournament under Mauricio Pochettino.",
  "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Championship_Soccer_Stadium_NW_View_2024-08-03.jpg/1280px-Championship_Soccer_Stadium_NW_View_2024-08-03.jpg",
  "slug": "usmnt-camp"
},
    {
  "id": 176,
  "title": "USMNT Fall to Germany in Final World Cup Send-Off, But Deliver Plenty of Reasons for Optimism",
  "author": "Mio Ristić",
  "date": "June 6, 2026",
  "excerpt": "The USMNT closed out World Cup preparations with a competitive 2-1 loss to Germany, as Antonee Robinson’s stunning equalizer highlighted an encouraging performance ahead of the tournament.",
  "imageUrl": "https://assets.goal.com/images/v3/bltf6b8614c13a32667/crop/MM5DINZUGA5DENRWGY5G433XMU5DAORSGQ3Q====/GettyImages-2280213323.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "usmnt-germany-world-cup-send-off"
},
    {
  "id": 175,
  "title": "MLS Sets New Record with 44 Players on 2026 World Cup Rosters",
  "author": "Mio Ristić",
  "date": "June 2, 2026",
  "excerpt": "A record 44 MLS players from 21 clubs and 17 nations have been called up for the 2026 FIFA World Cup, marking the league’s biggest global presence in history.",
  "imageUrl": "https://assets.goal.com/images/v3/bltad06137e831f623c/Lionel%20Messi%20Argentina.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mls-44-players-world-cup-2026"
},
    {
  "id": 174,
  "title": "USMNT Builds World Cup Momentum With Bounce-Back 3-2 Win Over Senegal",
  "author": "Mio Ristić",
  "date": "May 31, 2026",
  "excerpt": "Christian Pulisic ended his scoring drought, Ricardo Pepi impressed, and Folarin Balogun scored the winner as the USMNT came from behind to defeat Senegal 3-2 ahead of the 2026 FIFA World Cup.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2279124591/crop/MM5DGMZTG45DCOBXG45G433XMU5DAORRGY4Q====/GettyImages-2279124591.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "usmnt-senegal-world-cup-momentum"
},
    {
  "id": 173,
  "title": "Philadelphia Union Fire Bradley Carnell One Season After Winning Supporters’ Shield",
  "author": "Mio Ristić",
  "date": "May 27, 2026",
  "excerpt": "Philadelphia Union have fired Bradley Carnell just one season after winning the Supporters’ Shield, with the club bottom of the MLS table amid a disastrous 2026 campaign.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2248141870/crop/MM5DENRWGA5DCNBZGY5G433XMU5DAORRGM4A====/GettyImages-2248141870.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "philadelphia-union-bradley-carnell"
},
    {
  "id": 172,
  "title": "MLS 2026 Midseason Recap: The Good, The Bad & The Chaos",
  "author": "Mio Ristić",
  "date": "May 27, 2026",
  "excerpt": "Nashville SC lead the Supporters’ Shield race while San Jose surprise, LA Galaxy disappoint, and coaching chaos once again defines a dramatic MLS season before the World Cup break.",
  "imageUrl": "https://i.ibb.co/qYywgPzP/nashville-sc-vs-dc-united-prediction-2026-05-09.webp",
  "slug": "mls-2026-midseason-recap"
},
    {
  "id": 171,
  "title": "Pochettino Names Final 26-Man USMNT Roster for 2026 World Cup",
  "author": "Mio Ristić",
  "date": "May 26, 2026",
  "excerpt": "Mauricio Pochettino officially unveiled the United States Men’s National Team squad for the 2026 FIFA World Cup as the Americans prepare for the tournament on home soil with heightened expectations.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2269402545/crop/MM5DIOBRGY5DENZQHE5G433XMU5DAORRG44Q====/GettyImages-2269402545.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-world-cup-roster"
},
    {
  "id": 170,
  "title": "Jesse Marsch Calls 11 MLS Players to Canada’s Pre-World Cup Training Camp",
  "author": "Mio Ristić",
  "date": "May 26, 2026",
  "excerpt": "Canada head coach Jesse Marsch selected 11 MLS players in a 32-man preliminary squad ahead of the 2026 FIFA World Cup as the co-host nation begins final preparations.",
  "imageUrl": "https://i.ibb.co/DPKbdcTr/20221117-1668705421-556.jpg",
  "slug": "canada"
},
    {
  "id": 168,
  "title": "MLS Matchday 15 Recap: Nashville Tightens Grip on Top Spot, Miami-Philadelphia Chaos, Zaha’s Farewell",
  "author": "Mio Ristić",
  "date": "May 25, 2026",
  "excerpt": "MLS Matchday 15 wrapped up the first half of the 2026 season with Nashville SC staying atop the standings, Inter Miami and Philadelphia Union producing a 10-goal thriller, and Wilfried Zaha making his final Charlotte FC appearance before the World Cup break.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2202723392/crop/MM5DIOBZGI5DENZVGI5G433XMU5DAORSGI======/GettyImages-2202723392.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mls-matchday-15-recap"
},
    {
  "id": 167,
  "title": "Wilfried Zaha Plays Final Game for Charlotte FC as Loan Spell Ends",
  "author": "Mio Ristić",
  "date": "May 24, 2026",
  "excerpt": "Wilfried Zaha officially announced his departure from Charlotte FC after an 18-month MLS spell that included 13 goals, 14 assists, and a major role in the club’s rise into playoff contention.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2204351245/crop/MM5DGNZVHA5DEMJRGQ5G433XMU5DAORRHE3A====/GettyImages-2204351245.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "wilfried-zaha-charlotte-fc-departure"
},
    {
  "id": 166,
  "title": "Brazil Finds Its World Cup Home in New Jersey: Why the Seleção Chose Red Bull’s $100 Million Facility",
  "author": "Mio Ristić",
  "date": "May 22, 2026",
  "excerpt": "Brazil officially selected the RWJBarnabas Health Red Bulls Performance Center in New Jersey as its headquarters for the 2026 FIFA World Cup, choosing the new $100 million facility for its elite infrastructure and strategic East Coast location.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2246918650/crop/MM5DIOJTHE5DENZXHA5G433XMU5DAORTGAYQ====/GettyImages-2246918650.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "brazil-world-cup-base"
},
    {
  "id": 165,
  "title": "Two MLS Clubs Hit the Reset Button: Columbus and Austin Clean House Amid Dismal Starts",
  "author": "Mio Ristić",
  "date": "May 18, 2026",
  "excerpt": "Columbus Crew and Austin FC both made major leadership changes before the 2026 World Cup break, firing coaches and reshaping their futures after disappointing starts to the MLS season.",
  "imageUrl": "https://i.ibb.co/Zzy56Nwr/Untitled-design-6.png",
  "slug": "mls-coaching-changes-2026"
},
    {
  "id": 164,
  "title": "MLS Matchday 14 Recap: Chaos Before the Curtain Falls – Sarver’s Legend, Messi’s Nu Breakthrough & More",
  "author": "Mio Ristić",
  "date": "May 18, 2026",
  "excerpt": "MLS Matchday 14 delivered pure chaos before the World Cup break: Sam Sarver’s unforgettable celebration, Messi’s first victory at Nu Stadium, FC Cincinnati’s 98th-minute madness and a coaching change in Columbus.",
  "imageUrl": "https://assets.goal.com/images/v3/blt98069fadcc2b1e00/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-05-17T192244.735.png?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mls-matchday-14-2026"
},

    {
  "id": 162,
  "title": "Gabriel Pec Runs Riot as Galaxy Stun Seattle and Climb Into Western Conference Playoff Spots",
  "author": "Mio Ristić",
  "date": "May 14, 2026",
  "excerpt": "Gabriel Pec starred with a goal and an assist as LA Galaxy stunned Seattle Sounders 2-0 at Lumen Field, ending Seattle’s unbeaten run and boosting Galaxy’s playoff hopes.",
  "imageUrl": "https://ca-times.brightspotcdn.com/dims4/default/5324370/2147483647/strip/false/crop/7754x5169+0+0/resize/1486x991!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2Fef%2F48%2F37ba8e174430bbc5ac147024a175%2F2264835118.jpg",
  "slug": "gabriel-pec-galaxy-seattle-2026"
},
    {
  "id": 161,
  "title": "Hudson River Derby Delivers Another Classic as Red Bulls and NYCFC Split the Points in Fiery 1-1 Draw",
  "author": "Mio Ristić",
  "date": "May 17, 2026",
  "excerpt": "The Hudson River Derby delivered another intense chapter as the New York Red Bulls and NYCFC battled to a dramatic 1-1 draw filled with momentum swings, tactical tension, and playoff implications.",
  "imageUrl": "https://upload.wikimedia.org/wikipedia/en/5/5d/Hudson_River_Derby_Foundation_logo.png",
  "slug": "hudson-river-derby-red-bulls-nycfc-2026"
},
    {
  "id": 160,
  "title": "Matchday 13 Recap: 58 Goals, Messi Magic and a Record Night as the World Cup Break Looms",
  "author": "Mio Ristić",
  "date": "May 17, 2026",
  "excerpt": "MLS Matchday 13 shattered records with 58 goals across 14 matches as Lionel Messi starred for Inter Miami and Julian Hall continued his breakout season.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2276119551/crop/MM5DCNZXGY5DSOJZHJXG653FHIYTGNZWHIZDQMQ=/GettyImages-2276119551.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "mls-matchday-13-2026"
},
    {
  "id": 159,
  "title": "Noah Allen to Olympiacos? The Greek-American Prospect Facing a Defining Career Decision",
  "author": "Mio Ristić",
  "date": "May 14, 2026",
  "excerpt": "Olympiacos are reportedly interested in Inter Miami defender Noah Allen, but a move to Greece may come with major risks for the promising 22-year-old prospect.",
  "imageUrl": "https://cdn1.intermiami.news/uploads/52/2024/10/GettyImages-2148224320-scaled.jpg",
  "slug": "noah-allen-olympiacos"
},
    {
  "id": 158,
  "title": "Julian Hall and the Night MLS History Got a New Face",
  "author": "Mio Ristić",
  "date": "May 14, 2026",
  "excerpt": "Julian Hall became the youngest player in MLS history to score a hat-trick as the 18-year-old New York Red Bulls star delivered a stunning performance against Columbus Crew.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2276124306/crop/MM5DINBVGI5DENJQGQ5G433XMU5DAORSGMZA====/GettyImages-2276124306.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "julian-hall-mls-history"
},
    {
  "id": 157,
  "title": "McDonald’s Park: A New Chapter for Chicago Fire and a Defining Moment for a City",
  "author": "Mio Ristić",
  "date": "May 13, 2026",
  "excerpt": "McDonald’s and Chicago Fire FC announce a historic naming rights partnership for the club’s new $750 million stadium opening in 2028. The deal includes major investment in youth soccer and community programs across Chicago.",
  "imageUrl": "https://i.ibb.co/7xZxRhLp/hero-rendering-5-Ce-Ln-RX9s.jpg",
  "slug": "mcdonalds-park-chicago-fire",
  "category": "MLS",
  "tags": ["McDonald’s Park", "Chicago Fire FC", "MLS Stadium", "The 78", "Youth Soccer", "P.L.A.Y.S. Program"],
  "readTime": "6 min"
},
    {
  "id": 156,
  "title": "The James Rodríguez Experiment in Minnesota Ends After Just Four Games: What Went Wrong?",
  "author": "Mio Ristić",
  "date": "May 11, 2026",
  "excerpt": "James Rodríguez’s short-lived Minnesota United spell is already coming to an end after just four MLS appearances, raising questions about fitness, tactical fit, and the realities of late-career superstar signings.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2266866585/crop/MM5DEOBYGA5DCNRSGA5G433XMU5DINBUHIYTANA=/GettyImages-2266866585.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "james-rodriguez-minnesota-experiment"
},
{
  "id": 155,
  "title": "USMNT Hit by Injury Concerns as Cardoso Faces Surgery and Pulisic Misses Key Milan Match",
  "author": "Mio Ristić",
  "date": "May 11, 2026",
  "excerpt": "Johnny Cardoso is expected to miss the 2026 World Cup after ankle surgery, while Christian Pulisic deals with a precautionary injury concern ahead of the tournament.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2270965566/crop/MM5DEMRYGA5DCMRYGM5G433XMU5DAORWHA======/GettyImages-2270965566.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-injury-concerns"
},
    {
  "id": 154,
  "title": "Messi Makes History Again, Portland Explodes & James Delivers: What We Learned from MLS Matchday 12",
  "author": "Mio Ristić",
  "date": "May 11, 2026",
  "excerpt": "Lionel Messi broke another MLS record, Portland Timbers demolished Sporting Kansas City 6-0, and James Rodríguez reminded everyone of his enduring quality in a dramatic MLS Matchday 12.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2266866579/crop/MM5DGNRQGA5DEMBSGU5G433XMU5DAORSGMYQ====/GettyImages-2266866579.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mls-matchday-12-2026"
},
   
    {
  "id": 153,
  "title": "Matchday 12 Opens With a Statement: Messi Produces Goal + Two Assists as Inter Miami Cruises Past Toronto 4-2",
  "author": "Mio Ristić",
  "date": "May 10, 2026",
  "excerpt": "Lionel Messi delivered a goal and two assists as Inter Miami opened Matchday 12 with a dominant 4-2 victory over Toronto FC. A statement performance from the defending champions.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2275337445/crop/MM5DKMBQGQ5DEOBRGU5G433XMU5DAORSGYYQ====/GettyImages-2275337445.jpg",
  "slug": "matchday-12-inter-miami-toronto",
  "category": "MLS",
  "tags": ["Inter Miami", "Toronto FC", "Lionel Messi", "Matchday 12", "MLS 2026", "Rodrigo De Paul", "Luis Suárez"],
  "readTime": "5 min"
},
    {
  "id": 152,
  "title": "Casemiro to Inter Miami? The High-Stakes Gamble That Could Define Messi’s Final Chapter",
  "author": "Mio Ristić",
  "date": "May 9, 2026",
  "excerpt": "With Casemiro expected to leave Manchester United as a free agent, Inter Miami has emerged as the clear frontrunner. We analyze what the Brazilian midfielder would bring and the significant risks involved.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2264815577/crop/MM5DGMZWGA5DCOBZGA5G433XMU5DINZZHIYTENQ=/GettyImages-2264815577.jpg",
  "slug": "casemiro-inter-miami",
  "category": "Transfer News",
  "tags": ["Casemiro", "Inter Miami", "Lionel Messi", "Transfer News", "MLS", "Manchester United", "Javier Mascherano"],
  "readTime": "6 min"
},
    {
  "id": 151,
  "title": "No Americans in the Champions League Final: Johnny Cardoso’s Dream Ends in London",
  "author": "Mio Ristić",
  "date": "May 6, 2026",
  "excerpt": "Johnny Cardoso came off the bench but couldn’t inspire Atlético Madrid as Arsenal advanced to the 2026 Champions League final. No American will feature in the showpiece match.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2249006353/crop/MM5DGNJQGA5DCOJWHE5G433XMU5DAORRHAZA====/GettyImages-2249006353.jpg",
  "slug": "no-americans-champions-league-final-2026",
  "category": "Champions League",
  "tags": ["Johnny Cardoso", "Arsenal", "Atlético Madrid", "Champions League", "USMNT", "Christian Pulisic"],
  "readTime": "5 min"
},
    {
  "id": 150,
  "title": "Orlando’s Miracle, Cincinnati’s Chaos and the Loons’ Aerial Assault: What We Learned from MLS Matchday 11",
  "author": "Mio Ristić",
  "date": "May 4, 2026",
  "excerpt": "Ojeda’s historic hat-trick comeback, Evander’s heroics with 10 men, Minnesota’s set-piece masterclass and more from a chaotic Matchday 11 in MLS.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2274230605/crop/MM5DIMRUGY5DEMZYHE5G433XMU5DAORUGI3A====/GettyImages-2274230605.jpg",
  "slug": "mls-matchday-11-2026",
  "category": "MLS",
  "tags": ["Matchday 11", "Orlando City", "Inter Miami", "FC Cincinnati", "Martín Ojeda", "Florida Derby"]
},
    {
  "id": 149,
  "title": "Martín Ojeda’s Masterpiece: One Night in Miami That No One Will Forget",
  "author": "Mio Ristić",
  "date": "May 3, 2026",
  "excerpt": "Martín Ojeda delivered a hat-trick for the ages as Orlando City came back from 3-0 down to stun Inter Miami 4-3 at Nu Stadium in one of the most dramatic Florida Derbies in recent memory.",
  "imageUrl": "https://assets.goal.com/images/v3/blt46944697bc863c53/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-05-02T211526.574.png",
  "slug": "martin-ojeda-masterpiece-miami-2026"
},
    {
  "id": 148,
  "title": "Matchday 11 Preview: Serious Battle for the Top of the Table and the Golden Boot",
  "author": "Mio Ristić",
  "date": "May 2, 2026",
  "excerpt": "The Golden Boot race is heating up as Sam Surridge and Petar Musa lead the way with 9 goals each. Full preview of Matchday 11 including the Florida Derby and more key games.",
  "imageUrl": "https://i.ibb.co/G34vz80S/mday-11.png",
  "slug": "matchday-11-preview"
},
    {
  "id": 147,
  "title": "Johnny Cardoso Writes His Name Into American Soccer History with Composed Champions League Semifinal Debut",
  "author": "Mio Ristić",
  "date": "April 30, 2026",
  "excerpt": "24-year-old American midfielder Johnny Cardoso started in the Champions League semifinals for Atlético Madrid and delivered a mature performance against Arsenal, becoming only the third American to start at this stage.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2249616690/crop/MM5DENJTGQ5DCNBSGU5G433XMU5DAORRGMZA====/GettyImages-2249616690.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "johnny-cardoso-champions-league-semifinal-2026"
},
    {
  "id": 146,
  "title": "Timo Werner, Player of the Month: The Signing That Changed Everything for San Jose",
  "author": "Mio Ristić",
  "date": "April 30, 2026",
  "excerpt": "Timo Werner named MLS Player of the Month for April after an outstanding month with 4 goals and 3 assists, leading San Jose Earthquakes to a historic 5-0-0 record and the top of the Western Conference.",
  "imageUrl": "https://assets.goal.com/images/v3/blte8f463fafee800c1/1600.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "timo-werner-player-of-the-month-2026"
},
    {
  "id": 145,
  "title": "LAFC Dramatically Defeat Toluca 2-1 in First Leg of 2026 Concacaf Champions Cup Semifinals",
  "author": "Mio Ristić",
  "date": "April 30, 2026",
  "excerpt": "Nkosi Tafari scores a dramatic stoppage-time winner assisted by Son Heung-min as LAFC take a narrow 2-1 lead over Toluca in the CCC semifinals first leg.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2183798831/crop/MM5DGMZUGQ5DCOBYGE5G433XMU5DQMRVHI3TS===/GettyImages-2183798831.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "lafc-toluca-concacaf-semifinal-2026"
},
    {
  "id": 144,
  "title": "US Open Cup Round of 16 2026: NYCFC Finally Beat Red Bulls, Colorado Derby Drama",
  "author": "Mio Ristić",
  "date": "April 30, 2026",
  "excerpt": "NYCFC secure historic first knockout win over Red Bulls, Colorado Rapids survive local derby on penalties, Orlando City win thriller – full recap from US Open Cup Round of 16.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-1705295975/crop/MM5DGNRXG45DEMBWHA5G433XMU5DAORTGM2A====/GettyImages-1705295975.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "us-open-cup-round-of-16-2026"
},
    {
  "id": 143,
  "title": "Vancouver Whitecaps Urge Local Buyers to Step Forward as Relocation Speculation Intensifies",
  "author": "Mio Ristić",
  "date": "April 28, 2026",
  "excerpt": "Vancouver Whitecaps issue public statement calling for local investors amid growing speculation of a possible relocation, with Las Vegas emerging as the leading candidate.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2271203741/crop/MM5DEMJXGE5DCMRSGE5G433XMU5DCNBSHIZTGNA=/GettyImages-2271203741.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "vancouver-whitecaps-ownership-statement"
},
    {
  "id": 141,
  "title": "MLS Matchday 10 2026: Vancouver’s Ruthless Recruitment, Turner’s Second Coming and the League’s Emerging Truths",
  "author": "Mio Ristić",
  "date": "April 28, 2026",
  "excerpt": "Vancouver’s elite recruitment, Matt Turner’s resurgence, Max Arfsten’s evolution, and more key takeaways from a revealing Matchday 10 in the 2026 MLS season.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2273145374/crop/MM5DIMJXHE5DEMZVGE5G433XMU5DAORSGE4A====/GettyImages-2273145374.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "mls-matchday-10-2026"
},
    {
  "id": 140,
  "title": "Chicago Fire Cool on Lewandowski as Cuypers Surge Reshapes Their Summer Plans",
  "author": "Mio Ristić",
  "date": "April 26, 2026",
  "excerpt": "Chicago Fire have cooled their interest in Robert Lewandowski after a strong start from Hugo Cuypers. The Polish striker's form has dipped, and the Fire are looking toward a more sustainable long-term project.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2229420776/crop/MM5DENZZGY5DCNJXGM5G433XMU5DAORRGQ3A====/GettyImages-2229420776.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "chicago-fire-cool-on-lewandowski"
},
    {
  "id": 139,
  "title": "Still No Magic at Nu Stadium: Messi and Suárez Draw a Blank as Inter Miami Fail to Win at Home Again",
  "author": "Mio Ristić",
  "date": "April 26, 2026",
  "excerpt": "Inter Miami remain winless at their new Nu Stadium after a frustrating 1-1 draw with New England Revolution. Despite 1,500 career goals between them, Messi and Suárez couldn't find the spark.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2273149300/crop/MM5DENBWGQ5DCMZYGY5G433XMU5DKNRRHIYTIMA=/GettyImages-2273149300.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "still-no-magic-nu-stadium"
},
    {
  "id": 138,
  "title": "The Red Bulls’ $100 Million Statement: A New Performance Center That Could Reshape Their Future",
  "author": "Mio Ristić",
  "date": "April 25, 2026",
  "excerpt": "Red Bull officially opens their massive new RWJBarnabas Health Performance Center – an 80-acre, $100M+ state-of-the-art facility designed to transform player development.",
  "imageUrl": "https://i.postimg.cc/NfSk5KFy/zuetffftdtclzxthyw87.webp",
  "slug": "red-bulls-new-performance-center"
},
    {
  "id": 137,
  "title": "Midweek Madness: Goalkeeper Goals, De Paul & Suárez Magic, and San Jose’s Unstoppable Rise – MLS Matchday 9",
  "author": "Mio Ristić",
  "date": "April 24, 2026",
  "excerpt": "43 goals across 11 games, Luka Gavran scores a 96th-minute header, De Paul and Suárez shine for Inter Miami, two 4-4 thrillers and San Jose continue their dream run at the top of the table.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2270923706/crop/MM5DGOBSGI5DEMJVGA5G433XMU5DAORTGEYA====/GettyImages-2270923706.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "mls-matchday-9-2026"
},
    {
  "id": 136,
  "title": "MLS Matchday 8 2026: Messi Magic in Denver, San Jose Shocks LAFC 4-1 and 56 Goals Across the League",
  "author": "Mio Ristić",
  "date": "April 20, 2026",
  "excerpt": "Messi scores twice to secure a 3-2 comeback win for Inter Miami in Denver, San Jose Earthquakes stun LAFC 4-1 at BMO Stadium, and 56 goals were scored across a chaotic Matchday 8.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2271966216/crop/MM5DEMBQGA5DCMJSGU5G433XMU5DAORWHE3A====/GettyImages-2271966216.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "mls-matchday-8-2026"
},
    {
  "id": 135,
  "title": "The Messi Question: Why Argentina’s Greatest Still Hasn’t Decided on the 2026 World Cup",
  "author": "Mio Ristić",
  "date": "April 16, 2026",
  "excerpt": "With the 2026 World Cup just months away, Lionel Messi has still not confirmed whether he will participate. Scaloni gives him full freedom as the biggest question looms over Argentina.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2268176070/crop/MM5DGNBSGQ5DCOJSGY5G433XMU5DGORQ/GettyImages-2268176070.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "messi-2026-world-cup-decision"
},
    {
  "id": 134,
  "title": "US Open Cup Round of 32 2026: Multiple Upsets as Four MLS Teams Eliminated",
  "author": "Mio Ristić",
  "date": "April 16, 2026",
  "excerpt": "One Knoxville SC stuns D.C. United on penalties, Colorado Springs Switchbacks beat Sporting KC 3-0, Louisville City eliminates Austin FC and more. Full recap from the 2026 US Open Cup Round of 32.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-1705295975/crop/MM5DGNRXG45DEMBWHA5G433XMU5DAORTGM2A====/GettyImages-1705295975.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "us-open-cup-round-of-32-2026"
},
    {
  "id": 133,
  "title": "The Sudden Exit: Why Javier Mascherano Left Inter Miami Just Months After Their First MLS Cup",
  "author": "Mio Ristić",
  "date": "April 15, 2026",
  "excerpt": "Javier Mascherano has stepped down as head coach of Inter Miami CF just four months after winning the club's first MLS Cup title. Full story, context and what it means for Messi and the Herons.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2215792362/crop/MM5DGNZQHA5DEMBYGY5G433XMU5DAORRHEZQ====/GettyImages-2215792362.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "mascherano-leaves-inter-miami"
},
    {
  "id": 132,
  "title": "MLS Matchday 7 2026: Portland Ends LAFC’s Unbeaten Run, Colorado Thrash Houston 6-2, Red Bulls Youth Shine in Miami",
  "author": "Mio Ristić",
  "date": "April 13, 2026",
  "excerpt": "Full recap from Matchday 7: Portland beat LAFC 2-1, Colorado won 6-2 against Houston, and New York Red Bulls earned a point in Miami with young talents leading the way. Key results, standings and takeaways.",
  "imageUrl": "https://i.ibb.co/60w8D5L3/01kp2p36s2sbzft3tvfe.jpg",
  "slug": "mls-matchday-7-2026"
},
    {
  "id": 131,
  "title": "Neymar to FC Cincinnati? Preliminary Talks Underway as MLS Rumors Heat Up",
  "author": "Mio Ristić",
  "date": "April 11, 2026",
  "excerpt": "The Athletic reports that FC Cincinnati has opened preliminary talks with Neymar Jr.’s camp. Could the Brazilian superstar really be heading to MLS? Full breakdown of the rumor, chances of the move, potential impact and what it would mean for FC Cincinnati.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2202920638/crop/MM5DGMJSGA5DCNZVGU5G433XMU5DEMRUHIYTENY=/GettyImages-2202920638.jpg?auto=webp&format=pjpg&width=1200&quality=80",
  "slug": "neymar-fc-cincinnati"
},
    {
  "id": 130,
  "title": "MLS Matchday 6 2026: Bouanga’s Rampage, Miami’s New Stadium Debut and Orlando’s Nightmare",
  "author": "Mio Ristić",
  "date": "April 07, 2026",
  "excerpt": "Denis Bouanga scores a lightning-fast hat-trick as LAFC crush Orlando City 6-0, Inter Miami open their brand new Nu Stadium with a thrilling 2-2 draw, while Philadelphia Union suffer a sixth consecutive defeat. Full details and key takeaways from Matchday 6.",
  "imageUrl": "https://assets.goal.com/images/v3/blt8209e4c975d96a14/GettyImages-2250417409.jpg",
  "slug": "mls-matchday-6-2026"
},
    {
  "id": 129,
  "title": "Antoine Griezmann to Orlando City: World Cup Winner Agrees MLS Move",
  "author": "Mio Ristić",
  "date": "March 24, 2026",
  "excerpt": "Antoine Griezmann has verbally agreed to join Orlando City SC on a free transfer from Atlético Madrid in July 2026. 2-year contract + option for third year, No. 7 jersey, Orlando trip confirmed. Full details, implications for MLS East and why this could reshape the conference.",
  "imageUrl": "https://assets.goal.com/images/v3/blt2ccb4598094c1547/2.jpg",
  "slug": "griezmann-to-orlando-city-2026"
},
    {
  "id": 128,
  "title": "MLS Matchday 5 2026 Recap: Nashville Explodes 5-0, Charlotte Shatters Records 6-1, LAFC Builds Historic Wall",
  "author": "Mio Ristić",
  "date": "March 24, 2026",
  "excerpt": "Matchday 5 delivered chaos and records: Nashville SC 5-0 Orlando (Surridge hat-trick), Charlotte FC 6-1 NY Red Bulls (club records), LAFC sets MLS record with 450 minutes without conceding. Full results, key moments, comebacks, Messi free-kick and early season takeaways.",
  "imageUrl": "https://assets.goal.com/images/v3/blt0733c3edcfb41a40/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202026-03-22T213603.222.png?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mls-matchday-5-2026"
},
    {
  "id": 127,
  "title": "USMNT March 2026 Roster: Pochettino's Final Call-Ups Before World Cup 2026",
  "author": "Mio Ristić",
  "date": "March 23, 2026",
  "excerpt": "Mauricio Pochettino names 27-player squad for friendlies vs Belgium and Portugal. Gio Reyna returns, Christian Pulisic leads experience, 9 MLS players called up, key absences due to injury (Adams, Dest). Full roster breakdown by position, storylines and World Cup implications.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2237710051/crop/MM5DEMBRGQ5DCMJTGM5G433XMU5DKMBTHIZTE===/GettyImages-2237710051.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-roster-march-2026"
},
    {
  "id": 126,
  "title": "MLS Matchday 4 2026: Vancouver's Record Start, Revs' Historic Rout, Late Drama Everywhere",
  "author": "US11 Analysis",
  "date": "March 16, 2026",
  "excerpt": "Vancouver Whitecaps make MLS history with 6-0 rout and perfect 4-0-0 start (+13 GD), New England Revolution tie club record in 6-1 thrashing of Cincinnati, Petar Musa hat trick rescues Dallas, Hany Mukhtar scores 25,000th MLS goal. Full results, key moments and early-season chaos breakdown.",
  "imageUrl": "https://assets.goal.com/images/v3/blt8209e4c975d96a14/GettyImages-2250417409.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "mls-matchday-4-2026"
},
    {
  "id": 125,
  "title": "Concacaf Champions Cup 2026 Round of 16: MLS Makes History",
  "author": "Mio Ristić",
  "date": "March 10, 2026",
  "excerpt": "Nine MLS teams reach the 2026 Concacaf Champions Cup Round of 16. Full breakdown of matchups, key players, and MLS's bid to challenge Liga MX dominance.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2260983710/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORSGA4Q====/GettyImages-2260983710.jpg",
  "slug": "concacaf-round-16-2026"
},
    {
  "id": 124,
  "title": "MLS Matchday 3 2026: NYCFC’s Bronx Demolition, Messi Magic in Baltimore, Toronto’s Late Winner – Full Results & Analysis",
  "author": "US11 Analysis",
  "date": "March 9, 2026",
  "excerpt": "Three weeks into the 2026 MLS season, Matchday 3 delivered NYCFC crushing Orlando 5-0, Messi leading Inter Miami to victory, and Toronto FC grabbing their first win. Full results, highlights, standings update, and key analysis.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2224902244/crop/MM5DGMBQGA5DCNRYHA5G433XMU5DAORRGY3A====/GettyImages-2224902244.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mls-matchday-3-2026"
},
    {
  "id": 123,
  "title": "Antoine Griezmann to Orlando City: MLS Blockbuster Rumors Hit Pause",
  "author": "US11 Analysis",
  "date": "March 7, 2026",
  "excerpt": "Griezmann's potential move to Orlando City is on hold as Atlético Madrid advances in Copa del Rey. The saga highlights the challenges MLS clubs face in attracting aging European stars mid-season.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2263389556/crop/MM5DEMBRGY5DCMJTGQ5G433XMU5DCMRYHIYTCNQ=/GettyImages-2263389556.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "imagePosition": "top",
  "slug": "griezmann-orlando-city-mls"
},
    {
  "id": 122,
  "title": "MLS Transfers 2026: Toronto FC’s Record-Breaking Josh Sargent Gamble, Data-Driven Signings, and Final Moves Before the Window Closes",
  "author": "US11 Analysis",
  "date": "March 7, 2026",
  "excerpt": "The MLS primary transfer window for 2026 closes on March 26, with Toronto FC’s blockbuster investment in Josh Sargent leading the latest wave of moves.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2175991224/crop/MM5DINBUGI5DENBZHE5G433XMU5DAORSGMYQ====/GettyImages-2175991224.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mls-transfers-2026-mart",
},
    {
  "id": 120,
  "title": "MLS Matchday 2: Messi's Magic Sparks Miami Comeback, Western Teams Dominate Early",
  "author": "Mio Ristić",
  "date": "March 2, 2026",
  "excerpt": "Lionel Messi's brace fueled Inter Miami's dramatic Florida Derby comeback as Western Conference teams continued their dominant early-season form in MLS 2026.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2264292238/crop/MM5DGNBSGA5DCOJSGQ5G433XMU5DAORSHA======/GettyImages-2264292238.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "mls-matchday-2-recap"
},
    {
  "id": 121,
  "title": "MLS 2026 Kicks Off in Spectacular Fashion",
  "author": "Mio Ristić",
  "date": "February 24, 2026",
  "excerpt": "Record crowds, teenage breakthroughs, and early contenders headline a thrilling opening weekend of the 2026 MLS season.",
  "imageUrl": "https://assets.goal.com/images/v3/blt13a6a3cd66e0c26a/GettyImages-2262888870.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "imagePosition": "top",
  "slug": "mls-2026-kicks-off"
},
    {
  "id": 118,
  "title": "MLS is Back: A New Season Begins",
  "author": "Mio Ristić",
  "date": "February 21, 2026",
  "excerpt": "Major League Soccer returns for the 2026 season with growing global momentum, continued star arrivals, and another unpredictable campaign ahead.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-1247752079/crop/MM5DGMBQGA5DCNRYHA5G433XMU5DAORRGU3A====/GettyImages-1247752079.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "imagePosition": "top",
  "slug": "mls-is-back-2026"
},
    {
  "id": 117,
  "title": "Cristiano Ronaldo and Inter Miami: Why a Move to MLS Isn’t So Simple",
  "author": "Mio Ristić",
  "date": "February 9, 2026",
  "excerpt": "Cristiano Ronaldo’s standoff with Al Nassr has sparked speculation about a move to MLS, but high wages, MLS rules, and tactical considerations make a transfer to Inter Miami far from simple.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2167147749/crop/MM5DIOJSHA5DENZXGI5G433XMU5DAORRGM2A====/GettyImages-2167147749.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "imagePosition": "top",
  "slug": "ronaldo-inter-miami-mls"
},
    {
  "id": 116,
  "title": "James Rodríguez joins Minnesota United with World Cup in mind",
  "author": "Mio Ristić",
  "date": "February 6, 2026",
  "excerpt": "James Rodríguez, Champions League winner and World Cup Golden Boot winner, joins Minnesota United to prepare for the 2026 World Cup and help redefine the club's identity. Full story and analysis.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2162057999/crop/MM5DEMJTGQ5DCMRQGA5G433XMU5DOMR2GE3TS===/GettyImages-2162057999.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "imagePosition": "top",
  "slug": "james-rodriguez-minnesota"
},
    {
  "id": 115,
  "title": "Obed Vargas joins Atlético Madrid from Seattle Sounders",
  "author": "Mio Ristić",
  "date": "February 2, 2026",
  "excerpt": "Obed Vargas, the young Mexican international midfielder, makes the move from Seattle Sounders to Atlético Madrid. Full analysis of the transfer, his potential, and why Simeone sees him as a project.",
  "imageUrl": "https://sports.mynorthwest.com/wp-content/uploads/2024/04/Obed-Vargas-plays-for-the-Seattle-Sounders-ball-on-ground-Getty-900.jpg",
  "imagePosition": "top",
  "slug": "obed-vargas-atletico"
},
    {
  "id": 114,
  "title": "January 2026 MLS Transfers: Complete List of Moves",
  "author": "Mio Ristić",
  "date": "January 30, 2026",
  "excerpt": "A comprehensive look at all MLS transfers completed in January 2026, including signings, loans, and departures across the league.",
  "imageUrl": "https://images.mlssoccer.com/image/private/t_editorial_landscape_8_desktop_mobile/mls/nueftpykp5147ajenan0.jpg",
  "imagePosition": "top",
  "slug": "mls-transfers-january",
  "source": "All information sourced from the official MLS website (mlssoccer.com)."
},
    {
  "id": 113,
  "title": "Timo Werner in San Jose: The Contract, the Context, and Why This Transfer Changes the Direction of the Earthquakes",
  "author": "Mio Ristić",
  "date": "January 28, 2026",
  "excerpt": "Timo Werner, the German international forward, joins San Jose Earthquakes until 2028 as a Designated Player. Full story and analysis of the transfer and its impact.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-1752670823/crop/MM5DEOBXHE5DCNRRHE5G433XMU5DAORRGUYA====/GettyImages-1752670823.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "imagePosition": "top",
  "slug": "timo-werner-san-jose"
},
   {
  "id": 112,
  "title": "Free Agents – US Players (MLS & Abroad) – Winter 2026",
  "author": "Mio Ristić",
  "date": "January 25, 2026",
  "excerpt": "An overview of American players available as free agents for the 2026 MLS season, including veterans, promising talents, and versatile midfielders and defenders.",
  "imageUrl": "https://i.ibb.co/p6NKtkb4/SN222-H3-NXFGYTHLW34-S2-NBJKEI.webp",
  "imagePosition": "top", 
  "slug": "us-free-agents-winter-2026"
}
,
    {
  "id": 111,
  "title": "MLS Winter 2026 Transfer Roundup",
  "author": "Mio Ristić",
  "date": "January 25, 2026",
  "excerpt": "A detailed look at all the moves during the MLS Winter 2026 transfer window: signings, loans, and departures across the league.",
  "imageUrl": "https://assets.goal.com/images/v3/blt81f8e9ce07a146c0/crop/MM5DGMBQGA5DCNRYHA5G433XMU5DAORRGU3Q====/IMG_8044.jpeg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mls-winter-2026-transfers"
},
    {
  "id": 110,
  "title": "What’s Happening with Jovan Mijatović?",
  "author": "Mio Ristić",
  "date": "January 24, 2026",
  "excerpt": "Jovan Mijatović, the 20-year-old Serbian striker, moves from NYCFC and a loan in Belgium to Germany’s Eintracht Braunschweig — a pivotal step for his career.",
  "imageUrl": "https://i.ibb.co/zhFtcJwh/1769286421690.png",
  "slug": "jovan-mijatovic-new-club"
},
    {
  "id": 109,
  "title": "Hirving “Chucky” Lozano and the 2026 World Cup Dilemma",
  "author": "Mio Ristić",
  "date": "January 23, 2026",
  "excerpt": "Hirving Lozano faces a career crossroads as Javier Aguirre warns: no regular club minutes, no spot in Mexico’s 2026 World Cup squad. San Diego FC exit rumors are mounting.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-1245147268/crop/MM5DIMBQGQ5DEMRVGI5G433XMU5DKMRYHI4DE===/GettyImages-1245147268.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "lozano-and-the-world-cup"
},
    {
  "id": 108,
  "title": "Chucky Lozano Will Not Be Part of San Diego FC Sporting Plans",
  "author": "Mio Ristić",
  "date": "January 10, 2026",
  "excerpt": "San Diego FC confirms Hirving “Chucky” Lozano will not be included in the club’s sporting plans, despite being the team’s second-leading scorer last season.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2216178867/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORSGA4Q====/GettyImages-2216178867.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "chucky-lozano-san-diego-fc"
},
    {
  "id": 107,
  "title": "Aaronson Stars for Leeds, but Late Handball Costs the Visitors",
  "author": "Mio Ristić",
  "date": "January 5, 2026",
  "excerpt": "Brenden Aaronson scores twice and dominates the pitch for Leeds United, but a late handball concedes a penalty, allowing Newcastle to secure a dramatic 4-3 win at St James’ Park.",
  "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-ad29YihheEJBbsOdzkp3NkEx0JipAnWdrA&s",
  "slug": "aaronson-leeds-newcastle"
},
    {
  "id": 106,
  "title": "Leading the Charge: Brenden Aaronson Shines as Leeds Draw 1-1 with ManU",
  "author": "Mio Ristić",
  "date": "January 4, 2026",
  "excerpt": "Brenden Aaronson scores his second Premier League goal of the season to help Leeds United secure a 1-1 draw against Manchester United at Elland Road.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2180302529/crop/MM5DIOJQGY5DENZWGA5G433XMU5DENJWHIYA====/GettyImages-2180302529.jpg",
  "slug": "brenden-aaronson-leeds-manu"
},
    {
      id: 105,
      title: "MLS Transfers 2026: Biggest Moves and Roster Updates",
      author: "Mio Ristić",
      date: "January 5, 2026",
      excerpt: "A full overview of the top MLS transfers, contract extensions, and roster updates for the 2026 season, including Alladoh, Woledzi, Morgan, and more.",
      imageUrl: "https://assets.goal.com/images/v3/getty-2248300236/crop/MM5DIMJRGE5DEMZRGI5G433XMU5DAORSGE2A====/GettyImages-2248300236.jpg",
      slug: "mls-transfers-2026"
    },
    {
  "id": 104,
  "title": "Top 10 Things We Will Remember From the 2025 MLS Season",
  "author": "Mio Ristić",
  "date": "December 5, 2025",
  "excerpt": "A detailed look at the most memorable moments, transfers, and highlights from the 2025 MLS season, including Inter Miami's historic title, Rodrigo de Paula's decisive goal, and MLS stars like Messi, Son, and Thomas Müller.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2202000448/crop/MM5DEMJZGI5DCMRTGM5G433XMU5DCMJYHIZDK===/GettyImages-2202000448.jpg",
  "slug": "top-10-mls-2025"
},
    {
"id": 103,
"title": "MLS Transfers 2025/26: Biggest Moves and Roster Updates",
"author": "Mio Ristić",
"date": "December 6, 2025",
"excerpt": "A complete overview of the biggest MLS transfers, contract extensions, and roster changes ahead of the 2026 season, including Messi, Lloris, Brenner, and more.",
"imageUrl": "https://assets.goal.com/images/v3/getty-2223853224/crop/MM5DCOBQHA5DCMBRG45G433XMU5DCMZXHA5DCMBX/GettyImages-2223853224.jpg",
"slug": "mls-transfers-2025"
},
    {
"id": 102,
"title": "USMNT in Group D: Challenges and Chances for World Cup 2026",
"author": "Mio Ristić",
"date": "December 5, 2025",
"excerpt": "A deep dive into the USMNT's opponents in Group D, tactical insights, and what fans can expect in the 2026 World Cup.",
"imageUrl": "https://assets.goal.com/images/v3/blt72949e9c276641f4/crop/MM5DGOBYGE5DEMJYGM5G433XMU5DAORSGAZA====/GettyImages-2246882882.jpg",
"slug": "usa-world-cup"
},
   {
  "id": 101,
  "title": "Messi vs. Müller: The Final Chapter of a European Rivalry Arrives in MLS",
  "author": "Mio Ristić",
  "date": "December 5, 2025",
  "excerpt": "Lionel Messi and Thomas Müller face off in the 2025 MLS Cup final. Read analysis, match insights, and see how these European legends are shaping MLS history.",
   "imageUrl": "https://i.ibb.co/zVdYQrkC/Untitled-design-2.png",
  "slug": "messi-vs-muller"
},
   
    {
"id": 100,
"title": "Cristiano Ronaldo Is Coming to Atlanta: Georgia Prepares for a Football Spectacle",
"author": "Mio Ristić",
"date": "December 3, 2025",
"excerpt": "Ronaldo heads to Atlanta for the USMNT friendly against Portugal on March 31, 2026. Fans can witness one of football’s greatest players live at Mercedes-Benz Stadium.",
"imageUrl": "https://assets.goal.com/images/v3/getty-2233954657/crop/MM5DEMZTGY5DCMZRGQ5G433XMU5DEMBQG45DS===/GettyImages-2233954657.jpg?auto=webp&format=pjpg&width=3840&quality=60](https://assets.goal.com/images/v3/getty-2233954657/crop/MM5DEMZTGY5DCMZRGQ5G433XMU5DEMBQG45DS===/GettyImages-2233954657.jpg?auto=webp&format=pjpg&width=3840&quality=60",
"slug": "ronaldo-in-atlanta"
}
,
    {
  "id": 99,
  "title": "USMNT Prepares for World Cup 2026: European Giants Arrive for Friendlies",
  "author": "Mio Ristić",
  "date": "December 3, 2025",
  "excerpt": "The U.S. Men’s National Team gears up for the 2026 World Cup with high-profile friendlies against Belgium, Portugal, and Germany. Full match dates, venues, and preparation insights included.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2234693152/crop/MM5DGMRQGA5DCOBQGA5G433XMU5DGNRQHI2DK===/GettyImages-2234693152.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "usmnt-prepares-2026"
},
    {
  "id": 98,
  "title": "Finally, Countdown: Inter Miami FC vs Vancouver Whitecaps – Everything You Need to Know for the MLS Cup Final",
  "author": "Mio Ristić",
  "date": "December 1, 2025",
  "excerpt": "The stage is set for one of the most anticipated matches in MLS history: Inter Miami FC faces off against the Vancouver Whitecaps in the 2025 MLS Cup Final. Full match preview, kickoff times, and fan gear links included.",
  "imageUrl": "https://i.ibb.co/NdY7jggd/Dynamic-Soccer-Stars-in-Action.png",
  "slug": "mls-final-2025"
},
    {
  "id": 97,
  "title": "Brian White’s Brace Sends Vancouver Whitecaps to MLS Cup Final",
  "author": "Mio Ristić",
  "date": "November 29, 2025",
  "excerpt": "USMNT striker Brian White scored a first-half brace to power Vancouver Whitecaps to a 3–1 victory over San Diego FC in the MLS Western Conference Final. Full match recap, key stats, and tactical analysis.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2209348682/crop/MM5DINRQGI5DENJYHE5G433XMU5DAORSGQYA====/GettyImages-2209348682.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "san-diego-vancouver"
}
,
    {
  "id": 96,
  "title": "Inter Miami vs NYCFC: Allende Hat-Trick Sends Miami to MLS Cup Final",
  "author": "Mio Ristić",
  "date": "November 29, 2025",
  "excerpt": "Inter Miami dominate NYCFC 5–1 in the Eastern Conference Final, powered by Tadeo Allende's hat-trick and Lionel Messi's midfield mastery. Full match recap, key stats, and tactical analysis.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2218021380/crop/MM5DINJRGI5DENJTHA5G433XMU5DAORSGM2Q====/GettyImages-2218021380.jpg?width=1400&upscale=true",
  "slug": "inter-miami-vs-nycfc"
},
    {
  "id": 95,
  "title": "Brenden Aaronson and Leeds United: Is It Time to Reevaluate His Role?",
  "author": "Mio Ristić",
  "date": "November 29, 2025",
  "excerpt": "Analysis of Brenden Aaronson's role at Leeds United, reviewing his recent performances, stats, and fan reactions.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2165145829/crop/MM5DEMZZGA5DCMZUGQ5G433XMU5DEOJYHIYTGMA=/GettyImages-2165145829.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "brenden-aaronson-and-leeds"
},
    {
  "id": 94,
  "title": "Today Is the Day: Conference Finals — Who Will Reach the MLS Cup Final?",
  "author": "Mio Ristić",
  "date": "November 29, 2025",
  "excerpt": "Preview of the 2025 MLS Eastern and Western Conference Finals, featuring Inter Miami vs. NYCFC and San Diego FC vs. Vancouver Whitecaps. Full analysis and ticket links included.",
  "imageUrl": "https://i.ibb.co/Swc5SdWv/Untitled-design.png",
  "slug": "conference-finals"
}
,
    {
  "id": 93,
  "title": "Christian Pulisic Likely to Miss AC Milan vs. Lazio, Says Massimiliano Allegri",
  "author": "Mio Ristić",
  "date": "November 28, 2025",
  "excerpt": "AC Milan could be without star winger Christian Pulisic for their Serie A clash against Lazio, as Allegri prioritizes caution after the USMNT star’s recent hamstring injury.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2247574198/crop/MM5DENJXG45DCNBVGA5G433XMU5DAORRGM2A====/GettyImages-2247574198.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "pulisic-likely-miss-ac-milan-lazio"
},
    {
  "id": 92,
  "title": "San Diego FC Edges Minnesota in a Fierce 1–0 Battle to Reach Western Conference Final in Their Debut MLS Season",
  "author": "Mio Ristić",
  "date": "November 26, 2025",
  "excerpt": "San Diego FC defeated Minnesota United 1–0 in an intense, physical playoff battle, advancing to the Western Conference Final in their debut MLS season.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2216643330/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORSGA4Q====/GettyImages-2216643330.jpg?width=1400&upscale=true",
  "slug": "san-diego-minnesota"
},
    {
  "id": 91,
  "title": "Inter Miami Dominates Without Suárez: Messi Leads, Silvetti and Allende Shine in Historic Win vs Cincinnati",
  "author": "Mio Ristić",
  "date": "November 24, 2025",
  "excerpt": "Inter Miami defeated FC Cincinnati 4–0 to reach the MLS Eastern Conference Final for the first time, highlighting Messi’s brilliance and the impact of Silvetti and Allende without Suárez.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2248121981/crop/MM5DIMRQGI5DEMZWGQ5G433XMU5DAORSGE4Q====/GettyImages-2248121981.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "inter-miami-cincinnati"
},
    {
  "id": 90,
  "title": "Christian Pulisic Delivers in the Derby: Why AC Milan’s American Star Is Becoming Their Go-To Leader",
  "author": "Mio Ristić",
  "date": "November 24, 2025",
  "excerpt": "Christian Pulisic starred in the Derby della Madonnina, helping AC Milan secure a crucial 1-0 victory over Inter with his decisive goal and leadership.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2248113240/crop/MM5DCNJQGQ5DQNBWHJXG653FHI2DIMJ2G4ZA====/GettyImages-2248113240.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "pulisic-inter-milan"
}
,
    {
  "id": 89,
  "title": "Vancouver Whitecaps Stun LAFC in Dramatic Penalty Shootout",
  "author": "Mio Ristić",
  "date": "November 22, 2025",
  "excerpt": "Vancouver Whitecaps defeated LAFC in the 2025 MLS Western Conference Semifinals after 120 minutes and a dramatic penalty shootout.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2248017867/crop/MM5DEOJRGI5DCNRTHA5G433XMU5DCMRWGM5DENJR/GettyImages-2248017867.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "whitecaps-stun-lafc"
}
,
    {
  "id": 88,
  "title": "Pittsburgh Win USL Championship After Dramatic Penalty Shootout",
  "author": "Mio Ristić",
  "date": "November 22, 2025",
  "excerpt": "Pittsburgh Riverhounds claimed their first USL Championship title after a tense 120-minute battle and a decisive 5–3 penalty shootout win over FC Tulsa.",
  "imageUrl": "https://the18.com/sites/default/files/feature-images/GettyImages-1258549217.jpg",
  "slug": "usl-champions"
}
,
    
    {
  "id": 87,
  "title": "Mauricio Pochettino’s USMNT: Momentum, Identity, and Cautious Optimism",
  "author": "Mio Ristić",
  "date": "November 21, 2025",
  "excerpt": "The USMNT is on the rise under Mauricio Pochettino, showing tactical structure, emerging young leaders, and a path toward the 2026 World Cup with measured optimism.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-1185973972/crop/MM5DEMZTGQ5DCMZRGM5G433XMU5DENRTHI3TQ===/GettyImages-1185973972.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "mauricio-pochettinos-usmnt"
},
    {
  "id": 86,
  "title": "One Knoxville Shock the League: A Title Win That Changes Everything",
  "author": "Mio Ristić",
  "date": "November 14, 2025",
  "excerpt": "One Knoxville SC claimed their first USL League One title in style, dominating Spokane 2–0. Here’s how they did it and what it means for the league.",
  "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/USL_League_One_abbr_light_logo.svg/1920px-USL_League_One_abbr_light_logo.svg.png",
  "slug": "usl-one-champions"
}
,
    {
  "id": 85,
  "title": "Why Everyone’s Talking About the USMNT vs Paraguay Brawl",
  "author": "Mio Ristić",
  "date": "November 17, 2025",
  "excerpt": "The USMNT vs Paraguay friendly ended in a dramatic bench-clearing brawl. Here’s what really happened and what it reveals about the team under Pochettino.",
  "imageUrl": "https://assets.goal.com/images/v3/blt19784dca8a91db2a/crop/MM5DKMBQGU5DEOBRGU5G433XMU5DAORSGYYA====/GettyImages-2246884471.jpg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "us-paraguay-brawl"
}
,
    {
  "id": 84,
  "title": "USMNT Gains Momentum Under Pochettino Ahead of 2026 World Cup",
  "author": "Mio Ristić",
  "date": "November 17, 2025",
  "excerpt": "Mauricio Pochettino is shaping the USMNT with tactical maturity, defined roles, and clear playing style, as the team prepares for friendlies against Paraguay and Uruguay.",
  "imageUrl": "https://assets.goal.com/images/v3/blt4724cfaf9e2f7ee3/crop/MM5DCNZTGQ5DSNZVHJXG653FHI4TAORQ/poch-point169.jpeg?auto=webp&format=pjpg&width=1920&quality=60",
  "slug": "pochettino-usmnt-analysis"
},
    {
  "id": 83,
  "title": "MLS Moves to Global Calendar: Summer-to-Spring Season Starts in 2027",
  "author": "Mio Ristić",
  "date": "November 14, 2025",
  "excerpt": "Major League Soccer (MLS) shifts to a July–May season starting in 2027, aligning with top leagues worldwide, boosting transfers, player development, and fan engagement.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2240501357/crop/MM5DINRYGQ5DENRTGU5G433XMU5DAORSGQ2A====/GettyImages-2240501357.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "mls-new-format"
},
    {
  "id": 82,
  "title": "Major League Soccer Coming to Apple TV in 2026",
  "author": "Mio Ristić",
  "date": "November 14, 2025",
  "excerpt": "Starting in 2026, all MLS matches will stream on Apple TV at no additional cost, giving fans a single platform for every match, including playoffs and the All-Star Game.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2201986577/crop/MM5DEMRVGA5DCMRWGY5G433XMU5DAORRGE3Q====/GettyImages-2201986577.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "apple-tv"
}
,
    {
  "id": 81,
  "title": "Timmy Tillman Called Up to USMNT as Pochettino Adjusts Roster",
  "author": "Mio Ristić",
  "date": "November 12, 2025",
  "excerpt": "LAFC midfielder Timmy Tillman joins the USMNT as Mauricio Pochettino updates his roster ahead of friendlies against Paraguay and Uruguay.",
  "imageUrl": "https://assets.goal.com/images/v3/bltf367b68cbbc7f98e/poch2.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "timmy-tillman-usmnt-call-up"
},
    {
  "id": 80,
  "title": "MLS Playoffs Format: Is It Time for a Change?",
  "author": "Mio Ristić",
  "date": "November 10, 2025",
  "excerpt": "A critical analysis of the MLS Playoffs format, exploring current issues, main criticisms, and possible solutions for a more competitive postseason.",
  "imageUrl": "https://images.squarespace-cdn.com/content/v1/5c9a73454d87117017c01508/1686249453251-OXCODUQ3QUF79G4L38GW/525050.jpg",
  "slug": "mls-playoffs-format"
},

    {
  "id": 79,
  "title": "MLS Playoffs 2025: The Final Eight — Drama, Stars, and Glory Await",
  "author": "Mio Ristić",
  "date": "November 10, 2025",
  "excerpt": "Full preview of the 2025 MLS Cup Playoffs — key matchups, players, and predictions for Inter Miami, Philadelphia Union, LAFC, and others.",
  "imageUrl": "https://www.365scores.com/es/news/wp-content/uploads/2025/07/GettyImages-1892797976-1024x694.jpg",
  "slug": "mls-playoffs-2025-preview"
}
,
    {
  "id": 78,
  "title": "MLS Cup Playoffs 2025 – Second Leg Recap: Inter Miami, Philadelphia, San Diego & More",
  "author": "Mio Ristić",
  "date": "November 2, 2025",
  "excerpt": "Full recap of the second leg of the 2025 MLS Cup Playoffs, including highlights, scores, and standout performances from Inter Miami, Philadelphia Union, San Diego FC, and others.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-1469812350/crop/MM5DIMBUHA5DEMRXG45G433XMU5DENJQHIZDKNY=/GettyImages-1469812350.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "mls-cup-playoffs-2025-second-leg"
},
    {
  "id": 77,
  "title": "MLS Playoffs 2025 Recap: Inter Miami, Philadelphia, San Diego & More",
  "author": "Mio Ristić",
  "date": "October 30, 2025",
  "excerpt": "Full recap of the first round of the 2025 MLS Playoffs, including highlights, scores, and standout performances from Inter Miami, Philadelphia Union, San Diego FC, and more.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2243553938/crop/MM5DGMBWGQ5DCNZSGQ5G433XMU5DAORRGU4Q====/GettyImages-2243553938.jpg",
  "slug": "playoffs-2025-recap"
},
    {
  "id": 76,
  "title": "Inter Miami Cruise Past Nashville in Dominant Playoff Victory",
  "author": "Mio Ristić",
  "date": "October 25, 2025",
  "excerpt": "Lionel Messi led Inter Miami CF to a commanding 3–1 playoff win over Nashville SC in the Audi 2025 MLS Cup Playoffs. Read the full recap, goals, and highlights on US11.",
  "imageUrl": "https://brobible.com/wp-content/uploads/2023/08/lionel-messi-taking-a-corner-kick-for-inter-miami.jpg",
  "slug": "inter-miami-nashville"
},

    {
  "id": 75,
  "title": "Lionel Messi Extends Inter Miami Contract Through 2028",
  "author": "Mio Ristić",
  "date": "October 25, 2025",
  "excerpt": "Lionel Messi stays with Inter Miami CF until 2028, continuing his legendary MLS career. Read the full story and what to expect in Miami.",
  "imageUrl": "https://cyprus-mail.com/image/s1100x733/fill/webp/path/wp-content/uploads/2023/07/messi.jpg",
  "slug": "messi-inter-miami-extension"
},
    {
  "id": 74,
  "title": "Portland Timbers & Felipe Mora Get Groove Back in Wild Card Win",
  "author": "Mio Ristić",
  "date": "October 23, 2025",
  "excerpt": "Felipe Mora’s brace powered Portland Timbers past Real Salt Lake 3–1 in the 2025 MLS Wild Card match. Read the full playoff recap on US11.",
  "imageUrl": "https://cloudfront-us-east-1.images.arcpublishing.com/prisachile/IDRGQPSWNJAULE3CHLPZVD3FGM.jpg",
  "slug": "portland-real-playoffs"
},
    
{
  "id": 73,
  "title": "Chicago Fire Blaze Past Orlando in Wild Card Clash",
  "author": "Mio Ristić",
  "date": "October 23, 2025",
  "excerpt": "Chicago Fire defeated Orlando City 3–1 in the 2025 MLS Wild Card match, with Brian Gutiérrez and Hugo Cuypers leading the charge. Read the full match report on US11.",
  "imageUrl": "https://cdn.wsn.com/filters:format(webp)/filters:no_upscale()/fit-in/1200x585/1745997572/chicago-fire-fc-vs-orlando-city-sc-2025-05-03.jpg",
  "slug": "chicago-orlando-playoffs"
}
,
    {
  "id": 71,
  "title": "LA Force Crowned NISA Pro Cup Champions 2025",
  "author": "Mio Ristić",
  "date": "October 21, 2025",
  "excerpt": "LA Force defeated Capo FC 4–1 after extra time to win the 2025 NISA Pro Cup. Joel Quist starred with two goals, and Bryan Ortega sealed the victory in the 120th minute.",
  "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6c/NISA_logo_black_2022.png",
  "slug": "nisa-champions"
},

    {
  "id": 70,
  "title": "Audi 2025 MLS Cup Playoffs: Wild Card & Round One Matchups Preview",
  "author": "Mio Ristić",
  "date": "October 20, 2025",
  "excerpt": "The Audi 2025 MLS Cup Playoffs are underway, featuring 18 teams, thrilling matchups, and top-tier talent. Explore the Wild Card showdowns, Round One series, and key players to watch.",
  "imageUrl": "https://www.365scores.com/news/wp-content/uploads/2024/10/GettyImages-2148556804-780x470.jpg",
  "slug": "mls-playoff-2025"
},
    {
  "id": 69,
  "title": "Capo FC and Los Angeles Force Secure Spots in NISA Pro Cup Final",
  "author": "Mio Ristić",
  "date": "October 19, 2025",
  "excerpt": "Capo FC and Los Angeles Force advanced to the 2025 NISA Pro Cup Championship Final after dominant semifinal performances, showcasing tactical discipline and key goals.",
  "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6c/NISA_logo_black_2022.png",
  "slug": "nisa"
},
    {
  "id": 68,
  "title": "USMNT 2–1 Australia: Wright’s Brace, Pulisic’s Return, and a Fiery Colorado Atmosphere",
  "author": "Mio Ristić",
  "date": "October 15, 2025",
  "excerpt": "Haji Wright scored twice as the USMNT defeated Australia 2–1 in Colorado. Christian Pulisic returned to the pitch, and the packed stadium brought an unforgettable atmosphere.",
  "imageUrl": "https://assets.goal.com/images/v3/blt580bb7c6f26a8ef1/weah.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-aus"
},

    {
  "id": 67,
  "title": "A New Era for the USMNT Under Pochettino: Bold Tactics, New Faces, and a Clear Direction",
  "author": "Mio Ristić",
  "date": "October 8, 2025",
  "excerpt": "The USMNT is entering a new chapter under Mauricio Pochettino with bold tactics, young players, and a clear vision for the future.",
  "imageUrl": "https://assets.goal.com/images/v3/blt024caa907a00f79e/balogun3.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "usmnt-ecuador"
},


    {
  "id": 66,
  "title": "LaLiga 2025: Barcelona vs Villarreal Historic Match in Miami",
  "author": "Mio Ristic",
  "date": "October 8, 2025",
  "excerpt": "Barcelona will face Villarreal in a historic LaLiga fixture in Miami — the first regular-season match from a top European league played in the U.S. Discover why Miami was chosen and reactions from clubs, players, and fans.",
  "imageUrl": "https://www.japantimes.co.jp/japantimes/uploads/images/2025/05/28/471879.JPG",
  "slug": "la-liga-miami-blog"
}
,
    {
  "id": 65,
  "title": "MLS 2025: Qualified Teams for the Audi MLS Cup Playoffs",
  "author": "Mio Ristic",
  "date": "October 6, 2025",
  "excerpt": "Discover all teams qualified for the 2025 Audi MLS Cup Playoffs — including the full list by conference, playoff format, key dates, and Decision Day schedule.",
  "imageUrl": "https://assets.goal.com/images/v3/getty-2227050537/crop/MM5DGMZSHA5DCOBXGI5G433XMU5DEMJYHIZDEMY=/GettyImages-2227050537.jpg?auto=webp&format=pjpg&width=3840&quality=60",
  "slug": "mls-2025-playoffs-blog"
},
    {
  "id": 64,
  "title": "MLS 2025: Teams Eliminated from Audi MLS Cup Playoffs",
  "author": "Mio Ristic",
  "date": "October 4, 2025",
  "excerpt": "Check out which MLS teams have been eliminated from the Audi 2025 MLS Cup Playoffs before Decision Day — full breakdown by conference and playoff implications.",
  "imageUrl": "https://cdn.wsn.com/filters:format(webp)/filters:no_upscale()/fit-in/1200x585/1752735435/los-angeles-fc-vs-la-galaxy-2025-07-19.jpg",
  "slug": "mls-eliminated-2025"
},
    {
      "id": 63,
      "title": "US Players in the Champions League 2025/26: Rising Stars to Watch",
      "author": "US11 FC",
      "date": "September 19, 2025",
      "excerpt": "Discover the top American players competing in the Champions League 2025/26 – from Weston McKennie to Cole Campbell. Profiles, clubs, positions, and key stats.",
      "imageUrl": 'https://assets.goal.com/images/v3/getty-2217021422/crop/MM5DGOJSGA5DEMRQGU5G433XMU5DIMJUHI4DG===/GettyImages-2217021422.jpg?auto=webp&format=pjpg&width=3840&quality=60',
      "slug": "us-champions-league-2025"
    },    
    {
      "id": 62,
      "title": "Sounders FC Back in MLS Action: Ferreira Breaks Records in 2-2 Draw with LA Galaxy",
      "author": "US11 FC",
      "date": "September 14, 2025",
      "excerpt": "Seattle Sounders FC returned to MLS play with a 2-2 draw against LA Galaxy. Jesús Ferreira breaks MLS records, Danny Musovski shines, and returning stars Rusnák and Morris impact the game.",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2202323865/crop/MM5DGOBZHE5DEMJZGM5G433XMU5DAORSGAZQ====/GettyImages-2202323865.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "sounders-galaxy"
    },    
    {
      "id": 61,
      "title": "Müller Brings Munich Mentality to Vancouver: Birthday Hat Trick Seals 7-0 Rout",
      "author": "Mio Ristić",
      "date": "September 14, 2025",
      "excerpt": "On his 36th birthday, Thomas Müller dominated Philadelphia Union, scoring two penalties, a header, and providing a brilliant assist in Vancouver Whitecaps’ 7-0 MLS rout.",
      "imageUrl": "https://assets.goal.com/images/v3/blt61efb9f3489abfbe/crop/MM5DENBZGY5DCNBQGQ5G433XMU5DCMJRHI3TG===/GettyImages-2235288255.jpg?auto=webp&format=pjpg&width=1920&quality=60",
      "slug": "muller-vancouver"
    },
    {
      "id": 60,
      "title": "USMNT 2–0 Japan: Pochettino’s First Step Toward Stability?",
      "author": "Mio Ristić",
      "date": "September 10, 2025",
      "excerpt": "USMNT ended their seven-game winless streak with a 2-0 victory over Japan in Columbus. Zendejas and Balogun scored, Pulisic shined, and Freese impressed in goal. Could this be Pochettino’s springboard for consistency?",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2234598796/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORSGA4Q====/GettyImages-2234598796.jpg?auto=webp&format=pjpg&width=1920&quality=60",
      "slug": "usmnt-japan"
    },    
    {
      "id": 59,
      "title": "MLS Third Kit 2025: Retro Jerseys You Need in Your Collection",
      "author": "Mio Ristić",
      "date": "September 9, 2025",
      "excerpt": "Discover the best MLS third kits of 2025 – retro-inspired jerseys from Inter Miami, Seattle Sounders, LAFC, Columbus Crew, and more. Perfect for fans and collectors.",
      "imageUrl": "https://www.mlsstore.com/content/ws/all/0c171420-bd12-42f9-9806-1480b7ee4367__548X893.jpg?w=548",
      "slug": "mls-third-kit-2025"
    },
    {
      "id": 58,
      "title": "USMNT Warning: Defeat to South Korea Exposes Serious Problems Ahead of 2026 World Cup",
      "author": "Mio Ristic",
      "date": "September 7, 2025",
      "excerpt": "Son Heung-Min led South Korea to a 2-0 victory over the USMNT in New Jersey, raising fresh concerns about Mauricio Pochettino’s squad ahead of the 2026 World Cup.",
      "imageUrl": "https://s.yimg.com/os/creatr-uploaded-images/2025-09/976007e0-8b6b-11f0-bfbb-b88058d464f7",
      "slug": "us-korea"
    },
    {
      "id": 57,
      "title": "Seattle Runs Over Inter Miami: A Leagues Cup Night to Remember",
      "author": "Mio Ristic",
      "date": "August 31, 2025",
      "excerpt": "Seattle Sounders dominate Inter Miami 3-0 in the 2025 Leagues Cup final, showcasing teamwork over star power. Full recap, goals, and awards inside.",
      "imageUrl": "https://cloudfront-us-east-1.images.arcpublishing.com/leadersgroup/UNPIXKTAEVBB3HJWDGSPYQFOMA.jpg",
      "slug": "seattle-inter-miami-recap"
    },    
    {
      "id": 56,
      "title": "Inter Miami vs Seattle Sounders: Leagues Cup Final 2025 Preview & Tickets",
      "author": "Mio Ristic",
      "date": "August 30, 2025",
      "excerpt": "Lionel Messi leads Inter Miami against Seattle Sounders in the 2025 Leagues Cup Final at Lumen Field. Preview, key details, and ticket info inside.",
      "imageUrl": "https://brila.net/wp-content/uploads/2025/08/Lionel-Messi.jpg",
      "slug": "inter-miami-seattle-blog"
    },    
    {
      "id": 55,
      "title": "Paxten Aaronson: Great Move or Risky Step?",
      "author": "Mio Ristic",
      "date": "August 26, 2025",
      "excerpt": "Paxten Aaronson, one of MLS’s brightest young talents, returns from Europe to join Colorado Rapids. Is this a smart career reset or a risky step back?",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2164041397/crop/MM5DGNRUHA5DEMBVGI5G433XMU5DCOJQHIYA====/GettyImages-2164041397.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "paxten-aaronson-blog"
    },
    {
      "id": 54,
      "title": "Athletic Club Boise Set to Debut in USL League One",
      "author": "Mio Ristic",
      "date": "August 26, 2025",
      "excerpt": "Idaho’s first professional men’s soccer team, Athletic Club Boise, is preparing to make its debut in USL League One, representing the city and state with pride.",
      "imageUrl": "https://cdn1.sportngin.com/attachments/photo/6128-211830812/Crest-Reveal-Video-Thumbnail_large.png",
      "slug": "athletic-boise"
    },
    {
      "id": 53,
      "title": "Thomas Müller to Vancouver Whitecaps? A Bold MLS Move on the Horizon",
      "author": "Mio Ristic",
      "date": "August 3, 2025",
      "excerpt": "Bayern Munich legend Thomas Müller is rumored to join the Vancouver Whitecaps. Could this move shake up MLS and boost Canadian soccer?",
      "imageUrl": "https://cdn.vox-cdn.com/uploads/chorus_asset/file/25539754/2160081112.jpg",
      "slug": "muller-blog"
    },
    {
      "id": 52,
      "title": "Rodrigo De Paul Joins Inter Miami: MLS Dream Team Incoming?",
      "author": "Mio Ristic",
      "date": "August 3, 2025",
      "excerpt": "Rodrigo De Paul signs with Inter Miami, joining Messi, Busquets, and Alba. Is this the most star-packed team in MLS history? Find out what this move means for the league.",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2227792192/crop/MM5DCOBUGA5DCMBTGU5G433XMU5DCMRRGU5DENBX/GettyImages-2227792192.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "de-paul-inter-blog"
    },
    {
      "id": 51,
      "title": "Get 25% Off MLS Gear with This Promo Code",
      "author": "Mio Ristic",
      "date": "July 25, 2025",
      "excerpt": "Limited time offer: Save 25% on select MLS gear using promo code 25MLS at checkout. Don’t miss out!",
      "imageUrl": "https://www.mlsstore.com/content/ws/all/1f418ebe-8a12-4321-b98f-b96446a0b0cd__1200X890.jpg?w=1200",
      "slug": "mls-promo-blog"
    },    
    {
      "id": 50,
      "title": "Buy Tickets: Inter Miami CF vs Paris Saint-Germain – FIFA Club World Cup 2025 Knockout Clash",
      "author": "Mio Ristic",
      "date": "June 24, 2025",
      "excerpt": "Secure your seats for the high-stakes Round of 16 matchup between Inter Miami and PSG at the FIFA Club World Cup 2025. Watch Messi face his former club live in Atlanta.",
      "imageUrl": "https://www.observerbd.com/2025/06/25/ob_1750825385.jpg",
      "slug": "inter-miami-psg-tickets"
    },
    {
      "id": 49,
      "title": "Inter Miami CF Draws With Palmeiras, Secures Group Stage Qualification at FIFA Club World Cup 2025",
      "author": "Mio Ristic",
      "date": "June 24, 2025",
      "excerpt": "Inter Miami drew 2-2 with Palmeiras to secure progression to the knockout stages of the FIFA Club World Cup 2025, marking a milestone moment for MLS.",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2221130245/crop/MM5DENBTGQ5DCMZWHE5G433XMU5DMMJYHIYTAMI=/GettyImages-2221130245.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "inter-miami-palmeiras"
    },
    {
      "id": 48,
      "title": "Heart Over Power: Seattle Fall 2–0 to Ruthless PSG",
      "author": "Mio Ristic",
      "date": "June 23, 2025",
      "excerpt": "Seattle Sounders face a crucial match against Paris Saint-Germain with hopes to keep their FIFA Club World Cup dreams alive in a high-stakes Group B battle.",
      "imageUrl": "https://bad-dawgsports.com/wp-content/uploads/2025/06/2221741605.jpg",
      "slug": "seattle-psg"
    },
    {
      "id": 47,
      "title": "LAFC’s Club World Cup Dream Ends After Narrow Defeat to Espérance",
      "author": "Mio Ristic",
      "date": "June 21, 2025",
      "excerpt": "Los Angeles FC’s Club World Cup campaign ended with a 1-0 loss to Espérance de Tunis, despite chances created, the MLS side exits Group D without points.",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2221219014/crop/MM5DEMZVGU5DCMZSGU5G433XMU5DAORRGI2A====/GettyImages-2221219014.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "lafc-esperance"
    },    
    {
      "id": 46,
      "title": "Obed Vargas Meets Griezmann: A Dream Fulfilled at the Club World Cup",
      "author": "Mio Ristic",
      "date": "June 20, 2025",
      "excerpt": "Seattle’s rising star Obed Vargas shared a heartfelt post-match moment with Antoine Griezmann after their Club World Cup clash — a dream come true for the young midfielder.",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2207507396/crop/MM5DENZXHA5DCNJWGM5G433XMU5DAORRGQ2Q====/GettyImages-2207507396.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "vargas-griezmann-moment"
    },
    {
      "id": 45,
      "title": "Barrios Brace Boosts Atlético, but Seattle Go Down Fighting",
      "author": "Mio Ristic",
      "date": "June 20, 2025",
      "excerpt": "Atlético Madrid secured a 3–1 victory over Seattle Sounders thanks to Pablo Barrios’ brace and Axel Witsel’s header, but Seattle showed great spirit in the FIFA Club World Cup Group B battle.",
      "imageUrl": "https://motorcyclesports.net/wp-content/uploads/2025/06/2025-06-19T224853Z_862657799_UP1EL6J1RDGKI_RTRMADP_3_SOCCER-CLUB-SEA-ATM-scaled.jpg",
      "slug": "seattle-atletico",
    },
    {
      "id": 44,
      "title": "Inter Miami Silence the Doubters: Messi and Segovia Lift Club Past Porto",
      "author": "Mio Ristić",
      "date": "June 19, 2025",
      "excerpt": "Inter Miami came from behind to beat FC Porto 2-1 in a thrilling FIFA Club World Cup Group A clash, keeping their knockout hopes alive.",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2220981929/crop/MM5DGNBTHE5DCOJTGQ5G433XMU5DAORRG43Q====/GettyImages-2220981929.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "inter-miami-porto"
    },
    {
      "id": 43,
      "title": "Chelsea vs LAFC Recap – Maresca’s Side Opens Club World Cup with Confidence",
      "author": "Mio Ristić",
      "date": "June 17, 2025",
      "excerpt": "Chelsea defeated LAFC 2-0 in their Club World Cup opener in Atlanta. Despite thousands of empty seats, Delap impressed on debut while LAFC showed grit.",
      "imageUrl": "https://media.freemalaysiatoday.com/wp-content/uploads/2025/06/ce61bd72-chelsea.jpg",
      "slug": "chelsea-lafc"
    },
    {
      "id": 42,
      "title": "Seattle Sounders vs Botafogo Recap – Heart and Grit in Club World Cup Debut",
      "author": "Mio Ristić",
      "date": "June 16, 2025",
      "excerpt": "Seattle Sounders fought bravely but fell 2-1 to Botafogo in their FIFA Club World Cup opener. De la Vega had an excellent chance to score.",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2220334930/crop/MM5DENZVGU5DCNJVGA5G433XMU5DGMBVHI3DE===/GettyImages-2220334930.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "seattle-botafogo"
    },
    {
      "id": 41,
      "title": "Inter Miami 2025 \"Riptide\" Jersey – The Wave You Don’t Want to Miss",
      "author": "Mio Ristić",
      "date": "June 14, 2025",
      "excerpt": "Discover the bold new Inter Miami 2025 Riptide Third Kit inspired by Miami Blue waves and Messi’s magic. Official jersey, gear, and where to buy.",
      "imageUrl": "https://images.mlssoccer.com/image/private/t_editorial_landscape_8_desktop_mobile/mls/cw1sc4jlftyqxpshxuk5.jpg",
      "slug": "inter-blue-kit"
    },
    {
      "id": 40,
      "title": "Christian Pulisic Breaks Silence: Gold Cup Absence, USMNT Loyalty & Donovan Drama",
      "author": "Mio Ristic",
      "date": "June 12, 2025",
      "excerpt": "Christian Pulisic opens up on Golazo America about his Gold Cup decision, his commitment to the USMNT, and claps back at Landon Donovan’s recent comments.",
      "imageUrl": "https://nbcsports.brightspotcdn.com/dims4/default/c66b13c/2147483647/strip/false/crop/3998x2665+0+0/resize/1486x991!/quality/90/?url=https%3A%2F%2Fnbc-sports-production-nbc-sports.s3.us-east-1.amazonaws.com%2Fbrightspot%2Fb7%2F18%2F3f8af10e4981bf8fb496e4dd26fd%2Fhttps-delivery-gettyimages.com%2Fdownloads%2F2178153810",
      "slug": "pulisic-usmnt"
    },    
    {
      "id": 39,
      "title": "U.S. Men's National Team Humiliated by Switzerland | Friendly Recap",
      "author": "Mio Ristic",
      "date": "June 11, 2025",
      "excerpt": "A disastrous first half saw the U.S. Men's National Team concede four goals to Switzerland in Nashville. Can Pochettino’s men recover in time for the Gold Cup and World Cup?",
      "imageUrl": "https://images.supersport.com/media/ax4dr1pr/mauricio-pochettino-press-25-01-g-1200.jpg?width=1920&quality=90&format=webp",
      "slug": "us-sui"
    },
    {
      "id": 38,
      "title": "Inter Miami: Can Messi's Team Live Up to the Hype? | 2025 FIFA Club World Cup",
      "author": "Mio Ristic",
      "date": "Jun 9, 2025",
      "excerpt": "Messi, Suárez, and Busquets lead Inter Miami into a tough Club World Cup group with Palmeiras, Porto, and Al Ahly. Can they survive and inspire?",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2216908159/crop/MM5DENJSHA5DCNBSGI5G433XMU5DMMZUHIZDMNY=/GettyImages-2216908159.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      "slug": "inter-miami-wc"
    },
    {
      "id": 37,
      "title": "Jamie Vardy & MLS Rumors: Why a Move Looks Less Likely",
      "author": "Mio Ristic",
      "date": "Jun 8, 2025",
      "excerpt": "Despite interest from Charlotte FC and MLS clubs, Jamie Vardy’s future looks more Europe-bound, with Rangers FC emerging as a top contender.",
      "imageUrl": "https://assets.goal.com/images/v3/blt441143863bcbc649/2.jpg",
      "slug": "vardy-mls"
    },  
    {
      "id": 36,
      "title": "USMNT Scores Early but Falls to Turkey – Friendly Loss Sparks Concern",
      "author": "Mio Ristic",
      "date": "Jun 8, 2025",
      "excerpt": "Despite Jack McGlynn's early strike, the USMNT suffered a 2-1 defeat to Turkey, raising concerns ahead of the Gold Cup.",
      "imageUrl": "https://assets.goal.com/images/v3/getty-2193998658/crop/MM5DIMRUG45DEMZYHE5G433XMU5DAORSGIYQ====/GettyImages-2193998658.jpg",
      "slug": "us-vs-tur"
    },    
    {
      "id": 35,
      "title": "LA Galaxy End Winless Streak with 2-0 Victory Over Real Salt Lake",
      "author": "Mio Ristić",
      "date": "Jun 5, 2025",
      "excerpt": "After 16 matches without a win, LA Galaxy finally breaks their streak with a 2-0 home win against Real Salt Lake, sparking hope for a comeback.",
      "imageUrl": "https://energynews.rs/sites/energynews.rs/files/styles/large/public/content/images/2025-06/shutterstock_2499244741.jpg.webp?itok=djdfZ-lO",
      "slug": "galaxy-first-win"
    },    
    {
      id: 34,
      title: "Seattle Sounders vs. the Giants – Mission Impossible?",
      author: "Mio Ristic",
      date: "Jun 4, 2025",
      excerpt: "Seattle Sounders face Botafogo, Atlético Madrid, and PSG in a brutal Club World Cup group. Can the MLS side defy the odds?",
      imageUrl: "https://assets.goal.com/images/v3/getty-2204038021/crop/MM5DGOJYG45DEMRUGM5G433XMU5DAORSGA4A====/GettyImages-2204038021.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      slug: "seattle-sounders-vs-the-giants"
    },    
    {
      id: 33,
      title: "Benny Feilhaber Joins Oakland Roots as Head Coach",
      author: "Mio Ristic",
      date: "Jun 3, 2025",
      excerpt: "Oakland Roots appoint Benny Feilhaber as new head coach to turn around their 2025 USL Championship season.",
      imageUrl: "https://nbcsports.brightspotcdn.com/dims4/default/ffca0a4/2147483647/strip/false/crop/594x334+0+38/resize/1200x675!/quality/90/?url=https%3A%2F%2Fnbc-sports-production-nbc-sports.s3.us-east-1.amazonaws.com%2Fbrightspot%2Ff8%2F3a%2Fb5cd3855315c7e9b985262a12b2b%2Fgettyimages-74382598.jpg",
      slug: "benny_feilhaber_joins_oakland_roots",
    },
    {
      id: 32,
      title: "Rodríguez to Inter Miami – A Move Full of Promise?",
      author: "Mio Ristic",
      date: "Jun 2, 2025",
      excerpt: "Inter Miami continues to dream big.",
      imageUrl: "https://assets.goal.com/images/v3/getty-2210154915/crop/MM5DGMRQGA5DCOBQGA5G433XMU5DGNRYHIYTEMQ=/GettyImages-2210154915.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      slug: "brian-rodriguez-inter-miami",
    },
    {
      id: 31,
      title: "Cruz Azul Crushes Vancouver Whitecaps 5-0 to Win Record-Tying 7th Concacaf Title",
      author: "Mio Ristic",
      date: "Jun 2, 2025",
      excerpt: "Cruz Azul delivered one of the most dominant performances in Concacaf history, dismantling Vancouver Whitecaps 5-0 in the 2025 Champions Cup final.",
      imageUrl: "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/7DHMANO6LVHYLD5H4TUGDZTUS4.jpg",
      slug: "cruz-azul-win",
    },
    {
      id: 30,
      title: "Cruz Azul vs Vancouver Whitecaps: Historic Night Awaits Canadian Club in Concacaf Champions Cup Final",
      author: "Mio Ristic",
      date: "Jun 1, 2025",
      excerpt: "Since joining MLS in 2011, Vancouver has steadily grown but never before reached this continental final.",
      imageUrl: "https://assets.goal.com/images/v3/getty-2202919913/crop/MM5DGMJUGM5DCNZWHA5G433XMU5DAORRGY2A====/GettyImages-2202919913.jpg?auto=webp&format=pjpg&width=3840&quality=60",
      slug: "cruz-azul-vs-vancouver-whitecaps",
    },
    {
      id: 29,
      title: "MLS Roundup: Messi Shines, San Diego Surges, and DC United Stuns Cincinnati",
      author: "Mio Ristic",
      date: "May 31, 2025",
      excerpt: "Major League Soccer's latest matchday was packed with drama, brilliance, and shifting momentum across both conferences.",
      imageUrl: "https://cdn1.intermiami.news/uploads/52/2024/12/GettyImages-1884518040-scaled.jpg",
      slug: "mls-round-recap-2",
    },
    {
      id: 28,
      title: "Obed Vargas: The Future of MLS",
      author: "Mio Ristic",
      date: "May 31, 2025",
      excerpt: "From Alaska to the Club World Cup: Obed Vargas Is MLS’s Brightest Young Star.",
      imageUrl: "https://sports.mynorthwest.com/wp-content/uploads/2024/04/Obed-Vargas-plays-for-the-Seattle-Sounders-ball-on-ground-Getty-900.jpg",
      slug: "obed-vargas-heart",
    },  
    {
      id: 27,
      title: "USL Is Building the Future of American Soccer",
      author: "Mio Ristic",
      date: "May 30, 2025",
      excerpt: "In a world of fleeting hype, USL builds lasting success through vision, community, and sustainable growth in American soccer.",
      imageUrl: "https://the18.com/sites/default/files/feature-images/GettyImages-1258549217.jpg",
      slug: "usl-future",
    },    
    {
      id: 26,
      title: "MLS Round Recap: 13 Matches, 1 Night, Pure Chaos",
      author: "Mio 29, Ristic",
      date: "May 2025",
      excerpt: "From Messi’s magic in Miami to Galaxy’s meltdown in LA — Matchday 16 in MLS was packed with drama, goals, and surprises.",
      imageUrl: "https://cdn1.intermiami.news/uploads/52/2024/12/GettyImages-1884518040-scaled.jpg",
      slug: "mls-round-recap",
    },    
    {
      id: 25,
      title: 'Di María to Inter Miami: The Last Dance or Just Another Flash',
      author: 'Mio Ristic',
      date: 'May 28, 2025',
      excerpt: 'Rumors link Ángel Di María with Inter Miami, promising excitement and questions. Will this signing last or fizzle out?',
      imageUrl: 'https://dynamo.kiev.ua/media/posts/2024/03/24/GettyImages-2097724773.jpg',
      slug: 'di-maria-inter-miami',
    },
    {
      id: 24,
      title: 'Why Mauricio Pochettino Is Facing Major Backlash Ahead of the 2025 Gold Cup',
      author: 'Mio Ristic',
      date: 'May 27, 2025',
      excerpt: 'The upcoming 2025 CONCACAF Gold Cup is stirring up excitement on and off the pitch, especially among U.S. soccer fans.',
      imageUrl: 'https://assets.goal.com/images/v3/getty-2193742272/crop/MM5DCOBQHA5DCMBRG45G433XMU5DKOBZHI3DI===/GettyImages-2193742272.jpg?auto=webp&format=pjpg&width=3840&quality=60',
      slug: 'why-mauricio-pochettino-is-facing',
    },
    {
      id: 23,
      title: 'Chaos in California: LA Galaxy vs San Diego FC Turns Violent',
      author: 'Mio Ristic',
      date: 'May 26, 2025',
      excerpt: 'After the final whistle blew in a tense showdown between LA Galaxy and new rivals San Diego FC',
      imageUrl: 'https://assets.goal.com/images/v3/getty-2212164120/crop/MM5DIOBWGU5DENZTG45G433XMU5DAORSGUZQ====/GettyImages-2212164120.jpg?auto=webp&format=pjpg&width=3840&quality=60',
      slug: 'rivalry-on-the-edge',
    },
    {
      id: 21,
      title: 'Chucky Lozano: San Diego’s Last-Minute Hero',
      author: 'Mio Ristic',
      date: 'May 25, 2025',
      excerpt: 'Hirving "Chucky" Lozano scored a dramatic 95th-minute winner to secure a thrilling victory for San Diego FC against LA Galaxy.',
      imageUrl: 'https://assets.goal.com/images/v3/getty-2216178867/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORSGA4Q====/GettyImages-2216178867.jpg?auto=webp&format=pjpg&width=3840&quality=60',
      slug: 'lozano-becomes-a-san-diego-legend',
    },
    {
      id: 20,
      title: 'Walker Zimmerman Is Back',
      author: 'Mio Ristic',
      date: 'May 25, 2025',
      excerpt: 'After a period sidelined by injury, Walker Zimmerman returns to strengthen Nashville SC’s defense.',
      imageUrl: 'https://the18.com/sites/default/files/styles/x-large_square__4_3_/public/feature-images/20220429-The18-Image-Walker-Zimmerman-GettyImages-1316150108.jpeg?itok=dewBb8Ju',
      slug: 'zimmerman-is-back',
    },
    {
      id: 19,
      title: 'Top 10 MLS Jerseys of 2024',
      author: 'Mio Ristic',
      date: 'April 23, 2025',
      excerpt: 'Style, Passion & a Bit of Magic',
      imageUrl: 'https://images.supersport.com/media/0adn4b1p/lionel-messi-24-12-g-1200.jpg?width=1920&quality=90&format=webp',
      slug: 'top-mls-jersey2024',
    },
    {
      id: 18,
      title: 'Vancouver Whitecaps: A Club for Sale, Currently First in the West',
      author: 'Mio Ristic',
      date: 'April 20, 2025',
      excerpt: 'A Club for Sale, Currently First in the West',
      imageUrl: 'https://assets.goal.com/images/v3/getty-2209348788/crop/MM5DINZZGU5DENRZG45G433XMU5DAORSGUYA====/GettyImages-2209348788.jpg?auto=webp&format=pjpg&width=3840&quality=60',
      slug: 'vancouver-whitecaps-for-sale',
    },
    {
      id: 17,
      title: 'Inter Miami Extends Unbeaten Streak with 1–0 Away Win Over Columbus Crew',
      author: 'Mio Ristic',
      date: 'April 19, 2025',
      excerpt: 'Inter Miami extended their unbeaten streak in the 2025 MLS season',
      imageUrl: 'https://assets.goal.com/images/v3/getty-2211040242/crop/MM5DGMBVGY5DCNZRHE5G433XMU5DSMBTHIYTCNQ=/GettyImages-2211040242.jpg?auto=webp&format=pjpg&width=3840&quality=60',
      slug: 'columbuscrewvsintermiamiresult',
    },
    {
      id: 16,
      title: 'Columbus Crew vs. Inter Miami',
      author: 'Mio Ristic',
      date: 'April 17, 2025',
      excerpt: 'MLS’s Last Unbeatens Go Head-to-Head',
      imageUrl: 'https://assets.goal.com/images/v3/getty-2208819749/crop/MM5DEMBUHA5DCMJVGI5G433XMU5DENZTHI3TA===/GettyImages-2208819749.jpg?auto=webp&format=pjpg&width=3840&quality=60',
      slug: 'columbusvsmiamimlsblog',
    },
    {
      id: 15,
      title: 'Peter Vermes Bids Farewell to Sporting KC',
      author: 'Mio Ristic',
      date: 'April 16, 2025',
      excerpt: 'A Storied Legacy and Logical Parting.',
      imageUrl: 'https://nb1.hu/wp-content/uploads/2023/10/GettyImages-1257216781-scaled-e1743504066347.jpg',
      slug: 'petervermesblog',
    },
    {
      id: 14,
      title: 'Chicago Fire Makes Ambitious Move for Kevin De Bruyne',
      author: 'Mio Ristic',
      date: 'April 16, 2025',
      excerpt: 'What We Know So Far.',
      imageUrl: 'https://icdn.sempreinter.com/wp-content/uploads/2023/05/Kevin-De-Bruyne-8.jpg',
      slug: 'kevindb',
    },
    {
      id: 13,
      title: 'Thomas Müller to MLS? The End of an Era, the Start of a New One',
      author: 'Mio Ristic',
      date: 'April 15, 2025',
      excerpt: 'Thomas Müller, a name synonymous with Bayern Munich and the German national team.',
      imageUrl: 'https://assets.bundesliga.com/tachyon/sites/2/2021/05/GettyImages-859182146.jpg?crop=284px,0px,1352px,1080px&fit=540,540',
      slug: 'thomasmullermlsblog',
    },
    {
      id: 11,
      title: 'One PlanetKit Blog',
      author: 'Mio Ristic',
      date: 'April 15, 2025',
      excerpt: 'The world of football was shaken on April 16, 2025.',
      imageUrl: 'https://www.mlsstore.com/content/ws/all/2735eeb9-6378-4ba7-b6d8-5552f898cc0d__1600X732.jpg?w=3200',
      slug: 'oneplanetkit',
    },
    {
      id: 10,
      title: 'The Legacy of Aaron Boupendza in MLS',
      author: 'Mio Ristic',
      date: 'April 15, 2025',
      excerpt: 'A Tribute to a Star Gone Too Soon',
      imageUrl: 'https://www.telegram.hr/wp-content/uploads/2025/04/aaron-boupendza.jpg',
      slug: 'boupendza',
    },
    {
      id: 9,
      title: 'San Diego FC Makes History with First MLS Win',
      author: 'Mio Ristic',
      date: 'February 25, 2025',
      excerpt: 'San Diego FC secures a dramatic victory in their inaugural MLS match.',
      imageUrl: SanDiegoLogo,
      slug: 'san-diego-first-win',
    },
    {
      id: 7,
      title: 'MLS in FC25',
      author: 'Mio Ristic',
      date: 'July 1, 2024',
      excerpt: 'FC25 – Overview, MLS Clubs, and U.S. National Team.',
      imageUrl: 'https://drop-assets.ea.com/images/1BY2V24NDqyjYKlDV8mJrx/ff63d00bb5bf24ad0c1b87adcd0e2771/EA_FC25_Standard_KeyArt_16-9_3840x2160.jpg?im=AspectCrop=(16,9),xPosition=0.5384114583333334,yPosition=0.538425925925926&q=85&w=1280',
      slug: 'fc25',
    },
    {
      id: 6,
      title: 'San Diego: A New MLS Team Ready for Big Challenges',
      author: 'Mio Ristic',
      date: 'December 24, 2024',
      excerpt: 'Hirving Lozano, Coach and Rooster',
      imageUrl: SanDiegoLogo,
      slug: 'san-diego-news',
    },
    {
      id: 5,
      title: 'MLS: Past, Present, and Future',
      author: 'Mio Ristic',
      date: 'December 24, 2024',
      excerpt: "An in-depth analysis of soccer's journey in America.",
      imageUrl: 'https://images.unsplash.com/photo-1653014741491-ff4c23be99be?q=80&w=1974&auto=format&fit=crop',
      slug: 'mls-past',
    },
    {
      id: 4,
      title: 'Top Supplements for Soccer Players',
      author: 'Mio Ristic',
      date: 'December 24, 2024',
      excerpt: 'A countdown of the most memorable moments in the league.',
      imageUrl: 'https://images.unsplash.com/photo-1662695086526-112d7959fab4?q=80&w=1974&auto=format&fit=crop',
      slug: 'supplements-in-soccer',
    },
    {
      id: 2,
      title: 'Women in Soccer: Breaking Barriers',
      author: 'Mio Ristic',
      date: 'December 24, 2024',
      excerpt: 'The role of women in the soccer world.',
      imageUrl: 'https://images.unsplash.com/photo-1532290278496-3d29b25b691a?q=80&w=2070&auto=format&fit=crop',
      slug: 'women-in-soccer',
    },
    {
      id: 1,
      title: 'Welcome to US11',
      author: 'Mio Ristic',
      date: 'December 24, 2024',
      excerpt: 'Nurturing the next generation of soccer stars.',
      imageUrl: Us11,
      slug: 'us11',
    },
  ];

  const [visiblePosts, setVisiblePosts] = useState(blogPosts.slice(0, 6));

  const loadMorePosts = () => {
    const nextPosts = blogPosts.slice(visiblePosts.length, visiblePosts.length + 6);
    setVisiblePosts((prev) => [...prev, ...nextPosts]);
  };

  return (
    <>
      

      <div className="w-full min-h-screen bg-white">
        <div className="max-w-6xl mx-auto py-12 px-4">
           <h2 className="text-5xl md:text-6xl font-black tracking-[-2.8px] leading-none text-[#020617] mb-8 text-center">
            News
          </h2>


          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <Link
                key={post.id}
                href={`/news/${post.slug}`}
                className="group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300"
              >
                <div className="relative w-full h-48">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition duration-300"
                    unoptimized={typeof post.imageUrl === 'string' && post.imageUrl.startsWith('http')}
                    priority={post.id === 19}
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-xl font-bold group-hover:text-blue-600 transition duration-300">{post.title}</h2>
                  <p className="text-gray-600 text-sm mb-1">{post.author} | {post.date}</p>
                  <p className="text-gray-700">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          

          {visiblePosts.length < blogPosts.length && (
            <div className="mt-12 flex justify-center">
              <button
  onClick={loadMorePosts}
  className="bg-[#020617] text-white px-8 py-3 rounded-lg font-semibold 
             hover:bg-white hover:text-[#020617] hover:border-[#020617] 
             border-2 transition-all duration-300 ease-in-out 
             transform hover:scale-105 
             cursor-pointer"   // ← OVO JE DODATO
>
  Read More
</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Blog;
