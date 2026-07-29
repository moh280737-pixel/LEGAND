// شاشة البداية
window.onload = function () {
    setTimeout(function () {
        document.getElementById("loading").style.display = "none";
    }, 2500);
};

// تغيير الصفحات
function showPage(pageId) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

}

// فتح وإغلاق الأوامر
document.addEventListener("DOMContentLoaded", function () {

    let acc = document.getElementsByClassName("accordion");

    for (let i = 0; i < acc.length; i++) {

        acc[i].addEventListener("click", function () {

            this.classList.toggle("open");

            let panel = this.nextElementSibling;

            if (panel.style.display === "block") {

                panel.style.display = "none";

            } else {

                panel.style.display = "block";

            }

        });

    }

});

// اختيار اللغة
document.addEventListener("DOMContentLoaded", function () {

    let langs = document.querySelectorAll(".lang");

    langs.forEach(function (btn) {

        btn.addEventListener("click", function () {

            langs.forEach(function (b) {

                b.style.background = "#171717";
                b.style.color = "#fff";

            });

            this.style.background = "#00ff66";
            this.style.color = "#000";

        });

    });

});

// إظهار الصفحة الرئيسية تلقائياً
document.addEventListener("DOMContentLoaded", function () {

    showPage("home");

});

// تأثير بسيط عند الضغط على بطاقات الأقسام
document.querySelectorAll(".menuCard").forEach(function(card){

    card.addEventListener("click",function(){

        this.style.transform="scale(0.96)";

        setTimeout(()=>{

            this.style.transform="scale(1)";

        },150);

    });

});