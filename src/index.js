"use strict";

const Country = function (title, capital, population, area) {
  this.title = title;
  this.capital = capital;
  this.population = population;
  this.area = area;
  this.showCountry = function () {
    console.log(
      `Country: ${this.title}, Capital: ${this.capital}, Population: ${this.population}, Area: ${this.area}`,
    );
  };
};

const Ukraine = new Country("Ukraine", "Kyiv", 30030000, 603700);
const Poland = new Country("Poland", "Warsaw", 38000000, 312696);

const funcCountry = function (country) {
  for (let key in country) {
    if (typeof country[key] !== "function") {
      console.log(`${key}: ${country[key]}`);
    }
  }
};

funcCountry(Ukraine);
funcCountry(Poland);

Ukraine.showCountry();
Poland.showCountry();
