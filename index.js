//Task 1: Flexible String Manipulation with Functions

const formatFullName = (firstName, lastName) => {
	if (firstName && lastName) {
		firstName = firstName[0].toUpperCase() + firstName.slice(1);
		lastName = lastName[0].toUpperCase() + lastName.slice(1);

		return `${lastName}, ${firstName}`;
	} else {
		return `Invalid name input`;
	}
};

//Task 2 & 4: Mathematical Operations with Multiple Parameters and Refactoring

const calculateTotalCost = (price, quantity, taxRate, discount = 0) => {
	let itemsCostNoTax = price * quantity;

	itemsCostNoTax = itemsCostNoTax - itemsCostNoTax * discount;

	let itemsCostWithTax = itemsCostNoTax * (1 + taxRate);

	return itemsCostWithTax;
};

// Task 3: Functions with Conditional Logic

const checkEligibility = (age, isEmployed) => {
	if (age > 18 && isEmployed) {
		return ` You are eligible`;
	} else if (age > 18 && !isEmployed) {
		return ` You are conditionally eligible`;
	} else {
		return `You are not eligible`;
	}
};
