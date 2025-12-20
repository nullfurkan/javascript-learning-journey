function question24_1() {
console.log(`                               QUESTION — 24-1

List only active users
Calculate total followers
Find the user with the most followers
List users who have more than 1000 followers
Create an array of usernames only
Sort users by followers (ascending)
Find the user with username "furkan" and print their info
{ username: "furkan", followers: 1200, active: true }
{ username: "ali", followers: 300, active: false }
{ username: "ayse", followers: 980, active: true }
{ username: "mehmet", followers: 150, active: false }
{ username: "zeynep", followers: 5400, active: true 
`);
let users = [
    { username: "furkan", followers: 1200, active: true },
    { username: "ali", followers: 300, active: false },
    { username: "ayse", followers: 980, active: true },
    { username: "mehmet", followers: 150, active: false },
    { username: "zeynep", followers: 5400, active: true }
];
let isActive= users.filter(u=> u.active)
let totalfollowers= users.filter(u=> u.active).reduce((acc,u) => acc+u.followers,0);
let ActiveMaxFollower=users.filter(u=> u.active).reduce((acc,u) => {return acc.followers > u.followers ? acc: u});
let followSort= users.filter(u=> u.followers >= 1000);
let newusers= users.map(u=> u.username);
let sort = users.sort((a,b) => a.followers-b.followers);
let search = users.find(u=> u.username ==="furkan");

console.log(
"| Active users only:", isActive,
"\n| Total number of followers",totalfollowers,
"\n| Active user with the most followers", ActiveMaxFollower,
"\n| Those with more than 1000 followers:", followSort,
"\n| Create an array of usernames only:",newusers,
"\n| Sort by followers (low to high):", sort,
"\n| Find the user “furkan” and print his information:",search
);
let arg1 = 3;
let arg2 = 5;
let arg3 = 7;
let arr = arg1.push() +arg2 + arg3;
console.log(arr)

}
question24_1();

