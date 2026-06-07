document.addEventListener("DOMContentLoaded", () => {
  //deletion
  let main = document.querySelector("main");
  main.addEventListener("click", event => {
    if (event.target.matches(".bookButton")) {
      event.target.parentElement.style.maxHeight = "0";
      event.target.parentElement.style.opacity = "0";
      event.target.parentElement.style.overflow = "hidden";
      event.target.parentElement.style.transition = "all .8s";
      event.target.parentElement.style.transitionTimingFunction = "linear";
      setTimeout(() => {
        event.target.parentElement.parentElement.removeChild(
          event.target.parentElement
        );
      }, 900);
    }
    //setTimeout,I have use setTimeOut because if i don't, it just disapears the element with those over flow and opacity,... stuff,
    //so for removing the element i need to use removechild,but if i use removechild instantly it can't be get the transition,,
    //so we should give removechild a little bit of delay so the transition get applied.,so if dont remove the element what would happen
    //it jus appears in our searchs and it just appears!!! and setTimeOut time should be more than or equall transition time but
    //jus alittle bit.
  });

  //adding book
  let form = document.forms[0];
  let addInput = form.querySelector("input[type=text]");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valueInput = form.querySelector("input[type=text]").value;
    let bookDiv = document.createElement("div");
    let bookP = document.createElement("p");
    let bookButton = document.createElement("button");
    bookDiv.style.maxHeight = 0;
    bookDiv.style.opacity = 0;
    bookDiv.appendChild(bookP);
    bookDiv.appendChild(bookButton);
    document.querySelector("main").appendChild(bookDiv).focus();
    bookP.textContent = valueInput;
    bookButton.textContent = "Delete";

    bookDiv.classList.add("book");
    bookP.classList.add("bookText");
    bookButton.classList.add("bookButton");
    bookDiv.style.maxHeight = "100vh";
    bookDiv.style.opacity = 1;
    bookDiv.style.transition = "all 1.5s";
    bookDiv.style.transitionTimingFunction = "linear";
    addInput.value = "";
  });

  //hide section
  let hide = document.querySelector(".hide input[type=checkbox]");
  hide.addEventListener("change", () => {
    if (hide.checked) {
      main.style.maxHeight = "0";
      main.style.opacity = "0";
      main.style.overflow = "hidden";
      main.style.transition = "all .8s";
      main.style.transitionTimingFunction = "linear";
    } else {
      main.style.maxHeight = "100vh";
      main.style.opacity = 1;
    }
  });

  //custom search
  let search = document.querySelector(".search");
  search.addEventListener("keyup", (event) => {
    let searchText = event.target.value.toLowerCase();
    let bookSection = document.querySelectorAll(".book");
    bookSection.forEach((val) => {
      if (
        val.firstElementChild.textContent.toLowerCase().indexOf(searchText) !==
        -1
      ) {
        val.style.maxHeight = "100%";
        val.style.opacity = 1;
      } else {
        val.style.maxHeight = 0;
        val.style.opacity = 0;
        val.style.overflow = "hidden";
        val.style.transition = "all .8s";
        val.style.transitionTimingFunction = "linear";
      }
    });
  });

  //info
  let tabbed = document.querySelector(".tabbed");
  let tabbedContent = document.querySelectorAll(".tabbedContent");
  tabbed.addEventListener("click", (event) => {
    if (event.target.nodeName === "BUTTON") {
      let target = event.target.dataset.target;
      tabbedContent.forEach((val) => {
        if (val.id === target) {
          val.style.maxHeight = "100vh";
          val.style.opacity = 1;
        } else {
          val.style.maxHeight = 0;
          val.style.opacity = 0;
          val.style.overflow = "hidden";
          val.style.transition = "all 1s";
          val.style.transitionTimingFunction = "linear";
        }
      });
    }
  });
});
