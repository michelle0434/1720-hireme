// Grab the name-value pairs after the ? in the URL
const myInfo = new URLSearchParams(window.location.search);

// Show each form value on the page
document.querySelector("#results").innerHTML = `
  <p><span>Application from:</span> ${myInfo.get("first")} ${myInfo.get("last")}</p>
  <p><span>Cell phone:</span> ${myInfo.get("phone")}</p>
  <p><span>Email:</span> ${myInfo.get("email")}</p>
  <p><span>Portfolio:</span> ${myInfo.get("url")}</p>
  <p><span>Applying as:</span> ${myInfo.get("who")}</p>
  <p><span>Comments:</span> ${myInfo.get("comments")}</p>
`;
