const image = document.getElementById("img_preview");
console.log("je me lance");

async function find_url() {
  const [tab] = await browser.tabs.query({
    active: true,
    currentWindow: true,
  });
  const url = tab.url;
  
  if (url.includes("https://www.youtube.com/watch?v=")) {

    const url_découper = url.replace("https://www.youtube.com/watch?v=", "");

    const nouvelle_image = "https://img.youtube.com/vi/" + url_découper + "/maxresdefault.jpg";

    console.log(nouvelle_image);

    image.src = nouvelle_image;
    console.log("if");


  } else {
    image.src = "/youtube-missing-icon.webp";
    console.log("else");


  }

}

find_url();





