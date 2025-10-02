"Use strict";
let layout = document.querySelector(".layout");
let visible = document.querySelector(".loginsign");
let haveAccount = document.querySelector(".haveAccount");
let createPost = document.querySelector(".postContainer");
let view_Post = document.querySelector("#view_Post");
let navigate = document.querySelector(".navigate");
let menu_toggle = document.querySelector(".menu-toggle");
let times = document.querySelector(".times");
let sing_login = document.querySelector(".navig .sing-login ");
let singLogin = document.querySelector(".nav .sing-login ");
let logOut = document.querySelector("log-Out");

const startPop = function () {
  navigate.classList.add("navi");
  layout.style.visibility = "visible";
  visible.style.visibility = "visible";
  menu_toggle.classList.remove("navi");
};

navigate.classList.add("navi");



if (layout && visible) {
  document.querySelector(".start").addEventListener("click", function () {
    layout.style.visibility = "visible";
    visible.style.visibility = "visible";
  });
}

if (layout && visible && haveAccount) {
  document.querySelector(".layout").addEventListener("click", function () {
    layout.style.visibility = "hidden";
    visible.style.visibility = "hidden";
    haveAccount.style.visibility = "hidden";
  });
}

if (layout && haveAccount && visible) {
  document.querySelector(".account").addEventListener("click", function () {
    layout.style.visibility = "visible";
    haveAccount.style.visibility = "visible";
    visible.style.visibility = "hidden";
  });
}

if (createPost) {
  document.querySelector(".createPost").addEventListener("click", function () {
    layout.style.visibility = "visible";
    createPost.style.visibility = "visible";
  });

  document.querySelector(".layout").addEventListener("click", function () {
    layout.style.visibility = "hidden";
    createPost.style.visibility = "hidden";
  });
}

menu_toggle.addEventListener("click", function () {
  navigate.classList.remove("navi");
  menu_toggle.classList.add("navi");
});

times.addEventListener("click", function () {
  navigate.classList.add("navi");
  menu_toggle.classList.remove("navi");
});

if (menu_toggle && sing_login && singLogin) {
  singLogin.addEventListener("click", startPop);

  sing_login.addEventListener("click", startPop);
}

document.querySelector(".navig .Home").addEventListener("click", function () {
  navigate.classList.add("navi");
  menu_toggle.classList.remove("navi");
});
