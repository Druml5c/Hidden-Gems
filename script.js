document.addEventListener("DOMContentLoaded", function() {

  // 1. Create a list of pages for the navigation menu
  const pages = [{	name: "Home",
					file: "index.html",
					id: "index"
				 },
				 {	name: "Ori and the Blind Forest",
					file: "Ori and the Blind Forest.html",
					id:"oriAndTheBlindForest"
				 },
				 {	name: "Cucumber Quest",
					file: "Cucumber Quest.html",
					id: "cucumberQuest"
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