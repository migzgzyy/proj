document.querySelectorAll(".asset-frame img").forEach(function (img) {
    var frame = img.closest(".asset-frame");

    function markLoaded() {
        if (frame) {
            frame.classList.add("has-image");
        }
    }

    img.addEventListener("load", markLoaded);
    img.addEventListener("error", function () {
        img.classList.add("is-missing");
    });

    if (img.complete) {
        if (img.naturalWidth > 0) {
            markLoaded();
        } else {
            img.classList.add("is-missing");
        }
    }
});

var form = document.querySelector("#contact-form");
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var status = form.querySelector(".form-status");
        if (status) {
            status.textContent = "Thank you — we'll be in touch soon.";
        }
        form.reset();
    });
}
