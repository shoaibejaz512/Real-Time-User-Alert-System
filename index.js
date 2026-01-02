let form = document.querySelector("form");
let name = document.querySelector(".nameInp");
let role = document.querySelector(".roleInp");
let bio = document.querySelector(".bioInp");
let photo = document.querySelector(".photoInp");
let profileContainer = document.querySelector(".profile-container");

const toaster = new ToasterUi();



let userManager = {
    count: 0,
    users: [],
    addUser() {
        this.users.push({
            username: name.value,
            role: role.value,
            bio: bio.value,
            photo: photo.value,
            id: this.count,
        })
        this.count++;
    },
    removeUser(id) {
        this.users = this.users.filter((curr) => {
            return curr.id !== id
        });
        localStorage.setItem("data", JSON.stringify(this.users));
        const options = {
            duration: 4000,
            styles: {
                backgroundColor: '#fcfcfcff',
                color: '#09ff00ff',
                border: '1px solid #ffffff',
                fontSize: "1.2rem",
                fontWeight: "bold"
            },
        };
        toaster.addToast("user remove Scuccessuflly", "success", options)
        this.renderUi(this.users);
    },
    renderUi(data) {

        profileContainer.innerHTML = ""; // 🔥 CLEAR OLD UI FIRST
        data.forEach((user) => {

            // profile container
            const profile = document.createElement("div");
            profile.className =
                "profile flex h-[400px] hover:bg-gray-600/20 duration-300 cursor-pointer flex-col items-center relative w-1/4 p-8 border-2 rounded-xl text-white border-gray-600";

            // cross button
            const cross = document.createElement("div");
            cross.className =
                "cross absolute top-2 right-3 w-[50px] h-[50px] hover:bg-gray-700/30 duration-200 cursor-pointer flex justify-center items-center rounded-full";


            //remove user from users array
            cross.addEventListener("click", () => {
                this.removeUser(user.id);
            })

            const crossIcon = document.createElement("i");
            crossIcon.className = "fa-solid fa-xmark";
            cross.appendChild(crossIcon);

            // image wrapper
            const imgWrapper = document.createElement("div");
            imgWrapper.className =
                "img border-2 border-white p-1 w-[100px] h-[100px] rounded-full overflow-hidden";

            const img = document.createElement("img");
            img.className = "w-full h-full object-cover rounded-full";
            img.src = user.photo;
            img.alt = "profile image";

            imgWrapper.appendChild(img);

            // bio
            const bio = document.createElement("div");
            bio.className = "bio my-2";

            const bioText = document.createElement("span");
            bioText.className = "text-[1rem] font-bold";
            bioText.textContent = user.bio;

            bio.appendChild(bioText);

            // username
            const username = document.createElement("div");
            username.className = "username";

            const userHeading = document.createElement("h2");
            userHeading.className = "text-2xl font-extrabold";
            userHeading.textContent = user.username;

            username.appendChild(userHeading);

            // role
            const role = document.createElement("div");
            role.className = "role";

            const roleText = document.createElement("h2");
            roleText.className = "text-2xl font-normal";
            roleText.textContent = user.role;

            role.appendChild(roleText);

            // append everything
            profile.append(
                cross,
                imgWrapper,
                bio,
                username,
                role
            );

            // add to body or any container
            profileContainer.appendChild(profile);
        })
    },
    init() {

        if (localStorage.getItem("data")) {
            this.users = JSON.parse(localStorage.getItem("data"));
            this.count = this.users.length;
            this.renderUi(this.users);
        }
        form.addEventListener("submit", this.handleSubmit.bind(this));
    },
    handleSubmit(e) {
        e.preventDefault();
        if (name.value == "" || role.value == "" || bio.value == "" || photo.value == "") {
            const options = {
                duration: 4000,
                styles: {
                    backgroundColor: '#ffffffee',
                    color: '#f50404ff',
                    border: '1px solid #ffffff',
                    fontSize: "1.2rem",
                    fontWeight: "bold"
                },
            };
            return toaster.addToast("All fields Are required", "error", options);
        }
        this.addUser();
        localStorage.setItem("data", JSON.stringify(this.users));
        this.renderUi(this.users);
        const options = {
            duration: 4000,
            styles: {
                backgroundColor: '#fcfcfcff',
                color: '#09ff00ff',
                border: '1px solid #ffffff',
                fontSize: "1.2rem",
                fontWeight: "bold"
            },
        };
        toaster.addToast("user added Scuccessuflly", "success", options)
        form.reset();
    }
}

userManager.init();