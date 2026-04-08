import {UI} from './Modules/UI.js';

const UIElements = new UI();

const loadDataBtn = document.querySelector('.loadDataBtn');
const stateBtn = document.querySelector('.stateBtn');
const wrapper = document.querySelector('.wrapper');

loadDataBtn.addEventListener('click', async () => {
    loadDataBtn.disabled = true;
    loadDataBtn.style.cursor = "not-allowed";
    
    fetchData();
});

function card(title, content, note = "")
{
    let cardElement = document.createElement('div');
    cardElement.classList.add("card");
    cardElement.innerHTML = `
        <h3>${title}</h3>
        <h2>${content}</h2>
        <p>${note}</p>
    `;

    return cardElement;
}

function LoadData(users, posts){
    wrapper.appendChild(card("Users", users.length, "Fetched from API"));
    wrapper.appendChild(card("Posts", posts.length, "Fetched from API"));
    wrapper.appendChild(card("Avg posts/user", (posts.length / users.length), "Computed locally"));

    wrapper.classList.add("active");
}

async function fetchData(){
    wrapper.classList.remove("active");
    wrapper.innerHTML = "";

    try{
        updateSatate(true);
        let urls = ["https://jsonplaceholder.typicode.com/users", "https://jsonplaceholder.typicode.com/posts"];
        const [usersRes, postsRes] = await Promise.all([fetch(urls[0]), fetch(urls[1])]);

        if(!usersRes.ok || !postsRes.ok){
            UIElements.toggleErrorLog(true, "Failed to load data");
            updateSatate(false, false);
            console.error("Failed to load data");
        }

        const [users, posts] = await Promise.all([usersRes.json(), postsRes.json()]);

        updateSatate(false, true);
        UIElements.toggleErrorLog(false);
        LoadData(users, posts);
    }catch(error){
            UIElements.toggleErrorLog(true, `We Catch Network Error: ${error.message}`);
            console.error(`We Catch Network Error: ${error.message}`);
            updateSatate(false, false);
    }finally{
        loadDataBtn.disabled = false;
        loadDataBtn.style.cursor = "pointer";
    }
}

function updateSatate(loading, success = null){
    if(loading){
        stateBtn.textContent = "Loading...";
    }

    if(success !== null){
        stateBtn.textContent = success ? "✅ Ready" : "❌ Error";
    }
}