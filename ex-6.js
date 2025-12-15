// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

for (let i = 0 ;i < companyName.length ; i++){
    let char = companyName[i];
    reversedCompanyName = char + reversedCompanyName;
}

console.log(reversedCompanyName);
