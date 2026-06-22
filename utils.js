export const loopFunction = (Element) => {
  Element.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      Element.click();
    }
  });
};

export const observeElement = (sectionsElements) => {
  const options = {
    threshold: 0.25,
  };

  const Callback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        // console.log("Hello");
      } else {
        entry.target.classList.remove("in-view");
      }
    });
  };

  const observer = new IntersectionObserver(Callback, options);

  sectionsElements.forEach((element) => {
    observer.observe(element);
  });
};
