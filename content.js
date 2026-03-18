function autofill() {
  const text = document.body.innerText;

  const match = text.match(/type "(.*?)"/i);
  const projectName = match ? match[1] : null;

  console.log("Project Name:", projectName);

  const inputs = document.querySelectorAll('input');

//   if (projectName && inputs.length >= 2) {
//     inputs[0].value = projectName;
//     inputs[1].value = "delete my project";

//     // Trigger input events (VERY important for React sites like Vercel)
//     inputs.forEach(input => {
//       input.dispatchEvent(new Event('input', { bubbles: true }));
//     });
//   }
}

chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "autofill") {
    autofill();
  }
});