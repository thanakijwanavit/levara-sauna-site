# Everything a visitor can do

Made from the page's own code on 2 Jan 2027, for the comparison of https://levara-sauna.tenxor.sh (the original, WebGL 2) with https://levara-sauna-webgpu.tenxor.sh (drawn with PixiJS on WebGPU). Each line is tried in both, at 390x844 and 1440x900, by somebody who did not build it. Result: SAME, BETTER or WORSE. One WORSE, and the original stays.

| No. | Do this | This must happen |
|---|---|---|
| | **The walk through the suite** | |
| 1 | Open the page with an empty cache | The pool picture stands at once and sharp, then the water moves and leaves stir. Nothing jumps |
| 2 | Move the mouse over the first picture, without pressing | The view leans after the hand a little, near things more than far ones |
| 3 | Touch the water in the first picture | Rings run out from that point |
| 4 | Press “Walk in” | The way leads to the first door. The button now says “Open the first door” |
| 5 | Press the button seven times more | First door, infrared room, second door, hot room, third door, back to the water, rest place: each door opens like a real one and one goes through the glass |
| 6 | Look at the small plan and the thermometer on the way | The dot walks through the plan and turns; the number climbs from 26 to 55, 60, 90 °C and falls to 26 |
| 7 | In the infrared room and the hot room, stand still, then move the hand | Warm air shimmers over the heater, more of it where the hand is |
| 8 | At the last place press “Go round again” | A short dark moment, then the first door |
| 9 | At the last place press “See the plan” | The page goes to the plan |
| 10 | Scroll the walk by wheel or finger, stop in the middle of a door | The picture stays exactly there, half through the door |
| 11 | Press the button, then scroll while it still moves | The ride stops and obeys the hand |
| 12 | Arrow right and arrow left | The next and the last place |
| 13 | Turn the phone in the middle of the walk | The same place stands there in the other shape |
| | **What your hands meet** | |
| 14 | Point at a picture, or press it on a phone | It comes closer where the hand is, and goes back when the hand leaves |
| | **The stones** | |
| 15 | Press “Pour water” | Steam rises from the middle, it hisses, the sentence and the button change; after seven seconds all is as before |
| 16 | Press a stone at the left, then one at the right | The steam rises there |
| 17 | Press the button three times quickly | Each press starts again, nothing hangs |
| | **The plan** | |
| 18 | Press each room in the plan | Its picture, its name and its measures come; the room is marked |
| 19 | Reach a room with Tab and press Enter or Space | The same |
| | **Stand in it** | |
| 20 | Slide your height from 120 to 205 cm | The standing and the sitting person grow, true to scale; the numbers for the door and the air over the head follow; over 200 cm it says “Mind your head” |
| 21 | Tick the upper bench | The sitting person moves up, the line of sight to the water and the numbers change |
| | **An evening** | |
| 22 | Slide the hour from 16:00 to 21:30 | All five times, the end and the sky follow: day, dusk, night |
| 23 | Press one of the five blocks, or its coloured piece of the bar | Its name, its text and its source stand there, the dot goes to that room |
| 24 | Press − and + | The cooling time goes in steps of five minutes, from 5 to 30 |
| 25 | Tick “first time” | The warm rounds become five minutes, two texts change |
| 26 | Press “Play the evening”, then “Stop” | The five steps go by themselves, 2.6 seconds each; Stop holds them |
| 27 | Follow a source, for example Cleveland Clinic | The other site opens |
| | **Around it** | |
| 28 | Press “ไทย” | The same page in Thai, each function as here |
| 29 | Press “Drawings” | The page with the drawings |
| 30 | On that page open a drawing | It fills the window; drag moves it, wheel, two fingers, double click, + and − change its size, “fit” shows all of it, Escape closes it and leads back to the same button |
| 31 | On that page press a file | PDF, table or drawing comes as a file |
| 32 | Press Tab from the top | “Skip to the plan” comes first; each thing one can use gets a frame |
| 33 | The small appearance sign in the corner | It opens, colours and letters change at once and stay for the next page |
| | **When something is missing** | |
| 34 | A device set to less motion | Every room is there as a still picture, each button works |
| 35 | A browser without WebGPU (Blood Browser) | The finished pictures stand there without movement, each function works; nothing is black |
| 36 | Leave the tab for a minute and come back | It goes on, no black layer |

What is known to be different: the three places where the original draws with WebGL 2 (walk, water, steam) use PixiJS 8.24.0 on WebGPU. Without WebGPU the original still moves with WebGL 2, the new one stands still.
