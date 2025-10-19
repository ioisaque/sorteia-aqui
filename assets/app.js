$(function () {
  if ("serviceWorker" in navigator) {
    console.log("Will the service worker register?");

    if (navigator.serviceWorker.controller)
      console.log("Already registered.");
    else
      navigator.serviceWorker.register("service-worker.js")
        .then(function (reg) {
          console.log("Yes, it did.");
        })
        .catch(function (err) {
          console.log("Registration failed:", err);
        });
  }

  let bInstallPrompt = null;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    bInstallPrompt = event;
    console.log(`Default prevented.`);
    $("#install-prompt").removeClass("d-none");
  });

  if (window.navigator.standalone != true) {
    $("#install-prompt").on("click", (click) => {
      if ($(click.target).hasClass('mdi')) {
        $("#install-prompt").addClass("d-none");
      } else {
        bInstallPrompt.prompt();
        bInstallPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === "accepted") {
            console.log(`User accepted.`);
            $("#install-prompt").addClass("d-none");
          }
        });
      }
    });
  }
});