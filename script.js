document.addEventListener("DOMContentLoaded", function() {

  // 1. Create a list of pages for the navigation menu
  const pages = [{	name: "Home",
					file: "index.html",
					id: "index"
				 },
				 {	name: "Lil Baby",
					file: "Lil Baby.html",
					id:	"Lil Baby"
				 },
				 {	name: "Modern Baseball",
					file: "Modern Baseball.html",
					id: "modernBaseball"
				 },
				 {	name: "Cucumber Quest",
					file: "Cucumber Quest.html",
					id: "cucumberQuest"
				 },
				 {	name: "DJ Baljalvin",
					file: "DJ Baljalvin.html",
					id: "djBaljalvin"
				 },
				 {	name: "Sally Face",
					file: "Sally Face.html",
					id: "sallyFace"
				 },
				 {	name: "Eric Nam",
					file: "Eric Nam.html",
					id: "ericNam"
				 },
				 {	name: "I Promised the World Deserves a Bigger Stage",
					file: "Bigger Stage.html",
					id: "biggerStage"
				 },
				 {	name: "Junie & TheHutFriends",
					file: "JunieTheHutFriends.html",
					id: "junieTheHutFriends"
				 },
				 {	name: "Khamari",
					file: "Khamari.html",
					id: "khamari"
				 },
				 {	name: "Leigh Bowery",
					file: "Leigh Bowery.html",
					id: "leighBowery"
				 },
				 {	name: "Ori and the Blind Forest",
					file: "Ori and the Blind Forest.html",
					id:"oriAndTheBlindForest"
				 },
				 {	name: "Jessica Vosk",
					file: "Jessica Vosk.html",
					id: "jessicaVosk"
				 },
				 {	name: "Barrett Wilbert Weed",
					file: "Barrett Wilbert Weed.html",
					id: "barrettWilbertWeed"
				 },
				 {	name: "Star Communications",
					file: "Star Communications.html",
					id: "starCommunications"
				 },
				 {	name: "Trevor Henderson",
					file: "Trevor Henderson.html",
					id: "trevorHenderson"
				 },
				 {	name: "Valentin Strykalo",
					file: "Valentin Strykalo.html",
					id: "valentinStrykalo"
				 },
				 {	name: "Yeule",
					file: "Yeule",
					id:	"yeule"
				 }
				];

  // 2. Find the existing navigation element
  const nav = document.getElementById("primaryNavigation");

  // 3. Create a link for each page
  for (let i = 0; i < pages.length; i++) {
    const link = document.createElement("a");

    // Set the link text and destination
    link.textContent = pages[i].name;
    link.href = pages[i].file;

    // Give the link an ID to identify the page
    link.dataset.page = pages[i].id;

    // Add the link to the navigation menu
    nav.appendChild(link);
  }

  // 4. Find the current page's URL path
  const currentPage = window.location.pathname;

  // 5. Find all navigation links
  const links = nav.querySelectorAll("a");

  // 6. Check each link against the current page
  for (let i = 0; i < links.length; i++) {
      const linkPage = new URL(links[i].href).pathname;

      if (linkPage === currentPage) {
          links[i].classList.add("active");
      }
  }

});

async function displayPDF(filePath, containerID) {

    const pdf = await pdfjsLib.getDocument(filePath).promise;

    const container = document.getElementById(containerID);

    container.innerHTML = "";

    for (let i = 1; i <= pdf.numPages; i++) {

        const page = await pdf.getPage(i);

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        const viewport = page.getViewport({ scale: 1.5 });

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        container.appendChild(canvas);

        await page.render({
            canvasContext: context,
            viewport: viewport
        }).promise;
    }
}