const myProfile = {
    name: "Temiloluwa",
    age: 21,
    country : "Nigeria",
    hobby : "Sleeping"
}

const displayProfile = (person) => {
    console.log(`${myProfile.name} is ${myProfile.age} years old. He lives in ${myProfile.country} and he likes ${myProfile.hobby}`);
    
}

displayProfile(myProfile)