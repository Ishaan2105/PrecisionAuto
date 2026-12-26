export interface ReviewImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ReviewSpec {
  label: string;
  value: string;
}

export interface VehicleReviewArticle {
  slug: string;
  vehicle: string;
  group: 'cars' | 'two-wheelers';
  segment: string;
  author: string;
  excerpt: string;
  paragraphs: string[];
  specs: ReviewSpec[];
  images: ReviewImage[];
}

/**
 * Curated vehicle review articles authored by Abhijeet Hingway.
 * Extracted faithfully from the archival review documents and photographs in `articles/`.
 */
export const vehicleReviews: VehicleReviewArticle[] = [
  {
    "slug": "mercedes-benz-s-class",
    "vehicle": "Mercedes-Benz S-Class",
    "group": "cars",
    "segment": "Luxury Sedan",
    "author": "Abhijeet Hingway",
    "excerpt": "Talk of the best luxury sedans and most of the times one ends up talking of Mercedes. A word class company that has produced so many cars and stands for status...",
    "paragraphs": [
      "Talk of the best luxury sedans and most of the times one ends up talking of Mercedes. A word class company that has produced so many cars and stands for status symbol with a car like S-Class. And when I got to drive the new variant, I was totally convinced that it is one of the best luxury cars one can have.",
      "It’s a car that is meant for elite and displays class all over. A large imposing grille and attractive headlamps, and a poised bodyline give it a typical German look. The car is built on aluminium and high-strength steel chassis to balance lightness with rigidity. All the crash structures around the passenger cell are steel but not the roof and the front section that uses aluminium and the use of aluminium has shed 100kgs for S-Class. New S-Class has a longer wheelbase and better interior room. The interior is a rich combination of wood and leather. The seats are large and cushy with armrests perfectly located. The seat adjustment on all four seats is offered as standard.",
      "It’s a chauffer driven car for sure. One enjoys the comfort and luxury on the rear seat than getting in the driver’s seat. I was not an exception to that. Thanks to the government’s ban on certain radar-based systems, the much-touted Magic Body Control doesn’t make it to India. And that’s sad for this is one of the defining character of the new S-Class. The system, according to Mercedes, uses cameras and radar to read the road ahead and alters the suspension characteristic to maintain an almost magic carpet like ride. The human recognition camera also misses out.",
      "What we do get is air suspension with two modes -Comfort and Sport. Comfort makes the car feel malleable and relaxed and this works particularly well at slow speeds. The Sports mode; used on twisting terrain, firms up the ride, and it also alters how the steering feels and reacts. The whole setup feels a lot stiff and on the same section of road. Although the driver involvement remains low thanks to hardly any feedback coming through either the steering or the car itself, the ride gets more confident even on straight road.",
      "S-Class houses a petrol V8 engine that displaces nearly 5000cc and develops 460PS of max power. The peak torque is 700Nm, which is a bonus, and thanks to it, on performance, the 0-60kmph run takes mere 2.9 seconds and the 100kmph mark is reached in below 6seconds. S-Class touches 200kmph in less than 20s and has a capacity to touch 250kmph. The braking is good and confidence inspiring. At high speeds the car stays stable and even on hard braking the straight line stability is appreciable thanks to the 19 inch wide tyres. A car measuring more than 5 meters long and light on weight, this is phenomenal performance.",
      "As of now, Mercedes will only bring in the S500 as a CBU. So, it’s expected to cost you around Rs 1.5crore. Now, with the plush, spacious and comfortable cabin, the outstanding fit and finish and the industrious attention to detail, this sort of money gives you a truly amazing engine. With new S-Class good has better and if you are hunting for an ultimate luxury sedan, the new S500 with a three pointed star is the car for you!"
    ],
    "specs": [
      {
        "label": "Estimated Price",
        "value": "Rs 1.5 crore"
      },
      {
        "label": "Engine",
        "value": "V8 petrol, 4-valves/cyl DOHC"
      },
      {
        "label": "Displacement",
        "value": "4663 cc"
      },
      {
        "label": "Max Power",
        "value": "460 PS @ 5250–5500 rpm"
      },
      {
        "label": "Max Torque",
        "value": "700 Nm @ 1800–3500 rpm"
      },
      {
        "label": "Power to Weight",
        "value": "209 PS/tonne"
      },
      {
        "label": "Gearbox",
        "value": "7-speed automatic"
      },
      {
        "label": "Suspension (F & R)",
        "value": "Air suspension"
      },
      {
        "label": "Brakes (F / R)",
        "value": "Ventilated discs"
      },
      {
        "label": "Tyres (F / R)",
        "value": "245/45 R19 / 275/40 R19"
      },
      {
        "label": "Kerb Weight",
        "value": "2200 kg"
      },
      {
        "label": "Fuel Tank Capacity",
        "value": "80 litres"
      },
      {
        "label": "0–100 kmph",
        "value": "5.7 s"
      },
      {
        "label": "0–400 m",
        "value": "13.8 s @ 167.5 kmph"
      },
      {
        "label": "Top Speed",
        "value": "250 kmph"
      },
      {
        "label": "Efficiency (City/Hwy/Overall)",
        "value": "6.4 / 11.1 / 7.6 kmpl"
      }
    ],
    "images": [
      {
        "src": "/images/articles/mercedes-benz-s-class/cover-v2.webp",
        "alt": "Mercedes-Benz S-Class — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 800
      },
      {
        "src": "/images/articles/mercedes-benz-s-class/01.webp",
        "alt": "Mercedes-Benz S-Class — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/mercedes-benz-s-class/03.webp",
        "alt": "Mercedes-Benz S-Class — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/mercedes-benz-s-class/04.webp",
        "alt": "Mercedes-Benz S-Class — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/mercedes-benz-s-class/05.webp",
        "alt": "Mercedes-Benz S-Class — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/mercedes-benz-s-class/06.webp",
        "alt": "Mercedes-Benz S-Class — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      }
    ]
  },
  {
    "slug": "volvo-s60",
    "vehicle": "Volvo S60",
    "group": "cars",
    "segment": "Luxury Sedan",
    "author": "Abhijeet Hingway",
    "excerpt": "Volvo is known more for its quality trucks and passenger carriers in India. But Volvo has much more in store to offer; the luxury cars! I got to drive one of the...",
    "paragraphs": [
      "Volvo is known more for its quality trucks and passenger carriers in India. But Volvo has much more in store to offer; the luxury cars! I got to drive one of the luxury sedans of Volvo, the S60. A face-lifted variant, that should appeal to a wider audience as the S60 now reflects an even stronger connect with the Volvo cars for earlier times. The new Volvo has some new things to offer. The distinctive vertical running lamps have given way to larger head lamps, which seem to inspire a wider, more pronounced grille. The bumper’s new, and the bonnet has deeper ridges. Except for the slightly redesigned alloys, the sides remain unchanged. Volvo has left the rear as it is along with boomerang-like tail lamps that have been a distinguishing element of the car. A unique identity!",
      "There are few changes in the cabin too. It now gets a TFT display replacing the analogue speedometer and tachometer. It does well to extend an upmarket feel to the cabin. The background colours and position of elements change when either of the three options – Performance, Elegance and Economy, are chosen. Choose Performance, and the tachometer assumes importance. The TFT instrument pod is crystal clear. The flat-fronted centre console contains a bank of buttons apart from a central keypad, flanked by four rotary controls. There seem like too many buttons on the centre console, giving it a cluttered look. With the inclusion of TFT display, the centre console should have been dressed with a more modern interface too. Especially, in case of the infotainment system and various other functions. Functions like the updated City Safety, which employs lasers to detect an impending frontal collision (at speeds up to 50kmph). It automatically applies the brakes to reduce impact.The seats are highly supportive. Done in a premium shade of leather, they call for care. Good space – that makes for a spacious feel, is interrupted at the rear by the small-ish windows. These windows seem to rob the rear occupants of some airiness or a feeling of space.",
      "A 210bhp, 2.4-litre D5 diesel engine, and a 163bhp, 2.0-litre D4 diesel engine power the S60 in India. The D4 assures a linear power delivery, and results in good performance. Driving predictably and smoothly, the 6-speed auto transmission of the S60 meets the demand. In the Sport mode, it has the engine revving fast. Some hesitation to shift up may show up on its part, it nevertheless underlines the engine's ability to rev up swiftly. Use of 'Tiptronic' helps with rapid shifts, the quick revving engine adding to the thrill of driving this car.",
      "A front-wheel drive layout, the S60 responds sharply to driver inputs. The steering is direct and aided by a strong front-end grip. Not quite like the rear-wheel drive cars in its segment, the S60 features a torque vectoring technology, which does not make it a dull handling car either. If bad roads were to upset the ride of the S60, on a variety of surfaces it rides well. And it’s known for its driving dynamics. Throw this Volvo into a corner and it holds the line without much fuss. Since all the power is sent to the front wheels only, there is a hint of understeer while approaching high-speed corners, but even then, things never go out of control. And even if they do, this sedan has enough safety features to keep you in control.",
      "Priced at Rs 34.5 lakh, ex-showroom, Delhi, the S60 may have cut down on style to appeal to a wider audience. But it lacks the class appeal and identity in that segment. It is however a car that is likeable, spacious and competent. Makes a strong alternative to the German luxury cars in its segment but needs to make a name to make a status statement."
    ],
    "specs": [
      {
        "label": "Power",
        "value": "163 bhp at 3500 rpm"
      },
      {
        "label": "Torque",
        "value": "40.7 kgm at 1500–2750 rpm"
      },
      {
        "label": "Gearbox",
        "value": "Six-speed automatic"
      },
      {
        "label": "Length x Width x Height",
        "value": "4635 x 1825 x 1484 mm"
      },
      {
        "label": "Wheelbase",
        "value": "2776 mm"
      },
      {
        "label": "Weight",
        "value": "1,665 kg"
      },
      {
        "label": "Tyres",
        "value": "215/50 R17"
      },
      {
        "label": "Brakes (Front / Rear)",
        "value": "Ventilated discs / Ventilated discs"
      },
      {
        "label": "Fuel Tank Capacity",
        "value": "67.5 litres"
      }
    ],
    "images": [
      {
        "src": "/images/articles/volvo-s60/cover-v2.webp",
        "alt": "Volvo S60 — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 800
      },
      {
        "src": "/images/articles/volvo-s60/02.webp",
        "alt": "Volvo S60 — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/volvo-s60/03.webp",
        "alt": "Volvo S60 — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/volvo-s60/04.webp",
        "alt": "Volvo S60 — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 720
      },
      {
        "src": "/images/articles/volvo-s60/05.webp",
        "alt": "Volvo S60 — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 792
      },
      {
        "src": "/images/articles/volvo-s60/06.webp",
        "alt": "Volvo S60 — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      }
    ]
  },
  {
    "slug": "hyundai-santa-fe",
    "vehicle": "Hyundai Santa Fe",
    "group": "cars",
    "segment": "SUV",
    "author": "Abhijeet Hingway",
    "excerpt": "Hyundai had its prominent presence in the small segment cars so far. With Verna, it made its presence in the luxury sedans. Hyundai had a decent SUV in the form...",
    "paragraphs": [
      "Hyundai had its prominent presence in the small segment cars so far. With Verna, it made its presence in the luxury sedans. Hyundai had a decent SUV in the form of Santa Fe, but it never clicked in that segment, thanks to its pricing that challenged the big German players and consumers opted for the German brand then.",
      "In 2014, Hyundai has come up with a new look Santa Fe that is 45mm lower with loads of chrome on the grille. Santa Fe now looks more trendy and masculine. Rear end too gets stylish styling with a smart cut that arcs across the tailgate. A new addition is headlights with xenon units that come lined with LED daytime running lamps. Santa Fe has a very generous cabin with a beige and brown plastic. And the overall quality can challenge Honda CR-V and Toyota Fortuner; its closest rivals. The front seats are very comfortable and so is the middle row with generous space. Accessing the last row is easy thanks to the folding middle row. It’s a genuine seven seater for sure. Last and middle row can fold itself to different combinations to generate good luggage space. Santa Fe gets dual zone climate control, air-con vents for all three rows, push-button start, cruise control, a rear view camera and 6 airbags (2 on the 4x2 models).",
      "New Santa Fe is powered by the same trusted 2.2-litre engine that gives 194bhp. The engine is powerful and the car surges ahead with a press of accelerator pedal. The 6-speed automatic transmission provides a good push but its exciting in manual mode for inspired driving. Santa Fe has a MacPherson strut at the front and multilink suspension at the rear that gives it better dynamics than before. There is still a fair amount of body roll but it handles well overall. The steering can be set up to match the effort you wish to put in. So; a comfort mode turns the steering light for city driving, a normal mode stiffens it and sport mode almost turns it into manual for precise steering. Automatic transmission has two options; a two wheel drive and a full time four wheel drive. The four wheel drive variant largely employs 2WD in normal driving cycles and can be tuned into 4WD. Few more driving aids come in such as a traction control system, vehicle stability management and electronic stability control. You also get hill start assist and hill descent control, which can be activated through a button on the dashboard.",
      "On the whole, the Santa Fe doesn't have much to offer enthusiasts but it makes a great choice as a cruiser. Like every Hyundai car, its loaded with features and offers crisp interiors. But again the price tag that is put up on Santa Fe, pushes it to compete with an Audi Q3 S. It scores more on most of the fronts but when it comes to brand value, Santa Fe might just be little expensive in this category with a price tag nearing 30lakh ex- showroom."
    ],
    "specs": [
      {
        "label": "Fuel",
        "value": "Diesel"
      },
      {
        "label": "Installation",
        "value": "Front, longitudinal"
      },
      {
        "label": "Type",
        "value": "4cyls, in-line, 2199cc, common rail turbo diesel"
      },
      {
        "label": "Power",
        "value": "194bhp at 3800rpm"
      },
      {
        "label": "Torque",
        "value": "44.5kgm at 1800-2500rpm"
      },
      {
        "label": "Type",
        "value": "Two-wheel drive / Four-wheel drive"
      },
      {
        "label": "Gearbox",
        "value": "6-speed manual / 6-speed auto"
      },
      {
        "label": "Length",
        "value": "4690mm"
      },
      {
        "label": "Width",
        "value": "1880mm"
      },
      {
        "label": "Height",
        "value": "1690mm"
      },
      {
        "label": "Wheel base",
        "value": "2700mm"
      },
      {
        "label": "NA",
        "value": "Ground clearance"
      },
      {
        "label": "Construction",
        "value": "Five door SUV, monocoque"
      },
      {
        "label": "Tyres",
        "value": "235/60 R18"
      },
      {
        "label": "Suspension Front",
        "value": "Independent, MacPherson struts"
      },
      {
        "label": "Suspension Rear",
        "value": "Independent, Multi-link"
      },
      {
        "label": "Type of power assist",
        "value": "Electric"
      }
    ],
    "images": [
      {
        "src": "/images/articles/hyundai-santa-fe/cover-v2.webp",
        "alt": "Hyundai Santa Fe — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 800
      },
      {
        "src": "/images/articles/hyundai-santa-fe/02.webp",
        "alt": "Hyundai Santa Fe — photograph 2 from Abhijeet Hingway's review",
        "width": 1024,
        "height": 614
      },
      {
        "src": "/images/articles/hyundai-santa-fe/03.webp",
        "alt": "Hyundai Santa Fe — photograph 3 from Abhijeet Hingway's review",
        "width": 940,
        "height": 650
      },
      {
        "src": "/images/articles/hyundai-santa-fe/04.webp",
        "alt": "Hyundai Santa Fe — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 850
      },
      {
        "src": "/images/articles/hyundai-santa-fe/05.webp",
        "alt": "Hyundai Santa Fe — photograph 5 from Abhijeet Hingway's review",
        "width": 940,
        "height": 650
      },
      {
        "src": "/images/articles/hyundai-santa-fe/06.webp",
        "alt": "Hyundai Santa Fe — photograph 6 from Abhijeet Hingway's review",
        "width": 973,
        "height": 650
      },
      {
        "src": "/images/articles/hyundai-santa-fe/07.webp",
        "alt": "Hyundai Santa Fe — photograph 7 from Abhijeet Hingway's review",
        "width": 660,
        "height": 372
      },
      {
        "src": "/images/articles/hyundai-santa-fe/08.webp",
        "alt": "Hyundai Santa Fe — photograph 8 from Abhijeet Hingway's review",
        "width": 660,
        "height": 372
      }
    ]
  },
  {
    "slug": "fiat-linea",
    "vehicle": "Fiat Linea 2014",
    "group": "cars",
    "segment": "Mid-Size Sedan",
    "author": "Abhijeet Hingway",
    "excerpt": "Auto Expo 2014 displayed many facelifts and Fiat Linea was one of them. It took Fiat two years to get the new look Linea into the Indian market but looking at...",
    "paragraphs": [
      "Auto Expo 2014 displayed many facelifts and Fiat Linea was one of them. It took Fiat two years to get the new look Linea into the Indian market but looking at the car, its worth the wait. I got into the driving seat to see gauge the transformation Fiat has achieved, and if it has what it takes to compete in this fiercely contested segment.",
      "The Linea has been one of the best looking mid-size sedans in its segment. And, this facelift does a great job of giving it a more premium look, while retaining the car’s dimensions. The top Emotion variant is loaded with chrome like the prominent two-stage grille. There is generous dose of chrome overall and around the back, a thick chrome strip adorns the bumper. The number plate shifts on the boot lid, underneath another lump of chrome with ‘Linea’ stamped on it. The rear bumper also gets a black faux diffuser section and indicators are positioned in the wing mirrors.",
      "Get inside the cabin that has a pleasant ambiance. An all-new dashboard that flaunts Italian flair. The new black and cream colour scheme with a glossy black finish for the central A/C vents and audio system; that are nicely integrated, looks nice. There is a soft-touch plastic on the dashboard and concealed ambient lighting illuminates the cabin in an orange light. The outer A/C vents now go now round to put on a premium feel and add a bit of character. The odometer consol has new dials and a big digital trip screen that gives you information on the fuel efficiency and mileage combinations at different speed. The perforated leather seats, both front and rear, offer good support. Legroom for rear passengers still feels short so does the headroom. Few notable add-ons like cruise control, auto headlamps, wipers, and a collapsible rear curtain add to the luxury.",
      "Under the hood the hearts of both the variants remain the same. The naturally aspirated 1.4-litre petrol is borrowed from the Linea Classic. The T-Jet has punchy mid-range that’s both useful and exciting for petrol although the little lag until 1,500rpm still exists. VGT-equipped, 1.3-litre Multijet diesel engine which now gets a bit more power at 92bhp and 21.3kgm is a trusted one serving the Linea for a long time. The engine utgives its best post 2,000rpm b gets noisy at 3,500rpm and continues to be till 5,000rpm redline. The five-speed gearbox operates nice and mechanical to use, and the clutch is light, which is helpful in stop and go traffic.",
      "Fiat Linea retains the dimensions though the ground clearance is now up to 190mm in certain models. Still, the ride quality and stability remains the same and inspires sporty driving. Fiat retains the hydraulic power steering and it handles the car well. Linea runs on wide 205/55 R16 tyres and that adds to the ride quality as well as stability.",
      "Linea now comes with pleasing looks though engines and mechanicals haven’t changed. Though the competition offers better rear-seat space, the Linea is still a comfortable car to own. The changes to the exterior and especially the interior, however, are what have really transformed this car to a premium one now. Provided the service is up to the mark, price range of Rs 7.6-9.8 lakh, the Linea can give a serious competition to the mid-sized sedans."
    ],
    "specs": [
      {
        "label": "Fuel",
        "value": "Petrol / Diesel"
      },
      {
        "label": "Installation",
        "value": "Front, transverse"
      },
      {
        "label": "Type",
        "value": "4-cyls, 1368cc, turbo-petrol / 4-cyls, 1248cc, turbo-diesel"
      },
      {
        "label": "Power",
        "value": "112bhp at 5000rpm / 92bhp at 4000rpm"
      },
      {
        "label": "Torque",
        "value": "21.1kgm at 2200rpm / 21.31kgm at 2000rpm"
      },
      {
        "label": "Gearbox",
        "value": "5-speed, manual"
      },
      {
        "label": "Length",
        "value": "4596mm"
      },
      {
        "label": "Width",
        "value": "1730mm"
      },
      {
        "label": "Height",
        "value": "1487 / 1494mm"
      },
      {
        "label": "Wheel base",
        "value": "2603mm"
      },
      {
        "label": "Weight",
        "value": "1258kg / 1268kg"
      },
      {
        "label": "Tank size",
        "value": "45 litres"
      }
    ],
    "images": [
      {
        "src": "/images/articles/fiat-linea/01.webp",
        "alt": "Fiat Linea 2014 — photograph 1 from Abhijeet Hingway's review",
        "width": 600,
        "height": 450
      },
      {
        "src": "/images/articles/fiat-linea/02.webp",
        "alt": "Fiat Linea 2014 — photograph 2 from Abhijeet Hingway's review",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/articles/fiat-linea/03.webp",
        "alt": "Fiat Linea 2014 — photograph 3 from Abhijeet Hingway's review",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/articles/fiat-linea/04.webp",
        "alt": "Fiat Linea 2014 — photograph 4 from Abhijeet Hingway's review",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/articles/fiat-linea/05.webp",
        "alt": "Fiat Linea 2014 — photograph 5 from Abhijeet Hingway's review",
        "width": 592,
        "height": 400
      }
    ]
  },
  {
    "slug": "toyota-etios-cross",
    "vehicle": "Toyota Etios Cross",
    "group": "cars",
    "segment": "Crossover Hatchback",
    "author": "Abhijeet Hingway",
    "excerpt": "Toyota has not tasted a huge success with its Etios brand; let it be the sedan or the hatch-back Liva. Keeping the same platform, Toyota showcased the cross...",
    "paragraphs": [
      "Toyota has not tasted a huge success with its Etios brand; let it be the sedan or the hatch-back Liva. Keeping the same platform, Toyota showcased the cross variant at Auto Expo 2014. Keeping the same Etios effect, the cross is beefed up with a rugged-looking body kit. The added body cladding imparts a serious aggressive look, and while it may look a bit over the top, it ensures that the Etios Cross stands out. The Etios Cross gets a matte black plastic band that goes right across from its chin, to the flanks and around the rear, thereby accumulating muscular chunks to the car. There are also pseudo skid plates with a dull silver finish adding to the aggressiveness. Roof rails, a spoiler at the rear and diamond-finish 15-inch alloy wheels all add to the Etios Cross’ appeal. Additionally, the ‘Etios Cross’ badge is prominently displayed on the boot lid and looks rather good. All of these add to the dimensions of the Etios Liva to lengthen the Cross by 120mm. It also gets 40mm wider and 45mm taller than the standard Liva.",
      "The Etios Cross keeps the interior identical to the Etios or the Etios Liva except for the instrument panel that goes black. The Etios Cross gets a central instrument cluster, the round AC vents, in-built music system and multi-functional steering wheel. It feels good and convenient to use the instrument panel. The Etios Cross also a special badging on its seats and the space is the same like the Etios Liva. The seats are comfortable and the rear is a bit tight for tall people. The boot also is well spaced in the Etios Cross with a total volume of 251 litres.",
      "The Etios Cross is available in two engine options of diesel and petrol. The 1.5-litre petrol engine (available only on the top-spec car) produces 89bhp and deals more with city drivability rather than outright power. Throttle response at lower revs is good and the car is quite peppy on the highway too. The 67bhp 1.4-litre diesel, on the other hand, feels more sedate and while turbo-lag isn’t much of an issue, you miss the mid-range punch when you floor the accelerator. The ride and handling is good and the suspension does a great job in keeping the car steady. The Etios Cross has 15-inch tyres, which is why the ground clearance has been increased by a mere 4mm. As a cross we expected the ground clearance to be increased, even the Cross Polo disappointed us with the same aspect.",
      "The diesel engine is extremely fuel-efficient as it returns about 15km/l in city driving. On the highway, it generally tends to return around 18kmpl.",
      "The Toyota Etios Cross is a well thought and designed car. It surely injects a lot of style to the bland Liva. But do not mistake it to be a small SUV that can take off roading easily. It’s just a sporty looking Liva that can excite you with its aggressive looks. The Toyota Etios Cross is expected to priced at 7.5lac (ex-showroom) and that will be considerably cheaper than its immediate rival, the VW Cross Polo. Looking at the matter, an upgrade from Liva, the Etios Cross is a good entry point to consumers looking for a macho car and it can definitely make up for the loss of aggression of Liva."
    ],
    "specs": [
      {
        "label": "Engine Type",
        "value": "1.5L DOHC petrol / 1.4L common-rail turbo-diesel"
      },
      {
        "label": "Power",
        "value": "89 bhp @ 5600 rpm / 67 bhp @ 3800 rpm"
      },
      {
        "label": "Torque",
        "value": "13.46 kgm @ 3000 rpm / 17.3 kgm @ 1800–2400 rpm"
      },
      {
        "label": "Drive / Gearbox",
        "value": "Front-wheel drive, 5-speed manual"
      },
      {
        "label": "Length x Width x Height",
        "value": "3895 x 1735 x 1555 mm"
      },
      {
        "label": "Wheelbase",
        "value": "2460 mm"
      },
      {
        "label": "Weight (Petrol / Diesel)",
        "value": "950 kg / 1030 kg"
      },
      {
        "label": "Tyres",
        "value": "185/60 R15"
      },
      {
        "label": "Fuel Tank Capacity",
        "value": "45 litres"
      }
    ],
    "images": [
      {
        "src": "/images/articles/toyota-etios-cross/03.webp",
        "alt": "Toyota Etios Cross — photograph 1 from Abhijeet Hingway's review",
        "width": 630,
        "height": 418
      },
      {
        "src": "/images/articles/toyota-etios-cross/01.webp",
        "alt": "Toyota Etios Cross — photograph 2 from Abhijeet Hingway's review",
        "width": 1024,
        "height": 680
      },
      {
        "src": "/images/articles/toyota-etios-cross/02.webp",
        "alt": "Toyota Etios Cross — photograph 3 from Abhijeet Hingway's review",
        "width": 650,
        "height": 336
      },
      {
        "src": "/images/articles/toyota-etios-cross/04.webp",
        "alt": "Toyota Etios Cross — photograph 4 from Abhijeet Hingway's review",
        "width": 1024,
        "height": 768
      },
      {
        "src": "/images/articles/toyota-etios-cross/05.webp",
        "alt": "Toyota Etios Cross — photograph 5 from Abhijeet Hingway's review",
        "width": 1024,
        "height": 591
      },
      {
        "src": "/images/articles/toyota-etios-cross/06.webp",
        "alt": "Toyota Etios Cross — photograph 6 from Abhijeet Hingway's review",
        "width": 1024,
        "height": 591
      },
      {
        "src": "/images/articles/toyota-etios-cross/07.webp",
        "alt": "Toyota Etios Cross — photograph 7 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/toyota-etios-cross/08.webp",
        "alt": "Toyota Etios Cross — photograph 8 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/toyota-etios-cross/09.webp",
        "alt": "Toyota Etios Cross — photograph 9 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      }
    ]
  },
  {
    "slug": "chevrolet-sail-sedan",
    "vehicle": "Chevrolet Sail Sedan",
    "group": "cars",
    "segment": "Compact Sedan",
    "author": "Abhijeet Hingway",
    "excerpt": "General Motors has a gamut of variants starting from entry level hatch backs to SUVs. But it doesn’t really has a variety in sedans. With Aveo going off the...",
    "paragraphs": [
      "General Motors has a gamut of variants starting from entry level hatch backs to SUVs. But it doesn’t really has a variety in sedans. With Aveo going off the shelf there was a scope for a sedan and GM has come up with what Maruti did with Swift and what Honda is coming up with Brio. A hatch back converted into sedan; the Sail gets its sedan avatar! Available in both diesel and petrol versions, I got to test the diesel Sail.",
      "It is just a proper upgrade of hatch back into sedan; so the styling gets conservative, though the combination of its split grille, uplifted headlamps and rising beltline look compact. Sail saloon looks neat, with the nicely arced roof flowing into the neatly incorporated and heavy looking rear end. Boot space is pretty impressive with the loading bay being well shaped to house bulk of luggage. The boot can be accessed through the foldable rear seats too like most of the sedans these days.",
      "Wide doors open the cabin Sail and things remain the same like U-VA. Plastic quality is decent and beige tones in the cabin spoil the look of the Sail as it hardly looks like a premium sedan. The dashboard tries to look flashy with the protruding centre console. The power window switches are uncomfortably positioned in front of the gear lever. Same goes with the small digital tachometer that finds itself in the left corner of the speedo consol. The lift-type door locks appear out dated but good on functionality. The horn buttons are also peculiarly placed at a specific position on the steering wheel. It gets irritation to find them while you are turning the steering wheel. Top variant Sails do get an audio system with Bluetooth audio streaming and telephony but you have to pay more for that! Seats are comfortable and have Sail offers a good leg space for driver as well as passengers. From a driver’s perspective, height adjustment and clutch dead pedal would have been a welcome. Like U-VA, the Sail comes with its fuel tank under the front seats, and this creates a natural footrest for the rear passengers. This layout makes some storage space under the rear seat. There is a lot of storage space in the doors and in the dash-board too.",
      "Sail runs on popular 1.3 Multijet engine that powers many of the diesel cars on Indian road. Keeping all the other specs constant, GM has managed to get the power delivery activated around 2000rpm. The smooth-shifting gearbox and well mated clutch makes the driving easy. At high speed the fun reduces though. There’s a prominent body roll and handling is not up to the mark. But the ride quality is much better than the younger sibling. Though both wear same footprints of 175/70 R 14 configuration, the suspension absorbed the nastiest of our potholes. Sail is easy on pocket as it offers an ARAI-test figure of 22kmpl.",
      "GM has made a genuine attempt to offer a good sedan in Sail. It looks smart, has a spacious cabin and a useable boot, and really impressive ride quality. The problem is the Sail is up against some very stiff competition from the Maruti Swift Dzire, Mahindra Verito, Toyota Etios and Tata Manza. And few of them fit in sub four meter criteria to reduce their shelf price. So it just comes down to the price war now. So should General Motors think of a sub four meter variant of Sail?"
    ],
    "specs": [
      {
        "label": "Fuel",
        "value": "Petrol/Diesel"
      },
      {
        "label": "Installation",
        "value": "Front, transverse"
      },
      {
        "label": "Type",
        "value": "1.2-litre petrol / 1.3 litre diesel"
      },
      {
        "label": "Power",
        "value": "85bhp at 6000rpm / 77bhp at 4000rpm"
      },
      {
        "label": "Torque",
        "value": "11.5kgm at 5000rpm / 20.9kgm at 1750rpm"
      },
      {
        "label": "Type",
        "value": "Front wheel drive"
      },
      {
        "label": "Gearbox",
        "value": "5-speed manual"
      },
      {
        "label": "Length",
        "value": "4249mm"
      },
      {
        "label": "Width",
        "value": "1690mm"
      },
      {
        "label": "Height",
        "value": "1503mm"
      },
      {
        "label": "Wheel base",
        "value": "2465mm"
      },
      {
        "label": "Tyres",
        "value": "175/70 R14"
      },
      {
        "label": "Suspension Front",
        "value": "Independent, McPherson strut"
      },
      {
        "label": "Suspension Rear",
        "value": "Non-independent, torsion beam"
      }
    ],
    "images": [
      {
        "src": "/images/articles/chevrolet-sail-sedan/01.webp",
        "alt": "Chevrolet Sail Sedan — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/02.webp",
        "alt": "Chevrolet Sail Sedan — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/03.webp",
        "alt": "Chevrolet Sail Sedan — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 811
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/04.webp",
        "alt": "Chevrolet Sail Sedan — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 763
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/05.webp",
        "alt": "Chevrolet Sail Sedan — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/06.webp",
        "alt": "Chevrolet Sail Sedan — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 849
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/07.webp",
        "alt": "Chevrolet Sail Sedan — photograph 7 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 803
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/08.webp",
        "alt": "Chevrolet Sail Sedan — photograph 8 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 826
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/09.webp",
        "alt": "Chevrolet Sail Sedan — photograph 9 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/10.webp",
        "alt": "Chevrolet Sail Sedan — photograph 10 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/11.webp",
        "alt": "Chevrolet Sail Sedan — photograph 11 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/12.webp",
        "alt": "Chevrolet Sail Sedan — photograph 12 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/13.webp",
        "alt": "Chevrolet Sail Sedan — photograph 13 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/14.webp",
        "alt": "Chevrolet Sail Sedan — photograph 14 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/chevrolet-sail-sedan/15.webp",
        "alt": "Chevrolet Sail Sedan — photograph 15 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      }
    ]
  },
  {
    "slug": "maruti-celerio-automatic",
    "vehicle": "Maruti Celerio Automatic",
    "group": "cars",
    "segment": "Hatchback",
    "author": "Abhijeet Hingway",
    "excerpt": "Maruti introduced the small car segment in India thirty years ago. In the last three decades, Maurti has come up with lot of models for Indian market and still...",
    "paragraphs": [
      "Maruti introduced the small car segment in India thirty years ago. In the last three decades, Maurti has come up with lot of models for Indian market and still hold a major share in small car segment which is its forte. In the 2014 Auto Expo, Maruti launched another small car that would eventually replace the Zen Estilo; the Celerio. And the most special aspect about this car is the manual automatic variant, that I got to drive.",
      "Designed in Japan, Celerio offers an updated version of the Suzuki grille and the wraparound headlights. A tall bumper adds some character keeping the rest of the design quite plain. The cabin is very generous and offers a good legroom and headroom for the driver. The rear end is little cramped and accommodates two only. The dashboard is a typical Maruti; well laid-out and functional. The gear lever comes positioned high up like Maruti Ritz. The glovebox is juset adequate and the boot is 235-litres. All but the base LXi variant get a 60:40 split rear seats to accommodate more luggage.",
      "Celerio houses a 1.0litre three cylinder K10 engine but with some modifications like higher compression, low friction valves and springs and the use of a low viscosity engine oil. The K10B, as it is called here, uses high pressure injectors with modified inlet to create wider spread of torque. And it can be observed with its response as you rev the engine up. The engine is married to an automatic gearbox which is called 'EZ Drive'. It eliminated the torque converter and uses an electronic control unit that manages hydraulic actuators to control clutch engagement and gearshifts. The basic five-speed gearbox is shared with the manual, to keep the costs low. The gearbox works well in auto mode with progressive gear shifting as you increase the speed. You can also shift gears manually in M-mode; you push the lever forward for a downshift and pull back for an upshift and it holds on till you want it to. The engine responds to acceleration well and touches 0-100 in 15.4seconds. Maruti claims a fuel efficiency of 23kmpl but a long test will prove it. The suspension is soft and absorbent and offers a good straight line stability. On corners Celerio gives you a fair amount of confidence.",
      "Celerio comes fully loaded with luxury offerings. The top-spec ZXi is visually distinguishable by its alloy wheels and body-coloured door handles. In its ZXi variant, the Celerio offers an integrated audio player with USB, aux-in and Bluetooth for telephone and audio streaming functions, steering controls for the audio system, electrically adjustable outside rear view mirrors, tilt-adjustable steering, a driver’s side airbag, rear wash/wipe and a rear defogger. ABS and front passenger air bags are not available on Celerio that will only be sold in LXi and VXi variants.",
      "Celerio will compete with Hyundai i10 mainly and would be offered at Rs 4.9lakh for the automatic ex- showroom New Delhi. Maruti has definitely done a great job to introduce a nice city car. It might not excite you with looks but it is smart, easy to drive, spacious and efficient. It's also a car that gets the basics right. Now all Maruti needs to do is to deliver is in time."
    ],
    "specs": [
      {
        "label": "Type",
        "value": "3 cyls, 998cc, petrol"
      },
      {
        "label": "Power",
        "value": "67bhp at 6000rpm"
      },
      {
        "label": "Torque",
        "value": "9.1kgm at 3500rpm"
      },
      {
        "label": "Gearbox",
        "value": "automated manual"
      },
      {
        "label": "Length",
        "value": "3600mm"
      },
      {
        "label": "Width",
        "value": "1600mm"
      },
      {
        "label": "Height",
        "value": "1560mm"
      },
      {
        "label": "Wheel base",
        "value": "2425mm"
      },
      {
        "label": "Boot volume",
        "value": "235 litres"
      },
      {
        "label": "Ground clearance",
        "value": "165mm"
      },
      {
        "label": "Weight",
        "value": "830kg"
      },
      {
        "label": "Tyres",
        "value": "LXI 155/60 R13 / VXI and above 165/70 R14"
      },
      {
        "label": "Suspension Front",
        "value": "McPherson strut with coil spring"
      },
      {
        "label": "Suspension Rear",
        "value": "Coupled torsion beam axle with coil spring"
      },
      {
        "label": "Type of power assist",
        "value": "Electronic"
      },
      {
        "label": "Brakes Front",
        "value": "ventilated discs"
      },
      {
        "label": "Brakes Rear",
        "value": "drums"
      },
      {
        "label": "Tank size",
        "value": "35 litres"
      }
    ],
    "images": [
      {
        "src": "/images/articles/maruti-celerio-automatic/07.webp",
        "alt": "Maruti Celerio Automatic — photograph 1 from Abhijeet Hingway's review",
        "width": 630,
        "height": 420
      },
      {
        "src": "/images/articles/maruti-celerio-automatic/01.webp",
        "alt": "Maruti Celerio Automatic — photograph 2 from Abhijeet Hingway's review",
        "width": 1190,
        "height": 648
      },
      {
        "src": "/images/articles/maruti-celerio-automatic/02.webp",
        "alt": "Maruti Celerio Automatic — photograph 3 from Abhijeet Hingway's review",
        "width": 768,
        "height": 432
      },
      {
        "src": "/images/articles/maruti-celerio-automatic/03.webp",
        "alt": "Maruti Celerio Automatic — photograph 4 from Abhijeet Hingway's review",
        "width": 630,
        "height": 420
      },
      {
        "src": "/images/articles/maruti-celerio-automatic/04.webp",
        "alt": "Maruti Celerio Automatic — photograph 5 from Abhijeet Hingway's review",
        "width": 630,
        "height": 420
      },
      {
        "src": "/images/articles/maruti-celerio-automatic/05.webp",
        "alt": "Maruti Celerio Automatic — photograph 6 from Abhijeet Hingway's review",
        "width": 630,
        "height": 420
      },
      {
        "src": "/images/articles/maruti-celerio-automatic/06.webp",
        "alt": "Maruti Celerio Automatic — photograph 7 from Abhijeet Hingway's review",
        "width": 630,
        "height": 420
      },
      {
        "src": "/images/articles/maruti-celerio-automatic/08.webp",
        "alt": "Maruti Celerio Automatic — photograph 8 from Abhijeet Hingway's review",
        "width": 630,
        "height": 420
      },
      {
        "src": "/images/articles/maruti-celerio-automatic/09.webp",
        "alt": "Maruti Celerio Automatic — photograph 9 from Abhijeet Hingway's review",
        "width": 540,
        "height": 360
      }
    ]
  },
  {
    "slug": "hyundai-eon-1-0",
    "vehicle": "Hyundai Eon 1.0",
    "group": "cars",
    "segment": "Small Car",
    "author": "Abhijeet Hingway",
    "excerpt": "When it was launched, the Eon from Hyundai turned out to be a stylish small car. It was powered by a 3-cylinder 800cc petrol engine that put it in the same class...",
    "paragraphs": [
      "When it was launched, the Eon from Hyundai turned out to be a stylish small car. It was powered by a 3-cylinder 800cc petrol engine that put it in the same class as the Maruti Alto (and the Alto 800 later). The 3-cylinder engine was a downsized version of the 1.1-litre irDE engine found on the Santro and the i10. It gave the Eon an ability to perform. Perform well under most conditions, except when the time came to squeeze more power out of the engine to quickly overtake. When the need for a quick maneouvre was felt, the 3-cylinder engine seemed to lack the grunt. The new 65bhp, 1-litre (Kappa) engine with double camshafts (available only on the Eon Magna+ variant) is noticeably more responsive than the older single overhead cam engine. The car feels decidedly peppy and quick over the 800cc variant. Apart from showing a better ability to overtake, the engine also feels enthusiastic and willing. There is less noise, and the car feels more refined. Gearshifts are smoother and easily accomplished. When it is time to brake, the Eon 1.0 seems to exert a stronger bite. The car's ability to shed speed inspires confidence.",
      "Apart from a better ability to retard as well as accelerate, the Eon 1.0 does not consume as much. If the extra valves present it with a better ability to breathe, they also an effect on the fuel efficiency of the car. The Eon 1.0 averaged 16.8kmpl under a mix of city and highway conditions. The suspension continues to set up with a bias towards comfort. The car rides well as low speeds. At high speeds, or when travelling over undulated surfaces at speed, the rear tends to bob. Enough to affect the ride quality. The tilt steering helps to achieve a commanding driving position. The steering feel however leaves to be desired. It does not weigh up with speed as much as it is expected to.",
      "Interiors",
      "Capable of seating four people in fair levels of comfort, the cabin of the Eon looks premium. Scoring over competition, the cabin offers practical touches in the form of cup holders, door pockets and a cubbyhole on the top of the dash. Flaunting good fit-finish standards, the V-shaped centre console draws attention. The contrasting silver highlights and big air-con dials also draw attention. The controls offer a good tactile feel. In terms of features, the Eon 1.0 – available in Magna+ trim, scores well. It may not be as well equipped as the top-end Sportz (available with 800cc engine only), but when compared with what the competition has to offer, the Eon 1.0 (with tilt adjustable power steering, 13-inch wheels, front power windows, and central locking), comes across as a car that is well equipped. What stands out however, is the stylish interior. It clearly echoes the stylish exterior.",
      "Exterior",
      "Stylish the Eon is without a doubt. Perhaps the most attractive looking car in its class, its stylish appearance is supported by a set of mad angles and curves, which look like they have been extracted from a far more expensive car and added to a car many sizes smaller. The styling of the Eon may not work to the liking of some, there is no doubting however, that it is the most stylish car in its class. The stylish appearance also presents the Eon with an ability to look costlier than it really is.",
      "Verdict",
      "At Rs 4,52 lakh on-road, Pune, the Eon 1.0 Magna+ is costlier than the 800cc (top-end) Eon Sportz. It is costlier than the 800cc Magna+ by Rs 35,000 approximately. For the extra pep the car offers, the extra price is justifiable. The Eon 1.0 Magna+ is clearly more enjoyable to drive than the 800cc Magna+ variant. The best part is, it does not lose out on fuel efficiency as much."
    ],
    "specs": [],
    "images": [
      {
        "src": "/images/articles/hyundai-eon-1-0/01.webp",
        "alt": "Hyundai Eon 1.0 — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 724
      },
      {
        "src": "/images/articles/hyundai-eon-1-0/02.webp",
        "alt": "Hyundai Eon 1.0 — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/hyundai-eon-1-0/03.webp",
        "alt": "Hyundai Eon 1.0 — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/hyundai-eon-1-0/04.webp",
        "alt": "Hyundai Eon 1.0 — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/hyundai-eon-1-0/05.webp",
        "alt": "Hyundai Eon 1.0 — photograph 5 from Abhijeet Hingway's review",
        "width": 907,
        "height": 612
      }
    ]
  },
  {
    "slug": "datsun-go",
    "vehicle": "Datsun GO",
    "group": "cars",
    "segment": "Hatchback",
    "author": "Abhijeet Hingway",
    "excerpt": "Datsun GO is set to hit the Indian roads. First market in the world to experience the re-launch of Datsun brand, the GO is a good looking car. It is a hatchback...",
    "paragraphs": [
      "Datsun GO is set to hit the Indian roads. First market in the world to experience the re-launch of Datsun brand, the GO is a good looking car. It is a hatchback that would compare well with a typical B-segment car in terms of dimensions. Sharing the line with Nissan Micra at Renault-Nissan Alliance’s plant at Oragadam on the outskirts of Chennai, the GO is said to share a good deal of componentry with the Micra.",
      "Drawing attention is a diamond-shaped grille and the swept-back lamps. Clear lines lend the GO its appearance, alternating between simplicity and purpose. The styling will appeal to most. The rear, with its small-ish windscreen and prominent lamps, contributes well to the styling theme that clearly alternates between simplicity and purpose. There is a considerable gap between the wheel arches and the tyres (155/70 R13). The gap makes one wonder if the makers of GO are hinting at buyers to upgrade to 14-inch tyres and alloys if they are keen to spend.",
      "The gap could also hint at the fact that the GO is an affordable small car. The interior employs a good deal of grey plastics. The standards of fit and finish are on par, but a sense of basic does show itself. The centre console, a part of the dashboard that varies in thickness to ensure weight saving, is devoid of a radio or CD player. Instead, there’s an aux-in audio input with a holder for a cell phone or an iPod. There’s an USB charging port too. Also located on the centre console is the 5-speed manual transmission gear shifter and a pull-type parking brake lever. Need to mention, to save cost, the glovebox is without a lid.",
      "Front seats make a single seat almost; the left seat being wider than the right, the purpose of which is tough to ascertain given the fact that the GO will seat four people apart from the driver. To this effect, the front has seat belts for two—the driver and front passenger. The switches, borrowed from the Micra, have a good tactile feel. Annoying is an attempt to save cost by placing the switches for front power windows beside the driver. Rear windows are manually wound, and the rear seat belts do not retract automatically!",
      "Flat rear seat has a short squab and offers decent comfort. The view ahead is limited by the bench-like front seat. There’s good leg room at the rear, and hints at a cabin that is spacious. Three are a squeeze at the rear, even though there is clever management of space, courtesy the slim seats and good number of storage spaces. Door pockets included. Absence of parcel shelf offers a good view of the rear windshield, which seems to lack inner rubber beading. Storage space is better than some of the B-segment cars. However it can get annoying to access the boot due to the lack of an external key lock. Access is through a lever near the driver’s seat, which is accessed by opening the right door!",
      "In terms of features, the GO gets neither ABS, nor airbags. There’s no rear wiper. The front wiper is a single unit. Even the rear head rests don’t look like they will be of much use. The horn is not very effective, and the grab handles at the top are missing. Non-adjustable, the steering is set higher. The gear lever is also set high, and back. Visibility is good, and the 1.2-litre, three-cylinder petrol engine borrowed from the Micra has the car responding eagerly to throttle inputs. Displaying good pep, a strong mid-range ensures good ‘go’. The engine does get vocal as the revs climb closer to 4000rpm, it also points at a need for better insulation to keep the engine noise away. An easy car the GO is to drive. It keeps up with the city traffic, and on the highway, three-digit speeds are arrived at without complaint. The transmission has a taller first ratio. The other ratios are suitably arranged to ensure good progress.",
      "Ride over ideal surfaces is good. A stiff edge does show through, coarse surfaces making themselves felt through an amount of noise that filters in. Big bumps tend to have some effect on the ride, the GO succeeding in presenting a big car feel. The power steering is light and offers decent feedback. Pushed, the GO displays an amount of body roll. Best to drive in a relaxed manner, the tyres offer good grip.",
      "With the starting price expected to be Rs 3.2 lakh, Datsun GO, to be sold through Nissan dealerships, is spacious and easy to drive. It may feel a bit basic, but will make a very good value for money."
    ],
    "specs": [],
    "images": [
      {
        "src": "/images/articles/datsun-go/01.webp",
        "alt": "Datsun GO — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 850
      },
      {
        "src": "/images/articles/datsun-go/02.webp",
        "alt": "Datsun GO — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/datsun-go/03.webp",
        "alt": "Datsun GO — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/datsun-go/04.webp",
        "alt": "Datsun GO — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/datsun-go/05.webp",
        "alt": "Datsun GO — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/datsun-go/06.webp",
        "alt": "Datsun GO — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/datsun-go/07.webp",
        "alt": "Datsun GO — photograph 7 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      }
    ]
  },
  {
    "slug": "bmw-s1000r",
    "vehicle": "BMW S1000R",
    "group": "two-wheelers",
    "segment": "Naked Superbike",
    "author": "Abhijeet Hingway",
    "excerpt": "BMW is known for big bikes and has done well on tracks thanks to the powerful bikes. One of them is the famous S 1000R that back in 2009, competed in superbike...",
    "paragraphs": [
      "BMW is known for big bikes and has done well on tracks thanks to the powerful bikes. One of them is the famous S 1000R that back in 2009, competed in superbike world championship. Recently the bike has come with a naked version, offering similar performance with ergonomics.",
      "Undoubtedly the BMW looks stunning and aggressive from every angle. The S1000R relies on an angular, cutting-edge industrial design theme. Overall quality and fit-finish is classy and typical German. The S1000R's front carries a set of unique, asymmetric headlights. Its traditional, instrumentation offer a sporty, white-back analogue rev-counter, while the digital display shows speed, a gear shift beacon, lap-timer and other performance settings along with the basics. The bike comes with beautifully shaped reach-adjustable control levers. There’s a compact fuel-tank, panels reaching down to cover the otherwise exposed frame sections. At the rear sits a dinky LED tail-lamp, S1000RR alike!",
      "The S1000R engine is inspired from the RR, a 999cc, four-stroke, liquid-cooled and fuel-injected engine. Then engine now gets revised camshafts, tweaked fuel-injection system and a retuned exhaust. Though de-tuned, the engine produces torque of 11.4kgm@9250rpm, developed 500rpm lower than on the RR. It revs smoothly, and cuts through the city traffic easily. The clutch feels perfect, as does the gearbox, thanks to the quickshifter. Throttle response stays sharp and aggressive even when riding outside ‘dynamic pro’ riding mode, another three softer modes available for riders looking for more versatality, including ‘rain’ for wet days that restricts power to 136bhp. BMW has loaded the top-end S1000R with lots of electronic riding aids, traction control and ABS, all help you stay in command.",
      "The S1000R is built on an aluminium twin-spar chassis, similar to the one on the RR but with slight modification. The 1000R comes with flat set handlebars, and adequate legroom despite its rear set footrests. A best part is semi-active electric suspension, with three setting offering a soft, medium and hard ride.Button controlled and effortlessly shifted on the go, ride quality is firm in all the modes. The BMW handles well and hitting the corners is absolute fun and enjoyable. Throughout the ride the bike is constantly planted to the tarmac even with light weight of 207kg.",
      "The braking system is a confidence booster. A set of 320mm, four piston radial mounted caliper front disc brakes, supported by a 220mm disc at the rear work in combination. The ABS system works great, and the brakes work in tandem to give solid bite with a reassuring feel at the lever. The S1000R also comes with top grade tyres front and rear, the bike gripping the road even when pushed to its limits",
      "All good things are expensive and so is this BMW bike! It is priced at a whopping Rs 22.83 lakh (ex-showroom, Mumbai) in India. Though very attractive and a dream to ride, BMW S1000R still remains a dream bike for most of the people. Indian motorcycle market is yet to be matured to take the naked sports bike that costs in 7digits! Still that does not take credit away from BMW to be a bike to dream of."
    ],
    "specs": [
      {
        "label": "Fuel",
        "value": "Petrol"
      },
      {
        "label": "Type",
        "value": "999cc, In-line, four-cylinder, liquid -cooled, four-stroke"
      },
      {
        "label": "Power",
        "value": "160bhp at 11000rpm"
      },
      {
        "label": "Torque",
        "value": "11.4kgm at 9250rpm"
      },
      {
        "label": "Power to weight",
        "value": "773bhp per tonne"
      },
      {
        "label": "Gearbox",
        "value": "6-speed, 1-down, 5-up"
      },
      {
        "label": "Length",
        "value": "2057mm"
      },
      {
        "label": "Width",
        "value": "845mm"
      },
      {
        "label": "Height",
        "value": "1228mm"
      },
      {
        "label": "Wheel base",
        "value": "1439mm"
      },
      {
        "label": "Wheels",
        "value": "10-spoke alloys"
      },
      {
        "label": "Tyres",
        "value": "120/70 x 17- 190/55 x 17 inches"
      },
      {
        "label": "Suspension Front",
        "value": "USD telescopic forks"
      },
      {
        "label": "Suspension Rear",
        "value": "Monoshock, alloy swingarm"
      },
      {
        "label": "Brakes Front",
        "value": "320mm discs (ABS)"
      },
      {
        "label": "Brakes Rear",
        "value": "220mm disc (ABS)"
      }
    ],
    "images": [
      {
        "src": "/images/articles/bmw-s1000r/01.webp",
        "alt": "BMW S1000R — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 854
      },
      {
        "src": "/images/articles/bmw-s1000r/02.webp",
        "alt": "BMW S1000R — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/bmw-s1000r/03.webp",
        "alt": "BMW S1000R — photograph 3 from Abhijeet Hingway's review",
        "width": 1020,
        "height": 676
      },
      {
        "src": "/images/articles/bmw-s1000r/04.webp",
        "alt": "BMW S1000R — photograph 4 from Abhijeet Hingway's review",
        "width": 853,
        "height": 1280
      },
      {
        "src": "/images/articles/bmw-s1000r/05.webp",
        "alt": "BMW S1000R — photograph 5 from Abhijeet Hingway's review",
        "width": 620,
        "height": 413
      },
      {
        "src": "/images/articles/bmw-s1000r/06.webp",
        "alt": "BMW S1000R — photograph 6 from Abhijeet Hingway's review",
        "width": 620,
        "height": 413
      }
    ]
  },
  {
    "slug": "triumph-bonneville",
    "vehicle": "Triumph Bonneville",
    "group": "two-wheelers",
    "segment": "Classic Cruiser",
    "author": "Abhijeet Hingway",
    "excerpt": "The Bonneville is the legendary motorcycle from the British motorcycle maker –Triumph. After the announcement of its arrival in India at the Auto Expo 2012, it...",
    "paragraphs": [
      "The Bonneville is the legendary motorcycle from the British motorcycle maker –Triumph. After the announcement of its arrival in India at the Auto Expo 2012, it will be on Indian roads along with rest of the lineup. This motorcycle is named after the famous American record holding ground, Bonneville Salt Flats. It was first introduced in 1959 and since then the motorcycle has gone through many mechanical and cosmetic changes, except for its traditional design and classic nature.",
      "Bonneville has its own charm and legacy to flaunt. It has universal appeal and its classic touch makes it stand tall in among the competition. Classic details abound in the round headlight, chrome-rich twin exhausts and simplistic tail-light, while the dual-tone paint and trendy alloy wheels only add character to the design. Triumph has even maintained the vintage look by giving the Bonneville a false carburetor body that gels with the fuel-injection hardware. There’s a single analogue speedometer with a digital display for the odometer and dual tripmeters. But a tachometer is missing in the standard equipment. Bonneville still keeps the old styled ignition key slot that is positioned beside the headlight and is difficult to access.Bonneville offers a nice upright seating posture. The seat is wide with adequate length to accommodate both, rider and pillion. In fact, the Bonneville’s nice, upright riding stance and well-placed footpegs are other factors that add up to make the Bonneville among the easiest big bikes to ride.",
      "The Bonneville is powered by 865cc air-cooled fuel-injected parallel twin engine which generates 68PS at 7500rpm and 68Nm of torque. The engine is coupled to 5-speed gearbox. Bonneville runs on light cast 17-inch wheels with 110/70 and 130/80 tyres at the front and rear respectively. Talking about its braking power, it gets single 310mm disc in the front and single 255mm disc in the rear along with Nissin 22-piston floating caliper. The Bonneville uses 41mm telescopic forks in the front and chromed twin shocks with adjustable preload in the rear.",
      "Performance is brisk from the word go and the wide power band pushes you to keep the throttle open with the dual exhausts generating a uniform hum. Bonneville crosses the 150kph barrier easily but with vibrations creep in if you rev the engine hard. Gear ratios are spaced up evenly and clutch is smooth too. Both help in inspired riding. Bonneville is built on old-school double-cradle frame. It definitely isn’t the liveliest of bikes in a series of quick corners, feeling better suited to cruising and sweeping bends. In town, though, the fairly large turning circle creates a bother.",
      "Triumph Bonneville is an eye-catchy bike. It looks big and performs great like any other cruiser. If you don’t aim top speed and track dynamics, the Bonneville could turn out to be the right bike for you. Triumph has been launched at Rs 5.7 lakh ex-showroom Delhi. The bike will be sold in India through completely-knocked-down (CKD) route through their plant in Gurgaon. Being the lowest priced Triumph in India, this product is expected to generate maximum number of sales for the British manufacturer. So far there is no one to compete the Bonneville for sure."
    ],
    "specs": [
      {
        "label": "Fuel",
        "value": "Petrol"
      },
      {
        "label": "Type",
        "value": "865cc, twin-cylinder, four-stroke, air-cooled"
      },
      {
        "label": "Bore/stroke",
        "value": "90/68mm"
      },
      {
        "label": "Power",
        "value": "67bhp at 7500rpm"
      },
      {
        "label": "Torque",
        "value": "6.93kgm at 5800rpm"
      },
      {
        "label": "Type",
        "value": "5-speed, 1-down, 4-up"
      },
      {
        "label": "Length",
        "value": "2115mm"
      },
      {
        "label": "Width",
        "value": "790mm"
      },
      {
        "label": "Height",
        "value": "1130mm"
      },
      {
        "label": "Wheel base",
        "value": "1490mm"
      },
      {
        "label": "Weight",
        "value": "225kg"
      },
      {
        "label": "Wheels",
        "value": "17-inch alloy"
      },
      {
        "label": "Tyres",
        "value": "110/70 x17 inches (front), 130/80 x 17-inches (rear)"
      },
      {
        "label": "Suspension Front",
        "value": "Telescopic forks"
      },
      {
        "label": "Suspension Rear",
        "value": "Shock absorbers, rectangle section swingarm"
      },
      {
        "label": "Brakes Front",
        "value": "310mm disc"
      },
      {
        "label": "Brakes Rear",
        "value": "255mm disc"
      },
      {
        "label": "Tank size",
        "value": "16 litres"
      }
    ],
    "images": [
      {
        "src": "/images/articles/triumph-bonneville/cover-v2.webp",
        "alt": "Triumph Bonneville — photograph 1 from Abhijeet Hingway's review",
        "width": 720,
        "height": 450
      },
      {
        "src": "/images/articles/triumph-bonneville/02.webp",
        "alt": "Triumph Bonneville — photograph 2 from Abhijeet Hingway's review",
        "width": 462,
        "height": 365
      },
      {
        "src": "/images/articles/triumph-bonneville/03.webp",
        "alt": "Triumph Bonneville — photograph 3 from Abhijeet Hingway's review",
        "width": 551,
        "height": 430
      },
      {
        "src": "/images/articles/triumph-bonneville/04.webp",
        "alt": "Triumph Bonneville — photograph 4 from Abhijeet Hingway's review",
        "width": 600,
        "height": 337
      }
    ]
  },
  {
    "slug": "harley-davidson-iron-883",
    "vehicle": "Harley-Davidson Iron 883",
    "group": "two-wheelers",
    "segment": "Cruiser",
    "author": "Abhijeet Hingway",
    "excerpt": "Harley Davidson is known more for the flashy and bulky bikes that flaunt the big bike brand. In the gamut, Harley still has a slick and cute bike named Iron 883...",
    "paragraphs": [
      "Harley Davidson is known more for the flashy and bulky bikes that flaunt the big bike brand. In the gamut, Harley still has a slick and cute bike named Iron 883. The reason it is popular in India is not just the cost but the size too. Since the introduction in 2009, Harley has seen a good success with Iron 833.",
      "It’s a modified look of Sportster with its ground clearance reduced by 21mm, blackened up completely to give a pitch black look. The handlebars are lowered and injected with near the menacing image to mould into the Iron 883. Frankly, it’s a modified Sportster changed into the Iron 883, with full attitude. Just a few subtle changes in key areas have transformed the 883 into a pleasing bike with a relaxed riding posture. Harley Davidson Iron 883 is tagged as an entry level HD motorcycle. The iron 883 is with basic and rugged styling that assures a second look where ever you stop. And thanks to the compact size, it can be moved in the city with ease. A nice and low saddle gives the right position to sit and view the road. But it has a very limited suspension movement so you don’t enjoy off-roading. But again one cant complaint about the ride, twist the throttle and there is a firm push to please the rider. HD Iron 883 houses a black coated engine, rear fender is chopped, headlamp visor is black, handle bar is low rise drag style and has a solo seat. The number plate peeping from side and front rubber forks gives it a retro style and cool look.",
      "A push of button gets the 883cc motor to life with a prominent roar. The engine comes with draft fuel injection system that makes it silent and responsive. The engine has enough power to take the bike to a cruising speed range with top speed of 173kmph. It’s not only about cruising on highway, Iron 883 is easy to ride in the town as well. The ride is not a daily commute vehicle especially when it comes to India, it’s a ride that makes you look and feel good, a typical HD culture. Rubber wrapping around thirteen spoke wheel goes well with the overall dark look of the motorcycle. Harley Iron 883 with its black matte finished color will be attracting younger riders. Riders with long height may feel the riding position to cramp. To make the ride cornering friendly Iron 833 has added the footpegs mid-mount to make you to slope while cornering. It gets some time to get used to though.",
      "The cornering gets easy and confidence inspiring thanks to the low height and wide tyres. 100/90-19 section at the front and 150/80B16 at rear gives a good comfortable ride. The braking is efficient and bike stops in a striking distance thanks to the discs on both the ends.",
      "Harley Davidson Iron 883 in India costs you Rs 6,50,000, ex showroom New Delhi. Its still one of the cheapest superbike you can own. Though the Harley Davidson Iron 883 will be an entry level sportster in the HD lineup but when the ride comes to India it’s a costly thing. You may get more bike for that price tag elsewhere but that wouldn’t be making a legendary machine like the Harley does. Ultimately it is brand you flaunt and the pride to take in possessing it."
    ],
    "specs": [
      {
        "label": "Engine",
        "value": "Air-cooled, Evolution"
      },
      {
        "label": "Displacement",
        "value": "883 cc"
      },
      {
        "label": "Engine Torque",
        "value": "70 Nm @ 3750 rpm"
      },
      {
        "label": "Bore x Stroke",
        "value": "76.2 mm x 96.8 mm"
      },
      {
        "label": "Compression Ratio",
        "value": "8.9:1"
      },
      {
        "label": "Fuel System",
        "value": "Electronic Sequential Port Fuel Injection (ESPFI)"
      },
      {
        "label": "Lubrication System",
        "value": "Dry-sump"
      },
      {
        "label": "Primary Drive",
        "value": "Chain, 34/57 ratio"
      },
      {
        "label": "Final Drive",
        "value": "Belt, 29/68 ratio"
      },
      {
        "label": "Clutch",
        "value": "Multi-plate, wet"
      },
      {
        "label": "Transmission",
        "value": "5-Speed"
      },
      {
        "label": "Front Forks",
        "value": "39 mm"
      },
      {
        "label": "Rear Shocks",
        "value": "Coil-over; preload dual-adjustable"
      },
      {
        "label": "Brakes (Caliper)",
        "value": "Dual-piston front, single-piston rear"
      },
      {
        "label": "Tyres (Front / Rear)",
        "value": "100/90-19 57H / 150/80B16 71H"
      },
      {
        "label": "Fuel Capacity",
        "value": "12.5 L"
      },
      {
        "label": "Oil Capacity",
        "value": "2.7 L"
      },
      {
        "label": "Kerb Weight",
        "value": "251 kg"
      }
    ],
    "images": [
      {
        "src": "/images/articles/harley-davidson-iron-883/01.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/02.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/03.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 3 from Abhijeet Hingway's review",
        "width": 960,
        "height": 1280
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/04.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/05.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 5 from Abhijeet Hingway's review",
        "width": 960,
        "height": 1280
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/06.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 6 from Abhijeet Hingway's review",
        "width": 884,
        "height": 803
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/07.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 7 from Abhijeet Hingway's review",
        "width": 645,
        "height": 541
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/08.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 8 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/09.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 9 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/10.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 10 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/11.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 11 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/12.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 12 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/harley-davidson-iron-883/13.webp",
        "alt": "Harley-Davidson Iron 883 — photograph 13 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      }
    ]
  },
  {
    "slug": "harley-davidson-street-750",
    "vehicle": "Harley-Davidson Street 750",
    "group": "two-wheelers",
    "segment": "Cruiser",
    "author": "Abhijeet Hingway",
    "excerpt": "Davidson Street 750 is a vibrant bike. It is the first new Harley Davidson after the V-Rod was born thirteen years ago. Made in India at the Harley's new...",
    "paragraphs": [
      "Davidson Street 750 is a vibrant bike. It is the first new Harley Davidson after the V-Rod was born thirteen years ago. Made in India at the Harley's new manufacturing setup at Bawal in Haryana, the Street 750 is still some time away from venturing into the market. For the start, it flaunts looks typical of a Harley Davidson; is long and low. Dominating the front is a bikini fairing. It surrounds a classic-looking round head lamp. Muscular, the Street 750 has the capability to grab attention. Mark a presence. The front forks have orange reflectors on them, in keeping with the Harley practice. The forks also get rubber boots. The wider handlebar is in keeping with the cruiser styling of the motorcycle. Instrumentation is a solitary dial, the speedo occupying a place of prominence.",
      "Quality grips remind of a Harley connection. The switches are well placed and offer a good tactile feel; but can be improved. Presenting the Street 750 its character is the teardrop shape tank holding 13litres of petrol with an offset filler lid. Distinctive looking is the tail section with a small lamp at the end. If the dual rear springs are finished in chrome, distinctive are the mechanicals – wheels, engine and the two exhaust pipes. They are finished in black. Riding on a 17-inch wheel at front, and 15-inch wheel at the rear, the Street 750 is powered by a 750cc two-cylinder, liquid cooled and fuel-injected engine. The two cylinders are arranged at an angle of 60 degree, and produce a peak torque of 60Nm at 4000rpm. Drive to the rear is via a toothed belt in a typical Harley style.",
      "Acceleration is strong, and the throttle response is prompt and quick. Emitting a throaty exhaust note, the Street 750 picks up speed without any fuss. Exerting a linear pull, it climbs into the three-digit territory without inducing vibrations. Speeds in the region of 120kmph and 140kmph fail to induce vibes. Even at good speeds, the motorcycle seems to have power in reserve. The engine feels eager, with a wider band of power, enough to make it easy to ride in town, or on an open road. Maximum speed is in the region of 180kmph. The ratios of the six-speed transmission complement the engine characteristics, and help realise a strong performance.",
      "The upright riding posture is comfortable. Feet are set forward in cruiser style. Engineered to have a better ground clearance and more suspension travel than the Harley Davidson motorcycles sold in India, the Street 750, having a wheelbase of 1534mm, is not a light motorcycle to ride. It is not nimble either. But then, it is not cumbersome either. The wider handlebar makes for good manoeuvrability. Manageable in the city, the behaviour of the motorcycle is neutral. The tyres offer good grip; they ensure good cornering abilities too. Weighing 222kgs the Street 750 rides well. The single ventilated discs at the front and rear succeed in stopping the motorcycle successfully. They however seem to lack in the bite they exert, and could provide more feel and assurance. The Street 750 could do well with the inclusion of ABS.",
      "At Rs 4.10 lakh, ex-showroom Delhi, the Street 750 succeeds in delivering the feel of a Harley Davidson. It is unmistakably a Harley Davidson. In comparison to other offering from Harley Davidson, the Street 750 makes very good value, and should therefore bring into its fold many new buyers to the Harley Davidson brand. There's no doubt that Harley could further elevate the quality and braking feel of the Street 750. The highlight is undoubtedly, the new engine, which delivers strong and smooth. Lends a refined feel to the motorcycle."
    ],
    "specs": [
      {
        "label": "Displacement",
        "value": "749 cc"
      },
      {
        "label": "Cylinders",
        "value": "2"
      },
      {
        "label": "Max Power",
        "value": "47 bhp"
      },
      {
        "label": "Max Torque",
        "value": "60 Nm"
      },
      {
        "label": "Bore / Stroke",
        "value": "85 mm / 66 mm"
      },
      {
        "label": "Valves Per Cylinder",
        "value": "4"
      },
      {
        "label": "Fuel System",
        "value": "Fuel Injection (Petrol)"
      },
      {
        "label": "Cooling System",
        "value": "Liquid Cooled"
      },
      {
        "label": "Transmission",
        "value": "6-speed Manual, Belt Drive"
      },
      {
        "label": "Clutch",
        "value": "Wet, multi-plate"
      },
      {
        "label": "Kerb Weight",
        "value": "222 kg"
      },
      {
        "label": "Length / Width",
        "value": "2225 mm / 815 mm"
      },
      {
        "label": "Wheelbase",
        "value": "1535 mm"
      },
      {
        "label": "Ground Clearance",
        "value": "145 mm"
      },
      {
        "label": "Seat Height",
        "value": "709 mm"
      },
      {
        "label": "Front / Rear Tyre",
        "value": "100/80-17 52H / 150/70-15 67H"
      }
    ],
    "images": [
      {
        "src": "/images/articles/harley-davidson-street-750/01.webp",
        "alt": "Harley-Davidson Street 750 — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 681
      },
      {
        "src": "/images/articles/harley-davidson-street-750/02.webp",
        "alt": "Harley-Davidson Street 750 — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 853
      },
      {
        "src": "/images/articles/harley-davidson-street-750/03.webp",
        "alt": "Harley-Davidson Street 750 — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 712
      },
      {
        "src": "/images/articles/harley-davidson-street-750/04.webp",
        "alt": "Harley-Davidson Street 750 — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 883
      },
      {
        "src": "/images/articles/harley-davidson-street-750/05.webp",
        "alt": "Harley-Davidson Street 750 — photograph 5 from Abhijeet Hingway's review",
        "width": 893,
        "height": 495
      }
    ]
  },
  {
    "slug": "kawasaki-ninja-300",
    "vehicle": "Kawasaki Ninja 300",
    "group": "two-wheelers",
    "segment": "Sportbike",
    "author": "Abhijeet Hingway",
    "excerpt": "Ninja has been an icon by itself when it comes to superbikes. Shading some cubic capacity, Ninja has been on offer in 250cc for quite a while. Now Kawasaki has...",
    "paragraphs": [
      "Ninja has been an icon by itself when it comes to superbikes. Shading some cubic capacity, Ninja has been on offer in 250cc for quite a while. Now Kawasaki has decided to add some meat into the engine and come up with a 300cc bike. The new Ninja 300 is loud and belligerent in its character unlike the sports-touring and comfort-oriented approach of the earlier Ninja 250R. It is inspired by the ZX-6R and the ZX-10R the way its built. Kawasaki has upgraded the 250R by launching the Ninja 300, while some markets continue with the refreshed 250R.",
      "The Ninja 300 is a sharp, compact and substantial looking motorcycle. Clean lines and edgy panels dominate the design. The slats in the front fairing are inspired from the 2013 Ninja 1400 GTR. The multi-spoke wheels and exhaust is heavily inspired from the 1400 GTR as well. The rear remains unchanged. The exposed sub-frame, the brushed aluminium foot pegs and the texture on the black plastic panels add flare to the motorcycle. Overall, the scaled down design is eye-catchy. The twin pod cluster has a logical layout. The large tachometer and small digital speedometer gels with the Ninja 300′s characteristics and the white backlight is pleasing. All the warning lights make their presence felt. Two trip-meters, a clock and a three pod sign in digital speedo meter flashes when you drive in economy mode. The switchgear and the palm grip is of high quality plastic and the piano black finish on every switch looks top class.",
      "The Kawasaki Ninja 300 comes with powerful twin-cylinder, liquid-cooled, fuel-injected, 296cc, 8-valve configuration. It delivers 39 PS at 11,000 RPM and 27 Nm of torque at 10,000 RPM. This all aluminium engine is derived from the Ninja 250R. The stroke has been lengthened for increasing the cubic capacity. The valves grow bigger and the pistons lighter. A new exhaust system and a sleeveless cylinder head has been added. The compression ratio has been reduced to increase the fuel efficiency. On performance, it manages to give adequate low-end torque to potter around town. The action stays between 6000-8000rpm and redlines at 13,000 without a hint of vibration. The engine is mated to a slick shifting 6-speed gearbox assisted by a slipper clutch which is light and progressive. The slipper clutch works precisely and does exactly what it is meant to do, aid confidence when riding hard on a windy twisty road. At any given speed, you can downshift and the wheels will not lock up.",
      "The chassis is borrowed from the 250R but the main tubes have been strengthened using high tensile steel for accompanying the more powerful engine. The chassis length has been shortened by 70 mm for better agility and braking. The new wheelbase adds more stability and traction. The chassis has been lowered by 5 mm but the weight has gone up by 3 kgs. The damping of the front and rear suspension has been revised, and it shows. The Ninja 300 feels more stable and is more communicative while changing directions at high speeds. The Ninja feels quite nimble when it comes to cutting through traffic. The 290 mm petal discs at the front and 220 mm petal disc at the rear with two-pot Nissin callipers on both sides do a good job of slowing down from high speeds. A bit more would have been appreciated; may be an ABS!",
      "The Ninja is back and with a bang and proves to be a complete all-rounder. The motorcycle is on top of the chart when it comes to practicality, daily usability and overall comfort which makes it a real strong contender. However, given the high pricing and lack of ABS might disappoint the enthusiasts. Nevertheless, Ninja has its own fan following to keep it popular like ever!"
    ],
    "specs": [
      {
        "label": "Engine",
        "value": "296cc, 8-valve, parallel-twin DOHC"
      },
      {
        "label": "Power",
        "value": "39 PS @ 11,000 RPM"
      },
      {
        "label": "Torque",
        "value": "27 Nm @ 10,000 RPM"
      },
      {
        "label": "Transmission",
        "value": "6-speed manual with slipper clutch"
      },
      {
        "label": "0–100 km/hr",
        "value": "7 seconds"
      },
      {
        "label": "Top Speed",
        "value": "170 km/hr"
      },
      {
        "label": "Fuel Consumption",
        "value": "25 km/l"
      },
      {
        "label": "Suspension",
        "value": "Telescopic forks (Front), 5-speed Uni-Trak (Rear)"
      },
      {
        "label": "Tyres",
        "value": "110/70/17 (Front), 140/70/17 (Rear)"
      },
      {
        "label": "Brakes",
        "value": "290 mm petal disc (Front), 220 mm petal disc (Rear)"
      },
      {
        "label": "Length x Width x Height",
        "value": "2015 x 715 x 1110 mm"
      },
      {
        "label": "Wheelbase",
        "value": "1405 mm"
      },
      {
        "label": "Ground Clearance",
        "value": "140 mm"
      },
      {
        "label": "Fuel Tank Capacity",
        "value": "17 litres"
      },
      {
        "label": "Kerb Weight",
        "value": "172 kg"
      }
    ],
    "images": [
      {
        "src": "/images/articles/kawasaki-ninja-300/cover-v2.webp",
        "alt": "Kawasaki Ninja 300 — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 800
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/02.webp",
        "alt": "Kawasaki Ninja 300 — photograph 2 from Abhijeet Hingway's review",
        "width": 750,
        "height": 513
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/03.webp",
        "alt": "Kawasaki Ninja 300 — photograph 3 from Abhijeet Hingway's review",
        "width": 728,
        "height": 896
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/04.webp",
        "alt": "Kawasaki Ninja 300 — photograph 4 from Abhijeet Hingway's review",
        "width": 750,
        "height": 1000
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/05.webp",
        "alt": "Kawasaki Ninja 300 — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 859
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/06.webp",
        "alt": "Kawasaki Ninja 300 — photograph 6 from Abhijeet Hingway's review",
        "width": 800,
        "height": 600
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/07.webp",
        "alt": "Kawasaki Ninja 300 — photograph 7 from Abhijeet Hingway's review",
        "width": 530,
        "height": 404
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/08.webp",
        "alt": "Kawasaki Ninja 300 — photograph 8 from Abhijeet Hingway's review",
        "width": 600,
        "height": 400
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/09.webp",
        "alt": "Kawasaki Ninja 300 — photograph 9 from Abhijeet Hingway's review",
        "width": 423,
        "height": 600
      },
      {
        "src": "/images/articles/kawasaki-ninja-300/10.webp",
        "alt": "Kawasaki Ninja 300 — photograph 10 from Abhijeet Hingway's review",
        "width": 600,
        "height": 551
      }
    ]
  },
  {
    "slug": "suzuki-inazuma",
    "vehicle": "Suzuki Inazuma",
    "group": "two-wheelers",
    "segment": "Naked Twin",
    "author": "Abhijeet Hingway",
    "excerpt": "Suzuki is known worldwide for power bikes and the iconic Hayabusa and Intruder are the hot selling bike in its category. Still, Suzuki has few other bikes that...",
    "paragraphs": [
      "Suzuki is known worldwide for power bikes and the iconic Hayabusa and Intruder are the hot selling bike in its category. Still, Suzuki has few other bikes that would attract the power bike lovers. One of such is the Inazuma that is launched in India in 2014. And being a Suzuki, it really looks different! Love it or hate it, as far as characteristic goes, the Inazuma displays the style with class.",
      "Inazuma looks different for sure. It’s got solid presence for this class of bike; its modern huge bulk makes it stand out in any parking lot. The bike offers smart and legible equipments with a high quality adjustable front brake lever that adds to the rider’s confidence. The look loses its charm a little with the old fashioned three spoked alloy wheels. The wide seat is comfortable and accommodates rider and pillion well. The pillion specially is quite comfortable here as compared to the rest of the bikes where the pillion has an awkward high seating. Two separate exhausts look stylish and add muscle to the rear end of the bike.",
      "Inazuma is powered by four-stroke, 248cc liquid-cooled engine. It’s a refined unit having under-square cylinders (53.5x55.2mm bore and stroke), tuned to produce 24bhp at 8500rpm. Peak torque of 2.24kgm is generated at 6500rpm. The power delivery is smooth and linear and is helped with the slick six-speed transmission. Clutch action is light and the gears are well spaced.",
      "Inazuma Accelerates fast and can prove handy in the city traffic. It gets a little tough to manage the bike in city thanks to its size but it’s a matter of getting used to. Still Inazuma surprises you as it touches the three digit mark on speedo quite easily. The engine delivers a good power and is vibration free helping the bike to top speed around 150kmph. In the sixth gear the engine tends to give up once you reach close to 11,000rpm. Till then the ride is an absolute pleasure.",
      "Along with a comfortable seating, the Inazuma has telescopic front forks and a hydraulic monoshock at the rear, separated by quite a long wheelbase, 1430mm. Handling is good and so is the ride quality. The bike feels planted to the ground thanks to the kerb weight of 183kg. Inazuma scores over its direct rival, the Kawasaki Ninja 300 in riding and comfort thanks to commuter friendly and back upright riding position. Wide footwear of 110/80x17 at front and 140/70x17 at rear help in road grip and rider comfort. Disc brakes on both the ends too inspire the rider and wide discs provide a decent bite to the brake pads to control the bike. A long test would give us the exact fuel efficiency that is expected around 35kmpl.",
      "Suzuki has always given good bikes to Indian market. Though most of them don’t look attractive; like Inazuma, there is a lot beyond it to experience. With Inazuma, Suzuki has tried to offer a bike that is comfortable to ride and can be used for commuting unlike most of the power bikes in this category. Priced competitively, just above Rs 3,00,000 (ex-showroom, Pune), Inazuma takes on directly with Honda CBR 250, KTM Duke and Kawasaki. Apart from looks there is nothing where Inazuma falls short; but these days, that’s what the youth considers first in when they buy a bike."
    ],
    "specs": [
      {
        "label": "Type",
        "value": "248cc, parallel-twin, liquid-cooled four-stroke"
      },
      {
        "label": "Power",
        "value": "24bhp at 8500rpm"
      },
      {
        "label": "Torque",
        "value": "2.24kgm at 6500rpm"
      },
      {
        "label": "Type",
        "value": "6-speed, 1-down, 5-up"
      },
      {
        "label": "Length",
        "value": "2145mm"
      },
      {
        "label": "Width",
        "value": "760mm"
      },
      {
        "label": "Height",
        "value": "1075mm"
      },
      {
        "label": "Wheel base",
        "value": "1430mm"
      },
      {
        "label": "Weight",
        "value": "183kg"
      },
      {
        "label": "Wheels",
        "value": "17-inch 3-spoke alloy"
      },
      {
        "label": "Tyres",
        "value": "110/80x17 , 140/70x17"
      },
      {
        "label": "Suspension Front",
        "value": "Telescopic forks"
      },
      {
        "label": "Suspension Rear",
        "value": "Hydraulic monoshock, box section swingram"
      },
      {
        "label": "Brakes Front",
        "value": "290mm disc"
      },
      {
        "label": "Brakes Rear",
        "value": "240mm disc"
      }
    ],
    "images": [
      {
        "src": "/images/articles/suzuki-inazuma/cover-v2.webp",
        "alt": "Suzuki Inazuma — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 800
      },
      {
        "src": "/images/articles/suzuki-inazuma/02.webp",
        "alt": "Suzuki Inazuma — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/suzuki-inazuma/03.webp",
        "alt": "Suzuki Inazuma — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/suzuki-inazuma/04.webp",
        "alt": "Suzuki Inazuma — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/suzuki-inazuma/05.webp",
        "alt": "Suzuki Inazuma — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/suzuki-inazuma/06.webp",
        "alt": "Suzuki Inazuma — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/suzuki-inazuma/07.webp",
        "alt": "Suzuki Inazuma — photograph 7 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/suzuki-inazuma/08.webp",
        "alt": "Suzuki Inazuma — photograph 8 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      }
    ]
  },
  {
    "slug": "honda-activa-125",
    "vehicle": "Honda Activa 125",
    "group": "two-wheelers",
    "segment": "Scooter",
    "author": "Abhijeet Hingway",
    "excerpt": "Honda has produced the most popular gear-less two wheeler so far under the brand name Activa. Since the introduction, the Activa has gone through lot of changes...",
    "paragraphs": [
      "Honda has produced the most popular gear-less two wheeler so far under the brand name Activa. Since the introduction, the Activa has gone through lot of changes and modification. Currently running on 110c engine, it has now graduated to 125cc engine. It’s a new category of powerful scooters and Honda is all set to cash in with the proven Activa brand.",
      "Like the 110 that’s running now, the 125 follows a more conservative but with finesse. The chrome on the front apron and the new one piece tail lamp with integrated turn indicators is something new on Activa brand so far. Get on the seat and the new Activa feels much better than the old one. The seating is upright and the Activa 125 feels like a big scooter. A large comfortable seat gives a good view to the rider and comfort to the pillion. There is digital-part-analogue instrumentation with digital display for odo, trip and fuel and an analogue readout for the speed. The instrumentation looks trendy and attractive. The grips, the levers and the switchgear, however, are similar to the Activa, and function well. The Activa 125 has a large floorboard and 18litre underseat stowage which is quite handy for the user.",
      "The new Activa has a better engine. The 125cc motor is based on the 110cc engine that powers both the Activa and the Activa i and it only makes 0.6PS more. But, the torque is higher at a little over 10Nm, and you feel the difference the moment you accelerate. The Activa 125 is condsiderably quick in city and zipping through the traffic is easy. Activa top speeds at 90kmph and is composed at high rpm. The CVT is borrowed from the Activa 110 and it helps in riding.",
      "The Activa 125 is offered in two variants; standard and deluxe. The Deluxe gets alloy wheels and a front disc brake, while the standard has steel rims and a drum at the front. Both versions get tubeless tyres and telescopic forks upfront. And like the Aviator, the Activa 125 uses a 10inch rear wheel while a 12inch wheel in the front. I wonder what sense it makes but the only aspect would be the application of CVT on the rear wheel that forces to maintain the 10inch diameter. And the front suspension is inspired from the Aviator, so the arrangement is maintained for using the telescopic forks; keeping the 12inch tyre at the front. Two different tyre sizes do not hamper the ride quality or even the handling. The ride is actually better than the Activa 110. The Deluxe variant has a disc brake in front and it helps in controlling the scooter well. And like always; the best way to control the Activa 125 is to rely on CBS or Combined Braking System.",
      "Overall, Honda has taken genuine efforts in upgrading the Activa. It is just not a face lift but they have come out with a better product. Activa has been the flagship variant for Honda and people still trust the name. The Activa 125 is a much better scooter than the 110 version. Honda has priced it quite competitively with Rs.45,500 ex-showroom for the base model and Rs.48,000 for the Deluxe one. It’s now time to say good bye to 110 and welcome the new 125 that is a serious competition to Suzuki Access and Swish."
    ],
    "specs": [
      {
        "label": "Engine Type",
        "value": "4-stroke, air-cooled, SI engine"
      },
      {
        "label": "Displacement",
        "value": "124.9 cc"
      },
      {
        "label": "Max Power",
        "value": "6.38 kW (8.6 bhp) @ 6500 rpm"
      },
      {
        "label": "Max Torque",
        "value": "10.12 Nm @ 5500 rpm"
      },
      {
        "label": "Transmission",
        "value": "V-Matic"
      },
      {
        "label": "Starting",
        "value": "Self & Kick"
      },
      {
        "label": "Front Suspension",
        "value": "Telescopic suspension"
      },
      {
        "label": "Rear Suspension",
        "value": "Spring-loaded hydraulic type"
      },
      {
        "label": "Frame",
        "value": "Underbone type"
      },
      {
        "label": "Dimensions (L x W x H)",
        "value": "1814 x 704 x 1151 mm"
      },
      {
        "label": "Wheelbase",
        "value": "1260 mm"
      },
      {
        "label": "Ground Clearance",
        "value": "155 mm"
      },
      {
        "label": "Seat Height",
        "value": "765 mm"
      },
      {
        "label": "Tyres (Front / Rear)",
        "value": "90/90-12 / 90/100-10"
      },
      {
        "label": "Front Brake",
        "value": "190 mm disc (optional) / 130 mm drum"
      },
      {
        "label": "Rear Brake",
        "value": "130 mm drum (CBS)"
      }
    ],
    "images": [
      {
        "src": "/images/articles/honda-activa-125/06.webp",
        "alt": "Honda Activa 125 — photograph 1 from Abhijeet Hingway's review",
        "width": 630,
        "height": 410
      },
      {
        "src": "/images/articles/honda-activa-125/01.webp",
        "alt": "Honda Activa 125 — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 821
      },
      {
        "src": "/images/articles/honda-activa-125/02.webp",
        "alt": "Honda Activa 125 — photograph 3 from Abhijeet Hingway's review",
        "width": 1000,
        "height": 667
      },
      {
        "src": "/images/articles/honda-activa-125/03.webp",
        "alt": "Honda Activa 125 — photograph 4 from Abhijeet Hingway's review",
        "width": 580,
        "height": 420
      },
      {
        "src": "/images/articles/honda-activa-125/04.webp",
        "alt": "Honda Activa 125 — photograph 5 from Abhijeet Hingway's review",
        "width": 650,
        "height": 433
      },
      {
        "src": "/images/articles/honda-activa-125/05.webp",
        "alt": "Honda Activa 125 — photograph 6 from Abhijeet Hingway's review",
        "width": 650,
        "height": 433
      }
    ]
  },
  {
    "slug": "yamaha-alpha",
    "vehicle": "Yamaha Alpha",
    "group": "two-wheelers",
    "segment": "Scooter",
    "author": "Abhijeet Hingway",
    "excerpt": "Yamaha so far has been known more for sporty bikes. Few years back Yamaha introduced the first scooter for India; targeting the females; the Ray. It could not do...",
    "paragraphs": [
      "Yamaha so far has been known more for sporty bikes. Few years back Yamaha introduced the first scooter for India; targeting the females; the Ray. It could not do the numbers that Activa or Dio did, so it made Yamaha think seriously of introducing a unisex scooter. And they did so in Auto Expo 2014, with the launch of Alpha. It is an improved scooter over the Ray and a lot of thought is put in to make it a perfect unisex scooter.",
      "At a glance, Alpha looks very attractive. The front apron slightly overlaps the indicators creating the dummy air vent, followed by the rear that shows a smartly placed tail-light and trafficators. It’s a custom made family scooter to attract the middle aged people with contemporary styling. It is a compact scooter where a lot of thought has been put in and it displays in many ways. The Alpha gets a wider but slightly lower seat that turns out to be very convenient for ladies. Standing up on a signal with both legs touching the ground is no more pain for stout riders. The Alpha get a halogen powered headlight placed on the handlebar and clear lens indicators on the front apron. Instruments are bold and attractively placed. Speedo reads till 120kph and the economy zone lies between 30 to 50kph. Alpha has typical palm grips, switches and control levers with operational mirrors similar to the ones seen on the Ray. A solitary bag hook is placed under the seat. The storage under the seat is good 21 litres, that is more than Ray and can accommodate a helmet easily. Alpha has a smartly designed tail, and a neatly placed exhaust encased with a textured shroud.",
      "The Alpha uses a four-stroke, 113cc, single-cylinder air-cooled engine. Peak power generated is like Ray, with 7bhp@7500rpm and 0.82kgm of peak torque at 5000rpm. The rear wheels are powered through a CVT system. The 113cc scooter accommodates the rider and pillion comfortably with an upright seating position. The engine gets into fire with a silent muffle and the acceleration is gradual thanks to the Throttle Position Sensor (TPS). Alpha is built on a steel underbone type chassis, with telescopic front fork suspension and a rear monoshock, with engine adding up as a stressed member of the frame. The pillion too is quite comfortable throughout the ride as Alpha moves on bad roads. The 130mm front and rear drum brakes manage the braking activity quite well. 90/100 x 10 inch tyres at front and rear give a decent grip and cushion. Alpha is promising a fuel efficiency of 62kmpl but a detailed test ride will confirm it.",
      "While the Ray was targeted at female riders and the Ray Z was aimed at the youth, the Alpha’s primary customers would be families. The Yamaha Alpha is priced attractively at Rs. 49,518/- (ex-showroom, Delhi) and will directly challenge the Honda Acitva. It is not richly featured like TVS Jupiter but still it would turn out to be a good value for money scooter. While scooter enthusiasts continue to wait for a powerful 125cc scooter from Yamaha, Alpha can settle down in the mid-age segment that it is clearly targeting."
    ],
    "specs": [
      {
        "label": "Displacement",
        "value": "113cc"
      },
      {
        "label": "Engine",
        "value": "Air-cooled, 4-stroke, SOHC, 2-valve"
      },
      {
        "label": "Maximum Power",
        "value": "7 BHP @ 7500 rpm"
      },
      {
        "label": "Maximum Torque",
        "value": "8.1 NM @ 5000 rpm"
      },
      {
        "label": "Gears",
        "value": "Automatic"
      },
      {
        "label": "Clutch",
        "value": "Dry, centrifugal automatic"
      },
      {
        "label": "Bore",
        "value": "50"
      },
      {
        "label": "Stroke",
        "value": "57.8"
      },
      {
        "label": "Chassis Type",
        "value": "Steel pipe underbone"
      },
      {
        "label": "Cooling Type",
        "value": "Air Cooling"
      },
      {
        "label": "Length",
        "value": "1795.00 mm"
      },
      {
        "label": "Width",
        "value": "675.00 mm"
      },
      {
        "label": "Height",
        "value": "1124.00 mm"
      },
      {
        "label": "Weight",
        "value": "104.00 kg"
      },
      {
        "label": "Ground Clearance",
        "value": "128.00 mm"
      },
      {
        "label": "Fuel Tank",
        "value": "5.20 ltrs"
      },
      {
        "label": "Wheelbase",
        "value": "1270.00 mm"
      },
      {
        "label": "Headlamp",
        "value": "12V 35W/35W"
      },
      {
        "label": "Battery Type",
        "value": "Maintenance Free"
      },
      {
        "label": "Wheel Size",
        "value": "90/100-10 (53J) / 90/100-10 (53J) mm"
      },
      {
        "label": "Suspension(Front)",
        "value": "Telescopic"
      },
      {
        "label": "Suspension(Rear)",
        "value": "Unit swing"
      },
      {
        "label": "Brakes",
        "value": "Drum"
      },
      {
        "label": "Brakes(Rear)",
        "value": "Drum"
      }
    ],
    "images": [
      {
        "src": "/images/articles/yamaha-alpha/cover-v2.webp",
        "alt": "Yamaha Alpha — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 800
      },
      {
        "src": "/images/articles/yamaha-alpha/01.webp",
        "alt": "Yamaha Alpha — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/yamaha-alpha/02.webp",
        "alt": "Yamaha Alpha — photograph 3 from Abhijeet Hingway's review",
        "width": 960,
        "height": 1280
      },
      {
        "src": "/images/articles/yamaha-alpha/03.webp",
        "alt": "Yamaha Alpha — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/yamaha-alpha/05.webp",
        "alt": "Yamaha Alpha — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/yamaha-alpha/06.webp",
        "alt": "Yamaha Alpha — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/yamaha-alpha/07.webp",
        "alt": "Yamaha Alpha — photograph 7 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/yamaha-alpha/08.webp",
        "alt": "Yamaha Alpha — photograph 8 from Abhijeet Hingway's review",
        "width": 960,
        "height": 1280
      },
      {
        "src": "/images/articles/yamaha-alpha/09.webp",
        "alt": "Yamaha Alpha — photograph 9 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/yamaha-alpha/10.webp",
        "alt": "Yamaha Alpha — photograph 10 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/yamaha-alpha/11.webp",
        "alt": "Yamaha Alpha — photograph 11 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      }
    ]
  },
  {
    "slug": "suzuki-lets",
    "vehicle": "Suzuki Let's",
    "group": "two-wheelers",
    "segment": "Scooter",
    "author": "Abhijeet Hingway",
    "excerpt": "Honda upgraded the best selling Activa to 125cc recently. It was the time for Suzuki to come up with something new. And after dominating the 125cc scooter...",
    "paragraphs": [
      "Honda upgraded the best selling Activa to 125cc recently. It was the time for Suzuki to come up with something new. And after dominating the 125cc scooter segment, Suzuki finally got into the 110cc race. It was announced in the Auto Expo 2014 and now here it is on the offering, Suzuki Lets.",
      "Lets follows the traditional Suzuki design style of sharp edges and cuts. It offers a good proportion for both the genders. Deeply cut silhouettes on the front apron under the scooter’s clear lens front indicators flow down in a straight line and Let’s looks handsome. Analogue gauges are well laid out with an easily legible speedometer, odometer and an offset fuel gauge set around other icons. The instrument cluster can be better as it retains the bland flavor of Access and Swish. The floor board is generous and the switchgear is decent and useful. The seat can accommodate both rider and pillion well. The underseat storage is not that accommodating. The solitary hook is placed in the centre just under the handle, making for an easy access to mount baggage. The rear looks distinct, thanks to the sleek design cues and a stylish grab rail, followed by neatly integrated tail-light. The side indicators that look fancy and it is further complemented by its slim exhaust system.",
      "Let’s houses a four-stroke, 112.8cc, single-cylinder and forced air-cooled SOHC engine that adopts the 'Suzuki Eco Performance' system which the company claims will improve the fuel economy, without compromising on power. Peak power of 8.7bhp at 7500rpm, with maximum torque of 0.91kgm at 6500rpm is transferred to the rear wheel through a CVT gearbox. The engine gets into life with a push of button and sounds refined. With the Let’s, Suzuki claims a stupendous mileage of 63 km/l, which clearly shows this scooter is very fuel efficient. For starters, the Let’s is a very light scooter, weighing just 98 kgs. The scooter is eager to start off pulls very strongly till 60kmph. With significantly less weight than the Swish to hustle around, the stopping power is as good as the engine power. This is a good performer in the segment.\nThis new Suzuki is built on a telescopic front suspension followed by the engine doubling as a stressed member that links to the rear monoshock suspension. The Let's runs on steel wheels with 90/100 x 10 inch tubeless tyres both up front and at the rear and gets 120mm drum brakes on both ends. The braking is good and so is the balance of the scooter as you move in the city traffic. Ride and handling is similar to the Swish but Let’s has a stiffer rear suspension.",
      "Let's is Suzuki's first 110cc scooter and it has a good potential to challenge Yamaha Ray, Honda Activa- i and TVS Jupiter. It has more value considering a better hardware than the Honda, more storage than the Ray and good overall performance. Suzuki has an ace in its hand with Let’s. Truly a value for money, Let’s promises a lot and can be a best seller in this segment soon."
    ],
    "specs": [
      {
        "label": "Displacement",
        "value": "112.8cc"
      },
      {
        "label": "Engine",
        "value": "Single-cylinder, 4-Stroke"
      },
      {
        "label": "Maximum Power",
        "value": "8.7 BHP @ 7500 rpm"
      },
      {
        "label": "Maximum Torque",
        "value": "9 NM @ 6500 rpm"
      },
      {
        "label": "Gears",
        "value": "Automatic"
      },
      {
        "label": "Cooling Type",
        "value": "Air Cooling"
      },
      {
        "label": "Length",
        "value": "1805.00 mm"
      },
      {
        "label": "Width",
        "value": "655.00 mm"
      },
      {
        "label": "Height",
        "value": "1120.00 mm"
      },
      {
        "label": "Weight",
        "value": "98.00 kg"
      },
      {
        "label": "Ground Clearance",
        "value": "160.00 mm"
      },
      {
        "label": "Fuel Tank",
        "value": "5.20 ltrs"
      },
      {
        "label": "Wheelbase",
        "value": "1250.00 mm"
      },
      {
        "label": "Headlamp",
        "value": "12V 35/35 W"
      },
      {
        "label": "Battery Type",
        "value": "Maintenance Free"
      },
      {
        "label": "Battery Voltage",
        "value": "12V"
      },
      {
        "label": "Battery Capacity",
        "value": "3Ah"
      },
      {
        "label": "Wheel Size",
        "value": "90/100/10 mm"
      }
    ],
    "images": [
      {
        "src": "/images/articles/suzuki-lets/cover-v2.webp",
        "alt": "Suzuki Let's — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 800
      },
      {
        "src": "/images/articles/suzuki-lets/02.webp",
        "alt": "Suzuki Let's — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 720
      },
      {
        "src": "/images/articles/suzuki-lets/03.webp",
        "alt": "Suzuki Let's — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 720
      },
      {
        "src": "/images/articles/suzuki-lets/04.webp",
        "alt": "Suzuki Let's — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 720
      },
      {
        "src": "/images/articles/suzuki-lets/05.webp",
        "alt": "Suzuki Let's — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 720
      },
      {
        "src": "/images/articles/suzuki-lets/06.webp",
        "alt": "Suzuki Let's — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 720
      },
      {
        "src": "/images/articles/suzuki-lets/07.webp",
        "alt": "Suzuki Let's — photograph 7 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "slug": "bajaj-discover-125m",
    "vehicle": "Bajaj Discover 125M",
    "group": "two-wheelers",
    "segment": "Commuter Motorcycle",
    "author": "Abhijeet Hingway",
    "excerpt": "Bajaj is known more for Pulsar brand but it is equally known for its range under the brand name Discover; that caters to the economy riding. Targeting the...",
    "paragraphs": [
      "Bajaj is known more for Pulsar brand but it is equally known for its range under the brand name Discover; that caters to the economy riding. Targeting the commuters, Bajaj has graduated itself from the 100cc bikes and hence they add few more ccs to create the Discover 125M.",
      "A glance at the bike and it’s typical Bajaj all over. 125M receives the scaled down version of the 125ST’s bodywork. It has a sculpted tank and panels and at the end of the tail piece a three-line LED tail light. By and large finish levels are decent and neat. But the narrow tank and handlebar, makes it look too skinny.",
      "The engine is borrowed from the 125ST with some tune down for better fuel efficiency. So the power loses to 1.5PS from the 125ST to 11.5PS on the 125M. Torque is the same at 10.8Nm. However, peak power and torque comes at 8,000 and 6,000 respectively. The 125M loses 6.5kg to the 125ST. And that’s why despite the detuning, the 125M still has a better power-to-weight ratio than most of the bikes in the segment.",
      "The 125M is built on single-downtube cradle frame from the 100M and that means not only the lighter weight but also the shorter wheelbase. The 125M is extremely light in feel and changes direction rapidly which makes slicing through city traffic easy. However, the thin rubber and short wheelbase also make it feel a little on edge in the corners. The standard 17inch tyres are good enough and grip the ground well. The short wheelbase makes crosswinds and high speed highway traffic make the 125M feel a bit flighty and unstable nearing its top speed. The 125M isn’t overtly soft, neither is it very stiff. The suspension setup is stiff enough to feel nice on good roads but soft enough to absorb most of our urban roads. The disc brake is confidence inspiring and helps in controlling the bike well.",
      "Discover 125M top speed is 94kmph struggling to reach the three digit mark. But it proves its agility by reaching 0-60kmph in 7seconds. Being a commuters bike, mileage matters and Discover 125M returned a promising 65kmpl on our highway and 60kmpl in the city.",
      "The Discover 125M is a value for money preposition. The meters are all analog, featuring a speedometer with just an odometer. The engine kill switch is missing but the left switch cluster retains the dayflash toggle. Discover 125M also retains the gas-charged shockers at the rear. Coming to the cost, Discover 125M (drum) is Rs 56,981 on-road Pune and the disc is Rs 59,075. Almost Rs 6,000 cheaper than the popular Honda Shine. For the money you pay, you get an effective city motorcycle which does most things right. Honda Shine has been the most popular bike in this segment so far. Discover 125M has the potential to challenge it but only time will prove who the winner is!"
    ],
    "specs": [
      {
        "label": "Fuel",
        "value": "Petrol"
      },
      {
        "label": "Type",
        "value": "124.6cc, Single-cylinder, air-cooled, four-stroke"
      },
      {
        "label": "Power",
        "value": "11.3bhp at 8000rpm"
      },
      {
        "label": "Torque",
        "value": "1.10kgm at 6000rpm"
      },
      {
        "label": "Power to weight",
        "value": "95.8bhp per tonne"
      },
      {
        "label": "Gearbox",
        "value": "4-speed, 4-up"
      },
      {
        "label": "Length",
        "value": "1986mm"
      },
      {
        "label": "Width",
        "value": "678mm"
      },
      {
        "label": "Height",
        "value": "1044mm"
      },
      {
        "label": "Wheel base",
        "value": "1255mm"
      },
      {
        "label": "Ground clearance",
        "value": "165mm"
      },
      {
        "label": "Weight",
        "value": "118kg"
      },
      {
        "label": "Wheels",
        "value": "17-inch 10 spoke alloys"
      },
      {
        "label": "Tyres",
        "value": "2.75x17 - 3.00x17"
      },
      {
        "label": "Suspension Front",
        "value": "Telescopic forks"
      },
      {
        "label": "Suspension Rear",
        "value": "gas-charged shocks, rectangle section swingarm"
      },
      {
        "label": "Brakes Front",
        "value": "200mm petal disc"
      },
      {
        "label": "Brakes Rear",
        "value": "130mm drum"
      }
    ],
    "images": [
      {
        "src": "/images/articles/bajaj-discover-125m/01.webp",
        "alt": "Bajaj Discover 125M — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 848
      },
      {
        "src": "/images/articles/bajaj-discover-125m/02.webp",
        "alt": "Bajaj Discover 125M — photograph 2 from Abhijeet Hingway's review",
        "width": 640,
        "height": 424
      },
      {
        "src": "/images/articles/bajaj-discover-125m/03.webp",
        "alt": "Bajaj Discover 125M — photograph 3 from Abhijeet Hingway's review",
        "width": 586,
        "height": 331
      },
      {
        "src": "/images/articles/bajaj-discover-125m/04.webp",
        "alt": "Bajaj Discover 125M — photograph 4 from Abhijeet Hingway's review",
        "width": 586,
        "height": 331
      },
      {
        "src": "/images/articles/bajaj-discover-125m/05.webp",
        "alt": "Bajaj Discover 125M — photograph 5 from Abhijeet Hingway's review",
        "width": 500,
        "height": 380
      },
      {
        "src": "/images/articles/bajaj-discover-125m/06.webp",
        "alt": "Bajaj Discover 125M — photograph 6 from Abhijeet Hingway's review",
        "width": 500,
        "height": 380
      },
      {
        "src": "/images/articles/bajaj-discover-125m/07.webp",
        "alt": "Bajaj Discover 125M — photograph 7 from Abhijeet Hingway's review",
        "width": 600,
        "height": 400
      }
    ]
  },
  {
    "slug": "tvs-star-city-plus",
    "vehicle": "TVS Star City Plus",
    "group": "two-wheelers",
    "segment": "Commuter Motorcycle",
    "author": "Abhijeet Hingway",
    "excerpt": "Yet another bike in the commuter segment! Yes, TVS has introduced a new Star City plus to cater to the commuter segment with few modifications and upgrades. TVS...",
    "paragraphs": [
      "Yet another bike in the commuter segment! Yes, TVS has introduced a new Star City plus to cater to the commuter segment with few modifications and upgrades. TVS so far has done good in catering to the commuters and with the Star City plus, it aims to generate the volumes it did with the Victor.",
      "The new Star city looks good. The cosmetics have been reworked the younger audience. The new version gets a redesigned headlight which is actually smaller than the earlier one. The tank gets beefier to create knee contours and creases on the tank and body go sharper. The sides of the bike get sports faux mesh inserts which are followed by the embossed “Star City+” logo. The pillion handle grab is bigger and the seat is almost the same as before. The black coated engine, the quality of plastic used, the handlebar weights, handlebar grips, switches indicate towards the effort put in by TVS to provide good quality for the given price. Electrical switches have been changed and feel more premium than the previous ones. The speedometer is an analogue unit, fuel gauge and odometer are fully digital. The instrument panel also features tell tale lights with turn signals, upper beam, neutral gear, and a service reminder unique to the commuter category. The handle bar comes with end-weights on both sides and the redesigned mirrors also work well.",
      "The 109cc Ecothrust DLI engine produces 8bhp power and 8.7Nm torque, quite useful for city riding. The torque output figure on the new version is higher by 0.6 Nm as compared to the previous Star City. The high range as torque comes throughout the 3500 rpm to 7000 rpm zone. Naught to sixty takes about 9seconds. The four-speed gearbox is crisp, and up and downshifts are butter smooth. TVS claim that the new 110cc Ecothrust series engine is equipped with an anti-friction (Moly) coated piston with rocker arms featuring roller followers for smoother cycle movement. Carburetor has been resized and a high capacity air filter unit aid has been added for better intake. Star City feels at home in the 50-70kph zone but gets uneasy above 80kmph and top speeds at 97kph. In real overall conditions, I was happy with fuel efficiency of 65kmpl.",
      "On performance, the new Star City is a better bike than the previous one. It remains fairly steady on straight roads and makes cornering fairly easy. The suspension takes minor potholes and bad surfaces in its stride pretty well. The front suspension has decent travel while the rear setup offers good damping. On the braking front, there is a scope for improvement. The 130mm front and 110mm rear drum brake setup falls short to the expectations. A disc up front would have made the brakes more effective.",
      "The new TVS Star City Plus is an improved product. It’s an ideal everyday motorcycle with sporty look, robust build quality, partly digital instrument cluster and refined engine. Commuters; try keeping the economy mode light ‘ON’ while riding and you will be amazed by the resultant improvement in fuel efficiency. Sure, there is a scope for improvement, but with a price tag of Rs 44,000 (ex-showroom Delhi), TVS has packed in most of the good features on the bike, including electric start and mag wheels. TVS has done its homework well and the Star City Plus is a perfect example of a well thought value for money bike."
    ],
    "specs": [
      {
        "label": "Engine Capacity",
        "value": "109.7 cc"
      },
      {
        "label": "Maximum Power",
        "value": "8.4 PS @ 7000 rpm"
      },
      {
        "label": "Maximum Torque",
        "value": "8.7 Nm @ 5000 rpm"
      },
      {
        "label": "Bore x Stroke",
        "value": "53.5 mm x 48.8 mm"
      },
      {
        "label": "Compression Ratio",
        "value": "9.2 : 1"
      },
      {
        "label": "Transmission",
        "value": "4-speed constant mesh"
      },
      {
        "label": "Clutch",
        "value": "Wet, multi-plate type"
      },
      {
        "label": "Chassis Type",
        "value": "Single cradle tubular frame"
      },
      {
        "label": "Front Suspension",
        "value": "Telescopic oil-damped"
      },
      {
        "label": "Rear Suspension",
        "value": "5-step adjustable hydraulic shock absorber"
      },
      {
        "label": "Front Brake",
        "value": "130 mm drum"
      },
      {
        "label": "Rear Brake",
        "value": "110 mm drum"
      },
      {
        "label": "Tyres (Front / Rear)",
        "value": "2.75 x 17 / 3.00 x 17"
      },
      {
        "label": "Wheelbase",
        "value": "1260 mm"
      },
      {
        "label": "Length x Width x Height",
        "value": "1980 x 750 x 1080 mm"
      },
      {
        "label": "Ground Clearance",
        "value": "172 mm"
      }
    ],
    "images": [
      {
        "src": "/images/articles/tvs-star-city-plus/cover-v2.webp",
        "alt": "TVS Star City Plus — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 800
      },
      {
        "src": "/images/articles/tvs-star-city-plus/02.webp",
        "alt": "TVS Star City Plus — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/tvs-star-city-plus/03.webp",
        "alt": "TVS Star City Plus — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/tvs-star-city-plus/04.webp",
        "alt": "TVS Star City Plus — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/tvs-star-city-plus/05.webp",
        "alt": "TVS Star City Plus — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/tvs-star-city-plus/06.webp",
        "alt": "TVS Star City Plus — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/tvs-star-city-plus/07.webp",
        "alt": "TVS Star City Plus — photograph 7 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      }
    ]
  },
  {
    "slug": "hero-splendor-ismart",
    "vehicle": "Hero Splendor iSmart",
    "group": "two-wheelers",
    "segment": "Commuter Motorcycle",
    "author": "Abhijeet Hingway",
    "excerpt": "Certainly the most regarded commuter machine in India, the Splendor has been transformed into what could be described as 'iSmart'. Hero MotoCorp has armed what...",
    "paragraphs": [
      "Certainly the most regarded commuter machine in India, the Splendor has been transformed into what could be described as 'iSmart'. Hero MotoCorp has armed what was once the largest selling motorcycle in the world with start-stop technology. A technology that has been found on cars, has made it to the Splendor, making it the first Indian motorcycle to boast of it. Launched in 1994 as a premium motorcycle, Splendor has since become a part of the rapidly evolving Indian two-wheeler industry.",
      "With the start-stop tech, the Splendor becomes a commuter machine that may no longer be premium, but could once again turn out be a machine that was first in introducing a path-breaking technology. The styling of the Splendor iSmart is similar to that of the Splendor NXG. It is details that differentiate. Smart looking graphics and a two-tone colour scheme that ensures good contrast mark the iSmart. Make the bike stand out in the company of other commuter segment machines. The 18-inch alloys contribute too. The engine, exhaust and chain guard are done in black.",
      "The front has a clear lens headlight as a part of the bikini fairing. The instruments, shielded by the black visor almost, include the essential gauges and warning lamps. One of these is an i3S indicator. The seemingly smaller rear view mirrors fail to ensure as much view as the mirrors of the earlier Splendor. What are nice, are the palm grips. The switchgear provides a good tactile feel. There's a i3S cut-off switch apart from a pass-beam switch. Contributing to an upright riding position, the seat gets red border stitching. The grab rails at the rear are split and looks decent.",
      "The 7.7bhp, 97.2cc single-cylinder air-cooled engine could be cranked with an electric starter, or manually by a kick-start. It is mated with a four-speed manual transmission. The clutch is light, and the power delivery is linear. The first is short and good for take-off. The other gears ensure good progress. Performance is in keeping with the segment standards. Rather than contributing to the performance, as many technologies would, the start-stop technology, as the name suggests, comes in when it is time to halt. Halt at a signal, and the engine shuts down. Result: fuel saving! The moment the clutch is engaged the engine starts. To over-ride this function, the company has provided a cut-off switch. It is located above the electric starter. Termed as i3S technology, the start-stop system offers 52kms per liter under a mix of city and highway riding. Without the i3S tech switched-off, the Splendor offered 48kmpl.",
      "Effective the start-stop tech is. Especially when it comes to negotiating many signals on the way to work. It goes well with the Splendor's ability to offer a good ride quality. The suspension does a good job of negotiating the irregularities even with a pillion rider on board. And even at good speeds. The tyres provide good grip. Ensure a good cornering ability. Easy to ride, the drum brakes (130mm dia. front and 110mm diarear) offer good ability to shed speed. To stop. At Rs 47,250 ex-showroom Delhi, the Splendor iSmart makes a smart commuter machine that is well rounded and efficient."
    ],
    "specs": [
      {
        "label": "Displacement",
        "value": "97 cc"
      },
      {
        "label": "Cylinders",
        "value": "1"
      },
      {
        "label": "Max Power",
        "value": "7.6 bhp"
      },
      {
        "label": "Max Torque",
        "value": "8 Nm"
      },
      {
        "label": "Bore / Stroke",
        "value": "50 mm / 49 mm"
      },
      {
        "label": "Fuel Delivery",
        "value": "Carburetor (Petrol)"
      },
      {
        "label": "Ignition",
        "value": "DC-Digital CDI"
      },
      {
        "label": "Gearbox",
        "value": "4-speed Manual"
      },
      {
        "label": "Kerb Weight",
        "value": "110 kg"
      },
      {
        "label": "Length x Width x Height",
        "value": "1965 x 770 x 1095 mm"
      },
      {
        "label": "Wheelbase",
        "value": "1235 mm"
      },
      {
        "label": "Ground Clearance",
        "value": "160 mm"
      },
      {
        "label": "Seat Height",
        "value": "785 mm"
      },
      {
        "label": "Chassis Type",
        "value": "Tubular Double Cradle Frame"
      },
      {
        "label": "Front Suspension",
        "value": "Telescopic Hydraulic Shock Absorbers"
      },
      {
        "label": "Rear Suspension",
        "value": "Swingarm with 5-step adjustable hydraulic shocks"
      },
      {
        "label": "Front / Rear Tyre",
        "value": "2.75 x 18 – 4 PR / 2.75 x 18 – 6 PR"
      }
    ],
    "images": [
      {
        "src": "/images/articles/hero-splendor-ismart/04.webp",
        "alt": "Hero Splendor iSmart — photograph 1 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/hero-splendor-ismart/01.webp",
        "alt": "Hero Splendor iSmart — photograph 2 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/hero-splendor-ismart/02.webp",
        "alt": "Hero Splendor iSmart — photograph 3 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/hero-splendor-ismart/03.webp",
        "alt": "Hero Splendor iSmart — photograph 4 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/hero-splendor-ismart/05.webp",
        "alt": "Hero Splendor iSmart — photograph 5 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/images/articles/hero-splendor-ismart/06.webp",
        "alt": "Hero Splendor iSmart — photograph 6 from Abhijeet Hingway's review",
        "width": 1280,
        "height": 960
      }
    ]
  }
];
