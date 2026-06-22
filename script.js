import { loopFunction, observeElement } from "./utils.js";
const faQElements = document.querySelectorAll(".faq__question");
const sections = document.querySelectorAll("section");
faQElements.forEach((Element) => {
  loopFunction(Element);
});
observeElement(sections);
