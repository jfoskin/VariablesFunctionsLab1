const formatFullName = (firstName, lastName) => {
	if (firstName && lastName) {
		firstName = firstName[0].toUpperCase() + firstName.slice(1);
		lastName = lastName[0].toUpperCase() + lastName.slice(1);

		return `${lastName}, ${firstName}`;
	} else {
		return `Invalid name input`;
	}
};

console.log(formatFullName("hey", "there"));
