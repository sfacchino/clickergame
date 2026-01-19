const btncounting = document.querySelector("#clickme");
const p = document.querySelector("#counter");
const buttonadd1 = document.querySelector("#add1");
const buttonadd10 = document.querySelector("#add10");
const buttonadd100 = document.querySelector("#add100")
const buttonautoclick = document.querySelector("#slowautoclick")
const buttonautoclick2 = document.querySelector("#normalautoclick")
const buttonautoclick3 = document.querySelector("#fastautoclick")

let counter = 10000;
let taux = 1;
let refinterval = 0;

p.textContent = counter

btncounting.addEventListener("click", () => {
	counter = counter + taux;

	p.textContent = counter;

	clearInterval(refinterval);
});

buttonadd1.addEventListener("click", () => {
	if (counter < 20) return;
	taux = taux + 1;
	counter = counter - 20;
	p.textContent = counter;
});

buttonadd10.addEventListener("click", () => {
	if (counter < 200) return;
	taux = taux + 10;
	counter = counter - 200;
	p.textContent = counter;
});

buttonadd100.addEventListener("click", () => {
	if (counter < 2000) return;
	taux = taux + 100;
	counter = counter - 2000;
	p.textContent = counter;
});

buttonautoclick.addEventListener("click", () => {
	if (counter < 500) return;
	refinterval = setInterval(() => {
		counter = counter + taux;
		p.textContent = counter;
	}, 1000);
})

buttonautoclick2.addEventListener("click", () => {
	if (counter < 1000) return;
	refinterval = setInterval(() => {
		counter = counter + taux;
		p.textContent = counter;
	}, 100);
})

buttonautoclick3.addEventListener("click", () => {
	if (counter < 5000) return;
	refinterval = setInterval(() => {
		counter = counter + taux;
		p.textContent = counter;
	}, 10);
})