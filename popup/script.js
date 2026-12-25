const image = document.getElementById("img_preview");

const [tab] = await browser.tabs.query({
  active: true,
  currentWindow: true,
});

const url = tab.url;

console.log("je me lance");

if (url.includes("https://www.youtube.com/watch?v=")){

    image.src = "nouvelle-image.jpg";
    console.log("if");


}else{
  image.src = "youtube-missing-icon.webp";
  console.log("else");

  
}

  
