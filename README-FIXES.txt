BIOVERSE data and image corrections

1. Replace index.html, app.js, data.js and BOTH style.css/styles.css in your project with these files.
2. Run the frontend with your existing server. Internet access is required for iNaturalist reference photos.
3. Animal images are fetched by scientific taxon name from iNaturalist. If a verified taxon match/photo is unavailable, the card shows a neutral placeholder rather than a wrong animal.
4. The upload panel is now honestly labelled as an image preview: there is no real AI classifier wired into this project, so the previous always-peafowl / fake-confidence behaviour has been removed.
5. Tiger national/state figures are based on All India Tiger Estimation 2022. Elephant national figure is 2017, Asiatic lion figure is 2025, and snow leopard figure is the first national scientific assessment. Each is labelled with its source year.
6. State ratios for other species are not supported by a comparable census in this demo; they are shown as habitat/occurrence notes, not fabricated percentages.

Photo source: iNaturalist API (taxon-matched default photos). Attribution is retained in each species object as photoAttribution/photoSourceUrl for display/use.
