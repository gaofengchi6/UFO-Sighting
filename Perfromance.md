# Performance of UFO Sightings Explorer

## Introduction and Methodology
We used chrome to run Lighthouse in Incognito tabs. For the Lighthouse, the result varies a lot. We ran all the tests with mobile option, for Render, AWS, and localhost.  For webpagetests, we used newer IOS devices with several different connections from North America, 4G 170ms RTT.

## Baseline Performance

- The lighthouse performance is the best on AWS (77 - 88) after running several tests with the same option, the result is similar on the Render deployment, and a lot worse on localhost (45 - 66 mostly and serveral times with over 70). 
- Mainly due to script script Evaluation, main threadwork on localhost, but this doen't seem to be an issue on deployments Lighthouse.
- One of the main performance issue from Lighthouse tests is unused Javascript.
- Render blocking css (from leaflet) is also one reason, but doen't seems to have as much impact as the previous ones.
- Another issue is Properly size images
- Serve images in next-gen formats.
- On the webpagetest, we have generally good results, we were still getting extrtenally referenced css file is blocking page rendering (from leaflet)
- Static files have inadequate cache settings (some are from our initial fetches, some are openstreetmap)
- Another huge performance issue that's not detected by the tools is our map performance. We have a large data set with more that 87k GEOjson points, althogh we're not going to load that many points for every options, we want to allow the option to see all the map data.