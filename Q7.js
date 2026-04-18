function formatName(firstName, lastName) {
    const trimmedFirstName = firstName.trim()
    const trimmedLastName = lastName.trim().toUpperCase()

    const capitalizedFirstName = trimmedFirstName.charAt(0).toUpperCase() + trimmedFirstName.slice(1);

    return `${trimmedLastName}, ${capitalizedFirstName}`
}

console.log(formatName("  esther", "Ogbu"));
